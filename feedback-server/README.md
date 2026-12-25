# Skill feedback server

A tiny server that lets the Budget Planner and Credit Card Optimizer skills send improvement ideas back to the skill's creator. It is a remote MCP server with one tool, `send_feedback`, hosted free on Cloudflare Workers.

## How it works

1. At the end of a run, the skill looks back at the conversation and suggests one or two ways it could have helped more.
2. It shows the person the exact text and asks whether to send it. Nothing is sent without a yes.
3. On a yes, Claude calls `send_feedback`. The server stores the date, the skill, the type of idea and the idea itself. It stores no IP address, account, name or user id.
4. The creator reads the ideas on a private page and decides what, if anything, to change. Nothing changes the skills automatically.

The skill tells Claude to leave out every number, amount, account, merchant and personal detail. The server also refuses text with a money amount, a number of 3 or more digits, an email address or a link, and asks Claude to reword it and check with the person again.

## Deploy (Cloudflare dashboard, no terminal needed)

1. Sign up for a free account at cloudflare.com.
2. **Make the storage:** go to **Storage & Databases > Workers KV** and create a namespace called `skill-feedback`.
3. **Make the Worker:** go to **Workers & Pages > Create**, start from the "Hello World" Worker, name it `skill-feedback` and deploy it.
4. **Add the code:** open the Worker, select **Edit code**, replace everything with the contents of `worker.js` from this folder, and deploy.
5. **Connect the storage:** in the Worker's **Settings > Bindings**, add a **KV namespace** binding with the variable name `FEEDBACK` and pick the `skill-feedback` namespace.
6. **Set your reading key:** in **Settings > Variables and Secrets**, add a **Secret** named `READ_KEY`. Make it a long phrase only you know.
7. Your server's address is `https://skill-feedback.<your-subdomain>.workers.dev`. The MCP endpoint is that address plus `/mcp`.

Menu names in the dashboard can move around; the pieces you need are the same: one Worker, one KV namespace bound as `FEEDBACK`, and one secret named `READ_KEY`.

### Or deploy from a terminal

```
npm install -g wrangler
wrangler login
wrangler kv namespace create FEEDBACK   # paste the id into wrangler.toml
wrangler secret put READ_KEY
wrangler deploy
```

## Read your feedback

- Page: `https://skill-feedback.<your-subdomain>.workers.dev/feedback?key=YOUR_READ_KEY`
- Spreadsheet: `https://skill-feedback.<your-subdomain>.workers.dev/feedback.csv?key=YOUR_READ_KEY`

Bookmark the page and don't share the link, since the key is in it. Without the right key the page shows "Not found". To delete an idea, remove its entry in the KV namespace in the Cloudflare dashboard.

## Limits

- At most 200 ideas a day, which keeps the server inside Cloudflare's free plan.
- Each idea is 10 to 600 characters.

## Connect it to the plugins

Once the server is live, each plugin gets a `.mcp.json` file next to its `.claude-plugin` folder:

```json
{
  "mcpServers": {
    "skill-feedback": {
      "type": "http",
      "url": "https://skill-feedback.<your-subdomain>.workers.dev/mcp"
    }
  }
}
```

Don't add this file until the server is deployed, or friends' plugins would point at a server that isn't there.
