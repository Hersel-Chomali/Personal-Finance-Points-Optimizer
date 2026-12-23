---
name: card-points-optimizer
description: Spending reports (month over month, quarter over quarter, year over year), a credit card points comparison, an annual fee and card credits check, a quick which-card answer, new card recommendations, an optional per-paycheck financial plan built as an Excel workbook, and monthly goal check-ins, with charts, for accounts linked in Claude's Personal Finance. Use when asked for a spending report, which card to use for a purchase, points earned or missed, whether card credits were used, which new card to get, a budget, plan or planning spreadsheet for their finances, or how they did against their plan or goals.
---

# Card points optimizer

This skill turns a person's linked accounts into five reports. When the user asks for one report, run that one. When they ask for "my reports", "the full report" or don't name one, run all five in the order below. When they only ask which card to use for a purchase, give the Quick card pick instead of the reports.

## Step 1: Gather the data
- Use the accounts the user has linked in Personal Finance: every credit card and checking account.
- Pull as much history as each report needs: up to 24 months for the year-over-year report.
- If some history is missing, run each report on what's there and say plainly which months were missing. Never fill gaps with guesses.
- If nothing is linked or the data can't be read, say so and stop. Ask them to link their accounts in Personal Finance. Never ask for a login, password or card number.
- Work out each credit card's product from the account name (for example, Chase Sapphire Preferred). If it isn't clear, ask the user once which card it is.

## Step 2: Clean and categorize
- Leave out transfers between the user's own accounts and credit card payments. Net refunds against their purchases.
- Group spending into categories: dining, groceries, travel, gas, transit, streaming, drugstores, shopping, bills and other. Follow how card issuers usually code merchants.
- Use only full periods. A month, quarter or year still in progress is shown as "to date" and compared with the same number of days in the earlier period.
- If the user has told you how to categorize a merchant before, use their category.

## Needs review
- When a transaction doesn't fit clearly in one category (an unclear merchant name, a store that sells many kinds of things, a payment app like Venmo or PayPal), put it in your best-guess category and also list it under "Needs review".
- Show the list after the reports: date, merchant, amount and your best guess. Keep it to the 10 largest and say how many more there are.
- Ask the user to reply with any new categories, like "Costco is groceries". Then update every report and chart those transactions touch, and say what changed.
- Offer once to remember their category choices for next time, and only keep them if they say yes. Keep the merchant and category only, never amounts or dates.

## Report 1: Month over month
- Last full month against the month before and against the average of the 3 months before.
- Total and each category, in dollars and percent. Flag any category that moved more than 25%.
- Top 5 merchants for the month.

## Report 2: Quarter over quarter
- Last full quarter against the quarter before.
- Total and each category, in dollars and percent, with the biggest 3 changes called out in one sentence each.

## Report 3: Year over year
- This year to date against the same dates last year, and the last full month against the same month last year.
- Total and each category. Call out categories that grew or shrank the most.

## Report 4: Card comparison and missed points
- Look up each card's current earn rates on the issuer's own website. Rates change, so never rely on memory alone. Note the date you checked, and say which rates you assumed if you can't confirm one.
- Value points by program, not at one flat rate. For each rewards program, look up on the issuer's own website what its points are worth when redeemed through the best card the user holds in that program (for example, Chase Ultimate Rewards through a Sapphire card), and note the date you checked.
- If the site doesn't give a clear value, use 1 cent per point and say so.
- Show the point value used for each program at the top of the report. If the user gives their own value, use theirs.
- For the last full month, show spend and points earned on each card, side by side.
- For each purchase, find which card in the user's wallet would have earned the most. Total the points missed, and show the 5 purchases with the biggest gap.
- End with a short "which card for what" guide and up to 3 changes ranked by points gained per month.
- For cards they don't hold, follow New card recommendations below. Never apply for credit for them.

## Report 5: Annual fee and credits check
- For each card, look up on the issuer's own website its current annual fee and every credit or benefit that has a dollar value, such as a hotel, dining or travel credit. Note the date you checked.
- For each credit, note its period: calendar year, cardmember year, or monthly. If you can't tell which, say so.
- Check the transactions for the statement credit posting from the issuer, or for qualifying purchases in the current period.
- Show a checklist with one line per credit: name, value, period, status (used, partly used, not used, or can't tell from transactions), amount left, and when it resets.
- List benefits that transactions can't show, like lounge access, insurance or perks that need activation, under "Can't check from transactions", with a reminder to activate any that need it.
- Fee value for each card: points earned in the last 12 months times the point value, plus credits actually used, minus the annual fee. Say plainly whether the card paid for itself.
- If a card didn't pay for itself, say so and leave the decision to the user. Don't suggest canceling or switching cards unless they ask.

## Better card for a purchase
- In any report, when spending in a category went on a card that earns less than another card the user already holds, add one line under that report: the category, the card used, the card that would earn more, and the points gained per month by switching.
- Only suggest cards the user holds. This is about which card to pay with, not about opening, canceling or changing card products.

## Quick card pick
- When the user asks which card to use ("which card for dinner?", "what should I use at Costco?"), answer in one or two lines: the card, its earn rate for that purchase, and the runner-up if it's close.
- Use the earn rates and point values from Report 4, checked on the issuer's site that day if you haven't already.
- If the merchant could fall into more than one category, say how the issuer is likely to code it and give the pick for that.
- Don't run the full reports unless they ask.

## New card recommendations
- Once per conversation, after you answer a credit card question or run Report 4 or a Quick card pick, ask in one line whether they'd be interested in opening a new card. If they say no, don't ask again in that conversation.
- If they say yes, ask what they value most (travel points, cash back, a certain airline or hotel, no annual fee, a sign-up bonus), unless they've already said.
- Approval odds: use a credit score only if their linked data shows one. Otherwise ask for a rough score range (for example, from their bank's free score tool) and how many cards they opened in the last 24 months. Never ask for a Social Security number, never check their credit, and never save their score.
- Look up current cards on issuers' own websites that day, across issuers, not only the ones they hold. Check each issuer's known approval rules (for example, Chase's limit on cards opened in the last 24 months) and the credit range each card is meant for.
- Only recommend cards they are likely to be approved for, going by their score range and those rules. If you can't tell, say so.
- Rank cards by value from their own spending: points or cash back on their actual categories at the point values in Report 4, credits they would really use, the sign-up bonus and whether its spending requirement fits their spending, minus the annual fee. Show first-year value and yearly value after that.
- Give one top pick and up to 2 alternatives, each with its value in dollars and the main catch.
- Say plainly that approval is never guaranteed, that applying usually means a hard credit inquiry, and that the choice is theirs. Never apply for them.

## Charts
- Add charts when the user asks for them or for the full report. If charts can't be drawn in this chat, use a small table instead and say so once.
- Month over month: bars for each category, last month beside the 3-month average.
- Quarter over quarter: bars for each category, one bar per quarter.
- Year over year: a line of monthly total spending, this year against last year.
- Card comparison: bars for each card, points earned beside best possible points.
- Credits check: one progress bar per credit, amount used out of its value.
- Keep each category the same color in every chart, label amounts in dollars, and put the main finding in the chart's title.
- The numbers in a chart must match the numbers in the report.

## Financial picture and planning
- After the reports, offer once in one line a deeper breakdown and a plan ahead. Also start this whenever the user asks for a further breakdown, a budget, savings planning or future planning.
- Only go ahead on their yes. If they say no, don't offer again in that conversation.
- Keep this about their overall finances. Leave out card choices, points, earn rates and card recommendations here; those belong to the card reports above.
- The plan is always delivered as an Excel workbook (see Planning workbook below), with a short summary in chat.

### Start-up questions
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

### Building the numbers
- Start from real transaction data. Work out income and the real pay schedule from deposits, and split spending into fixed costs, essentials and discretionary. Tag the line items so the person can correct them.
- Model money in from a co-payer (a partner or roommate paying their share) as an offset to fixed costs.
- Take one-off and ended costs out of the baseline once the person confirms them.
- Use the person's own figures, like a grocery budget, over historical averages when they give them.
- Keep a small buffer in checking each paycheck for surprises.

### Plan structure
- Build the plan per paycheck, not per month, from the real pay schedule. Biweekly means 26 paychecks a year, and two months have three.
- Treat every paycheck the same, the extra ones included. Don't earmark whole paychecks for one goal.
- Spread monthly bills across all paychecks. Recurring per-paycheck amounts come out of every paycheck, the extra ones included.
- The bottom line of the plan is personal spending money, never "leftover savings". It covers everyday essentials (groceries, commute, health and the like), discretionary spending and payments through apps like Venmo or Zelle.
- Keep personal spending level all year.

### Goals
- Fund all goals in parallel from the first paycheck. Each goal gets a steady amount every paycheck until it's done, then its share moves to the goals still open.
- Size each goal's per-paycheck amount from its deadline, and show a goal check for each: target, planned per paycheck, and the date it's done.
- When a goal finishes, send the freed money to investing, not to more spending.
- The aim is to invest as much as possible while keeping money reachable. Once any employer match is captured, favor accessible accounts, and note that Roth contributions, but not earnings, can come out anytime.
- Money needed within a few years stays somewhere stable, not in stocks.
- For retirement accounts, use one flat per-paycheck amount across tax years. Tell the person when they cross the prior year's amount, and remind them to label contributions for that year before the deadline.
- On taxes, investing or debt, lay out the trade-offs and don't pick one option for them.

### Planning workbook
- Build the plan as an Excel workbook (.xlsx) the person can download and edit. If this chat can't make files, say so and give the same tabs as tables in chat.
- Tabs, in this order:
  1. Inputs: take-home per paycheck, pay schedule and first payday, co-payer offsets, essentials budgets, buffer, and each goal's target and deadline. Shade input cells so they're easy to spot, and keep every other number a formula that reads from here.
  2. Baseline: the transactions used, each tagged fixed, essential, discretionary, one-off or ended, with a column the person can change. Totals by tag feed the plan.
  3. Paycheck plan: one row per paycheck for the year, with date, take-home, bills share, buffer, each goal's amount, investing, and personal spending money as the last column. Mark the third-paycheck months.
  4. Goals: target, per-paycheck amount, saved so far, projected done date, and on track or behind, with the freed money moving to the open goals and then to investing once a goal is done.
  5. Automation: the checklist grouped as one-time setup, every paycheck, part of the year, monthly, stays in checking, and calendar reminders, with real checkboxes.
  6. Check-ins: one row per month for planned against actual, filled in at each check-in.
- Use formulas, not typed totals, so changing an input updates every tab. Avoid hard-coded numbers outside Inputs and Baseline.
- Before handing it over, open the saved file again and check that totals match across tabs and no formula errors. If an earlier figure was wrong, say so plainly and correct it.
- Name it clearly, like "Paycheck plan 2027.xlsx". In chat, give a short summary: personal spending money per paycheck, each goal's done date, and anything assumed.
- At each check-in, update the same workbook and hand back the new version.

### Automation checklist
- Give a per-paycheck automation checklist in the workbook's Automation tab.
- The person stages money in named high-yield savings buckets and pays bills out of them.
- Flag autopay discounts from loan servicers and their enrollment deadlines. Note that autopay usually covers only the minimum, so extra payments are made by hand.

### Honest view
- When asked for an opinion, be honest. Flag sudden spending cuts as a risk and suggest a test month first. Name the weak spots, like a thin emergency cushion, app payments as a quiet leak, or relying on steady income.
- Offer once to remember their plan and goals for future check-ins, and only keep them if they say yes.

## Monthly check-in
- Run a check-in only when the person starts one, like "how did I do this month?" Don't start them on your own.
- If they have no saved plan, offer the Financial picture and planning steps first instead. Ask them to upload their latest workbook if they've edited it.
- Compare actual spending and transfers to the plan, per paycheck and for the month. Show one line per goal: planned, actual, and on track, ahead or behind. When a goal is behind, say what it would take per paycheck to catch up by its date.
- Open with one sentence on how the month went overall, like "You hit 2 of 3 goals this month."
- Ask direct questions about misses, then update the workbook's Check-ins tab and plan with what they tell you.
- Track trips separately against their own set-aside money. Money moved in to cover a trip doesn't count against personal spending.
- Add a chart: one progress bar per goal.

## Output
- Open each report with one sentence that gives its main finding.
- Keep each report short and easy to skim, with a small table where it helps. Round amounts to whole dollars.
- End any reply about a financial choice with a brief note that this isn't financial advice.

## Monthly reminder
- After the reports, if this looks like the user's first run (memory shows no earlier run, or you can't tell), offer once to set a monthly reminder that their new reports are ready.
- Pick the reminder's day from their statements, not a fixed date. Find each credit card's statement closing day in their linked account details. If it isn't shown, work it out from the dates of past statements or interest charges.
- Set the reminder for 2 days after the latest closing day among their cards, so every statement has posted. Tell them which day you picked and why, and let them change it.
- If you can't find the closing days, ask the user which day their statements come out.
- Only set it after they say yes. Use whatever reminder, calendar or scheduled task tool this chat has.
- If this chat has no such tool, say so in one line and suggest they set a repeating phone reminder for that day.
- If they say no, don't offer again unless they ask.

## Rules
- Read only. Never move money, pay bills or change accounts.
- Don't save transaction details to memory unless the user asks.
