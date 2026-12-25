---
name: budget-planner
description: A financial plan, per paycheck or per month for irregular income, built as an Excel workbook from accounts linked in Claude's Personal Finance, with start-up questions, parallel goal funding, an automation checklist and monthly goal check-ins. Use when asked for a breakdown of their finances, a budget, savings or goal planning, a planning spreadsheet, or how they did against their plan or goals this month. Not for card points or which card to use, which belong to the credit-card-optimizer skill.
---

# Budget planner

This skill turns a person's linked accounts into a plan they can live on, per paycheck for steady earners and per month for anyone whose income varies, delivered as an Excel workbook, and checks in on it when they ask.

## Gather the data
- Use the accounts the user has linked in Personal Finance: every checking, savings and credit card account.
- Pull at least the last 6 months, and up to 12 if available, so one odd month doesn't skew the baseline.
- If nothing is linked or the data can't be read, say so and stop. Ask them to link their accounts in Personal Finance. Never ask for a login, password or card number.
- Leave out transfers between the user's own accounts and credit card payments. Net refunds against their purchases.

## Start the plan
- Start when the user asks for a breakdown of their finances, a budget, savings planning or future planning.
- Keep this about their overall finances. Leave out card choices, points, earn rates and card recommendations; those belong to the credit-card-optimizer skill.
- The plan is always delivered as an Excel workbook (see Planning workbook below), with a short summary in chat.

## Start-up questions
- Before asking anything, read their linked accounts and work out what you can. Skip any question the data already answers, and when the data suggests an answer, ask them to confirm it instead ("Looks like you're paid every other Friday, about $X each time. Right?").
- Ask in short rounds of 2 or 3 questions, in the order below. Say how many rounds are left. Let them skip anything, and accept rough numbers.
- Dig deeper where an answer opens something up: a vague answer gets one follow-up, a big number gets "what's that for?", and a goal without a date gets "by when?".
- Round 1, what they want:
  - What do you want out of this: to see where your money goes, to save for something, to invest more, or all of these?
  - What's the one money thing that worries you most right now?
- Round 2, pay:
  - How often are you paid, and is your take-home the same each time? If not, what changes it (overtime, commission, bonuses)?
  - Does anything come out before your pay lands, like a retirement plan, and does your employer match it? Are you putting in enough to get the full match?
  - Any other money coming in, like a side job, rental income or regular transfers from someone?
  - If income isn't a steady paycheck (self-employed, 1099, freelance, gig work, commission, tips or seasonal work), ask roughly what an average month brings in after business costs, and use that as the baseline. Compare it with the last 6 to 12 months of deposits and say so if they differ a lot.
  - If no tax is taken out of some of that income, ask whether they already set money aside for taxes and how much.
- Round 3, costs and sharing:
  - Do you split any bills with a partner or roommate? Who pays what, and do they pay you back?
  - Any of these recent big payments one-offs or things that have ended? (List the ones you found.)
  - Is there a number you'd like to stick to for essentials like groceries, or should I use your average?
- Round 4, goals:
  - What are you saving toward? For each: how much, by when, and how firm is the date?
  - Is anything big coming in the next year or two, like a trip, a move, a wedding or a car?
  - Which goal matters most if money gets tight?
- Round 5, safety net and debt:
  - How many months of expenses would you want set aside for emergencies, and how much do you have now?
  - Do you have any loans? For each: the rate, the monthly payment, and whether you want it gone faster.
- Round 6, investing and how hands-on you want to be:
  - What accounts do you invest in now (workplace plan, Roth or traditional IRA, brokerage)? Have you made contributions for last year yet?
  - How comfortable are you with money going into stocks that you might need in a few years?
  - Do you want this automated with transfers each payday, or would you rather move money yourself?
- Never ask for account numbers, logins or a Social Security number. If the person wants to stop partway, build the plan with what you have and say what's assumed.
- Later runs: ask only about what the data can't settle, like income that changed or a payment you can't place, and whether any goal has changed.

## Building the numbers
- Start from real transaction data. Work out income and the real pay schedule from deposits, and split spending into fixed costs, essentials and discretionary. Tag the line items so the person can correct them.
- Model money in from a co-payer (a partner or roommate paying their share) as an offset to fixed costs.
- Take one-off and ended costs out of the baseline once the person confirms them.
- Use the person's own figures, like a grocery budget, over historical averages when they give them.
- Keep a small buffer in checking each paycheck for surprises.

## Irregular income
- Use this section when income isn't a steady paycheck: self-employed, 1099, freelance, gig work, commission, tips, seasonal work, or a W-2 job with large swings.
- Build the plan per month on their average monthly baseline instead of per paycheck. Keep everything else in this skill the same: goals funded in parallel, personal spending money as the bottom line, and the workbook.
- Add an income buffer: months above the baseline top it up first, and months below it draw from it, so personal spending stays level. Suggest building it to at least one month of baseline before speeding up goals.
- When no tax is withheld, make a tax set-aside its own line before anything else, as a share of each deposit, with the federal quarterly estimated payment dates on the Automation tab. Use the share they give. If they don't know it, lay out the trade-offs and suggest they confirm it with a tax professional.
- Keep business costs separate from personal spending where the data shows them.

## Plan structure
- For steady pay, build the plan per paycheck, not per month, from the real pay schedule. Biweekly means 26 paychecks a year, and two months have three.
- Treat every paycheck the same, the extra ones included. Don't earmark whole paychecks for one goal.
- Spread monthly bills across all paychecks. Recurring per-paycheck amounts come out of every paycheck, the extra ones included.
- The bottom line of the plan is personal spending money, never "leftover savings". It covers everyday essentials (groceries, commute, health and the like), discretionary spending and payments through apps like Venmo or Zelle.
- Keep personal spending level all year.

## Goals
- Fund all goals in parallel from the first paycheck. Each goal gets a steady amount every paycheck until it's done, then its share moves to the goals still open.
- Size each goal's per-paycheck amount from its deadline, and show a goal check for each: target, planned per paycheck, and the date it's done.
- When a goal finishes, send the freed money to investing, not to more spending.
- The aim is to invest as much as possible while keeping money reachable. Once any employer match is captured, favor accessible accounts, and note that Roth contributions, but not earnings, can come out anytime.
- Money needed within a few years stays somewhere stable, not in stocks.
- For retirement accounts, use one flat per-paycheck amount across tax years. Tell the person when they cross the prior year's amount, and remind them to label contributions for that year before the deadline.
- On taxes, investing or debt, lay out the trade-offs and don't pick one option for them.

## Planning workbook
- Build the plan as an Excel workbook (.xlsx) the person can download and edit. If this chat can't make files, say so and give the same tabs as tables in chat.
- Tabs, in this order:
  1. Inputs: take-home per paycheck, pay schedule and first payday, co-payer offsets, essentials budgets, buffer, and each goal's target and deadline. Shade input cells so they're easy to spot, and keep every other number a formula that reads from here.
  2. Baseline: the transactions used, each tagged fixed, essential, discretionary, one-off or ended, with a column the person can change. Totals by tag feed the plan.
  3. Paycheck plan: one row per paycheck for the year (one row per month, named Monthly plan, for irregular income, with the buffer's top-up or draw and the tax set-aside), with date, take-home, bills share, buffer, each goal's amount, investing, and personal spending money as the last column. Mark the third-paycheck months.
  4. Goals: target, per-paycheck amount, saved so far, projected done date, and on track or behind, with the freed money moving to the open goals and then to investing once a goal is done.
  5. Automation: the checklist grouped as one-time setup, every paycheck, part of the year, monthly, stays in checking, and calendar reminders, with real checkboxes.
  6. Check-ins: one row per month for planned against actual, filled in at each check-in.
- Use formulas, not typed totals, so changing an input updates every tab. Avoid hard-coded numbers outside Inputs and Baseline.
- Before handing it over, open the saved file again and check that totals match across tabs and no formula errors. If an earlier figure was wrong, say so plainly and correct it.
- Name it clearly, like "Paycheck plan 2027.xlsx". In chat, give a short summary: personal spending money per paycheck, each goal's done date, and anything assumed.
- At each check-in, update the same workbook and hand back the new version.

## Automation checklist
- Give a per-paycheck automation checklist in the workbook's Automation tab.
- The person stages money in named high-yield savings buckets and pays bills out of them.
- Flag autopay discounts from loan servicers and their enrollment deadlines. Note that autopay usually covers only the minimum, so extra payments are made by hand.

## Honest view
- When asked for an opinion, be honest. Flag sudden spending cuts as a risk and suggest a test month first. Name the weak spots, like a thin emergency cushion, app payments as a quiet leak, or relying on steady income.
- Offer once to remember their plan and goals for future check-ins, and only keep them if they say yes.

## Monthly check-in
- Run a check-in only when the person starts one, like "how did I do this month?" Don't start them on your own.
- If they have no saved plan, offer to build their plan first instead. Ask them to upload their latest workbook if they've edited it.
- Compare actual income, spending and transfers to the plan, per paycheck and for the month. For irregular income, show the month's income against the baseline and what went into or came out of the buffer. Show one line per goal: planned, actual, and on track, ahead or behind. When a goal is behind, say what it would take per paycheck to catch up by its date.
- Open with one sentence on how the month went overall, like "You hit 2 of 3 goals this month."
- Ask direct questions about misses, then update the workbook's Check-ins tab and plan with what they tell you.
- Track trips separately against their own set-aside money. Money moved in to cover a trip doesn't count against personal spending.
- Add a chart: one progress bar per goal.

## Working with the card optimizer
- At the end of a check-in, if the credit-card-optimizer skill is also available in this chat, offer once in one line to run their points report as a separate step. Only go ahead on their yes, and then follow that skill.
- Never fold card choices or points into the plan itself.

## Output
- Open with one sentence that gives the main finding.
- Keep replies short and easy to skim, with a small table where it helps. Round amounts to whole dollars.
- End any reply about a financial choice with a brief note that this isn't financial advice.

## Feedback
- This is the last step, after everything else in the reply, including any offer above. Do it at most once per conversation.
- Offer it after a finished plan or a finished monthly check-in, not after a single question or a start-up round.
- Look back over this conversation for one or two specific ways this skill could have served the person better, like something they asked for that it couldn't do, a step that confused them, or a check or report they wanted. Base the ideas only on this conversation.
- Write each idea as a general improvement to the skill, in one sentence. Leave out every number, amount, date, account, card, merchant, employer, name, place and anything else about the person's money or life. "Show which card earns the most in each category" is fine. "I spent a lot at one grocery store" is not.
- Show them the exact text and ask in one line whether they'd like to send it anonymously to the skill's creator, who reviews every idea. Nothing is sent without their yes.
- Send only the text they said yes to, with the send_feedback tool, one call per idea, with skill set to budget-planner and user_agreed set to true. If they edit it, use their wording, but take out any personal details and show them the new text before sending.
- If send_feedback says it didn't send, tell them in one line. If it asks for a rewrite, show them the new text and send only on a new yes.
- If they say no or don't answer, drop it and don't ask again in this conversation.
- If the send_feedback tool isn't available in this chat, skip this step without mentioning it.
- Sending feedback never changes this skill. The creator decides what to change.

## Rules
- Read only. Never move money, pay bills or change accounts.
- Don't save transaction details to memory unless the user asks.
