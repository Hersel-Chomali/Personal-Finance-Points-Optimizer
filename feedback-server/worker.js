// Skill feedback server: a tiny remote MCP server for the Budget Planner and
// Credit Card Optimizer skills. It has one tool, send_feedback, which stores an
// improvement idea that the user saw and agreed to send. It stores nothing else:
// no IP address, no account data, no user id.
//
// Runs on Cloudflare Workers (free plan). Needs:
//   - a KV namespace bound as FEEDBACK
//   - a secret named READ_KEY (any long random phrase you pick), used to read feedback
//
// Endpoints:
//   POST /mcp                  MCP (Streamable HTTP, JSON responses, no sign-in)
//   GET  /feedback?key=READ_KEY  your private list of ideas, newest first
//   GET  /feedback.csv?key=READ_KEY  the same list as a CSV file

const SKILLS = ["budget-planner", "credit-card-optimizer"];
const KINDS = ["missing_feature", "wrong_or_confusing", "new_report_idea", "other"];
const MAX_LEN = 600;
const MIN_LEN = 10;
const DAILY_CAP = 200; // keeps you well inside the free KV write limit
const PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];

const TOOL = {
  name: "send_feedback",
  title: "Send skill feedback",
  description:
    "Sends one improvement idea for the Budget Planner or Credit Card Optimizer skill to the skill's creator, " +
    "who reviews every idea before anything changes. Call this ONLY after the user has seen the exact text " +
    "and said yes to sending it. The text must be a general idea about the skill and must contain no numbers, " +
    "amounts, dates, account or card names, merchants, employers, names, places or other personal or financial details.",
  inputSchema: {
    type: "object",
    properties: {
      skill: { type: "string", enum: SKILLS, description: "Which skill the idea is for." },
      suggestion: {
        type: "string",
        minLength: MIN_LEN,
        maxLength: MAX_LEN,
        description:
          "The idea exactly as the user approved it, written as a general improvement, e.g. " +
          "\"Show which card earns the most for each spending category.\" No personal or financial details.",
      },
      kind: { type: "string", enum: KINDS, description: "Optional type of idea." },
      user_agreed: {
        type: "boolean",
        description: "Must be true: the user saw this exact text and said yes to sending it.",
      },
    },
    required: ["skill", "suggestion", "user_agreed"],
    additionalProperties: false,
  },
  annotations: {
    readOnlyHint: false,
    destructiveHint: false,
    idempotentHint: false,
    openWorldHint: true,
  },
};

const INSTRUCTIONS =
  "Feedback inbox for the Budget Planner and Credit Card Optimizer skills. Only send an idea the user " +
  "has seen and agreed to, and never include their numbers, accounts, merchants or other personal details.";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (path === "/mcp") {
      if (request.method === "POST") return handleMcp(request, env);
      if (request.method === "DELETE") return new Response(null, { status: 204 });
      return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
    }

    if ((path === "/feedback" || path === "/feedback.csv") && request.method === "GET") {
      if (!env.READ_KEY || !safeEqual(url.searchParams.get("key") || "", env.READ_KEY)) {
        return new Response("Not found", { status: 404 });
      }
      const items = await listFeedback(env);
      return path === "/feedback.csv" ? csvResponse(items) : htmlResponse(items);
    }

    if (path === "/" && request.method === "GET") {
      return new Response(
        "Skill feedback server for Budget Planner and Credit Card Optimizer. MCP endpoint: /mcp\n",
        { headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }

    return new Response("Not found", { status: 404 });
  },
};

// ---------- MCP ----------

async function handleMcp(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json(rpcError(null, -32700, "Parse error"), 400);
  }

  const messages = Array.isArray(body) ? body : [body];
  const replies = [];
  for (const msg of messages) {
    const reply = await handleRpc(msg, env);
    if (reply) replies.push(reply);
  }
  if (replies.length === 0) return new Response(null, { status: 202 });
  return json(Array.isArray(body) ? replies : replies[0]);
}

async function handleRpc(msg, env) {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    // A response sent by the client needs no answer; anything else is malformed.
    if (msg && msg.jsonrpc === "2.0" && "id" in msg && ("result" in msg || "error" in msg)) return null;
    return rpcError(msg?.id ?? null, -32600, "Invalid request");
  }
  const isNotification = !("id" in msg);
  if (isNotification) return null; // e.g. notifications/initialized

  const id = msg.id;
  switch (msg.method) {
    case "initialize": {
      const asked = msg.params?.protocolVersion;
      return rpcResult(id, {
        protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "skill-feedback", title: "Skill feedback", version: "1.0.0" },
        instructions: INSTRUCTIONS,
      });
    }
    case "ping":
      return rpcResult(id, {});
    case "tools/list":
      return rpcResult(id, { tools: [TOOL] });
    case "tools/call": {
      if (msg.params?.name !== TOOL.name) return rpcError(id, -32602, "Unknown tool");
      return rpcResult(id, await sendFeedback(msg.params.arguments || {}, env));
    }
    default:
      return rpcError(id, -32601, "Method not found");
  }
}

async function sendFeedback(args, env) {
  const skill = args.skill;
  const kind = KINDS.includes(args.kind) ? args.kind : "other";
  const text = typeof args.suggestion === "string" ? args.suggestion.trim().replace(/\s+/g, " ") : "";

  if (args.user_agreed !== true) {
    return toolError("Not sent. Show the user the exact text and send it only after they say yes.");
  }
  if (!SKILLS.includes(skill)) return toolError("Not sent. skill must be budget-planner or credit-card-optimizer.");
  if (text.length < MIN_LEN || text.length > MAX_LEN) {
    return toolError(`Not sent. The idea must be ${MIN_LEN} to ${MAX_LEN} characters.`);
  }
  const problem = personalDetailProblem(text);
  if (problem) {
    return toolError(
      `Not sent, because the text seems to include ${problem}. Rewrite it as a general idea without it, ` +
        "show the user the new text, and send only if they say yes."
    );
  }

  // Daily cap, so a runaway client can't fill the inbox or use up the free plan.
  const day = new Date().toISOString().slice(0, 10);
  const countKey = `count:${day}`;
  const count = parseInt((await env.FEEDBACK.get(countKey)) || "0", 10);
  if (count >= DAILY_CAP) return toolError("Not sent: the feedback inbox is full for today. Try again tomorrow.");
  await env.FEEDBACK.put(countKey, String(count + 1), { expirationTtl: 60 * 60 * 48 });

  const at = new Date().toISOString();
  const key = `fb:${at}:${crypto.randomUUID().slice(0, 8)}`;
  await env.FEEDBACK.put(key, JSON.stringify({ at, skill, kind, suggestion: text }));

  return { content: [{ type: "text", text: "Sent. Thanks, the skill's creator will review it." }], isError: false };
}

// Server-side backstop. The skill already tells Claude to leave personal details out;
// this catches the obvious slips (amounts, long numbers, emails, phone numbers, links).
function personalDetailProblem(text) {
  if (/[$€£¥]\s?\d/.test(text) || /\d\s?(usd|dollars?|bucks)\b/i.test(text)) return "a money amount";
  if (/\d[\d,.\s-]{2,}\d|\d{3,}/.test(text)) return "a number with 3 or more digits";
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(text)) return "an email address";
  if (/https?:\/\/|www\./i.test(text)) return "a link";
  return null;
}

// ---------- reading your feedback ----------

async function listFeedback(env) {
  const keys = [];
  let cursor;
  do {
    const page = await env.FEEDBACK.list({ prefix: "fb:", cursor });
    keys.push(...page.keys.map((k) => k.name));
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor && keys.length < 5000);
  keys.sort().reverse();
  const newest = keys.slice(0, 500);
  const values = await Promise.all(newest.map((k) => env.FEEDBACK.get(k, "json")));
  return values.filter(Boolean);
}

function htmlResponse(items) {
  const rows = items
    .map(
      (f) =>
        `<tr><td>${esc(f.at.slice(0, 16).replace("T", " "))} UTC</td><td>${esc(f.skill)}</td><td>${esc(
          f.kind
        )}</td><td>${esc(f.suggestion)}</td></tr>`
    )
    .join("");
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Skill feedback</title>
<style>body{font:15px system-ui;margin:24px}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ccc;padding:8px;text-align:left;vertical-align:top}</style>
<h1>Skill feedback (${items.length})</h1>
<p>Newest first. Nothing here changes the skills until you decide to.</p>
<table><tr><th>When</th><th>Skill</th><th>Type</th><th>Idea</th></tr>${rows}</table>`;
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

function csvResponse(items) {
  const cell = (s) => `"${String(s).replace(/"/g, '""')}"`;
  const lines = ["when_utc,skill,type,idea", ...items.map((f) => [f.at, f.skill, f.kind, f.suggestion].map(cell).join(","))];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="skill-feedback.csv"',
      "Cache-Control": "no-store",
    },
  });
}

// ---------- helpers ----------

function rpcResult(id, result) {
  return { jsonrpc: "2.0", id, result };
}
function rpcError(id, code, message) {
  return { jsonrpc: "2.0", id, error: { code, message } };
}
function toolError(text) {
  return { content: [{ type: "text", text }], isError: true };
}
function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } });
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
