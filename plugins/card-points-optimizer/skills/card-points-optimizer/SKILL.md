---
name: card-points-optimizer
description: Spending reports (month over month, quarter over quarter, year over year), a credit card points comparison, and an annual fee and card credits check, with charts, for accounts linked in Claude's Personal Finance. Use when asked for a spending report, which card to use, points earned or missed, or whether card credits were used.
---

# Card points optimizer

This skill turns a person's linked accounts into five reports. When the user asks for one report, run that one. When they ask for "my reports", "the full report" or don't name one, run all five in the order below.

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
- Value points at 1 cent each unless the user gives another value.
- For the last full month, show spend and points earned on each card, side by side.
- For each purchase, find which card in the user's wallet would have earned the most. Total the points missed, and show the 5 purchases with the biggest gap.
- End with a short "which card for what" guide and up to 3 changes ranked by points gained per month.
- Suggest a card they don't hold only if they ask. Never push them to apply for credit.

## Report 5: Annual fee and credits check
- For each card, look up on the issuer's own website its current annual fee and every credit or benefit that has a dollar value, such as a hotel, dining or travel credit. Note the date you checked.
- For each credit, note its period: calendar year, cardmember year, or monthly. If you can't tell which, say so.
- Check the transactions for the statement credit posting from the issuer, or for qualifying purchases in the current period.
- Show a checklist with one line per credit: name, value, period, status (used, partly used, not used, or can't tell from transactions), amount left, and when it resets.
- List benefits that transactions can't show, like lounge access, insurance or perks that need activation, under "Can't check from transactions", with a reminder to activate any that need it.
- Fee value for each card: points earned in the last 12 months times the point value, plus credits actually used, minus the annual fee. Say plainly whether the card paid for itself.
- If a card didn't pay for itself, say so and leave the decision to the user. Don't suggest canceling or switching cards unless they ask.

## Charts
- Add charts when the user asks for them or for the full report. If charts can't be drawn in this chat, use a small table instead and say so once.
- Month over month: bars for each category, last month beside the 3-month average.
- Quarter over quarter: bars for each category, one bar per quarter.
- Year over year: a line of monthly total spending, this year against last year.
- Card comparison: bars for each card, points earned beside best possible points.
- Credits check: one progress bar per credit, amount used out of its value.
- Keep each category the same color in every chart, label amounts in dollars, and put the main finding in the chart's title.
- The numbers in a chart must match the numbers in the report.

## Output
- Open each report with one sentence that gives its main finding.
- Keep each report short and easy to skim, with a small table where it helps. Round amounts to whole dollars.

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
