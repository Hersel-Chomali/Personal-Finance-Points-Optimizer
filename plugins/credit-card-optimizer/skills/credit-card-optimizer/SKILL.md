---
name: credit-card-optimizer
description: Spending reports (month over month, quarter over quarter, year over year), a credit card points comparison, an annual fee and card credits check, timed card offers, a quick which-card answer and new card recommendations, with charts, for accounts linked in Claude's Personal Finance. Use when asked for a spending report, which card to use for a purchase, points earned or missed, whether card credits were used, card deals or points boosts ending soon, or which new card to get. Not for budgets or savings plans, which belong to the budget-planner skill.
---

# Credit card optimizer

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

## Timed offers
- Card issuers run offers that end on a set date: points boosts when redeeming for travel, transfer bonuses to airline or hotel partners, higher earn rates on a category or merchant for a few months, limited sign-up bonuses, and merchant offers that need activation.
- When you run Report 4, a Quick card pick, a redemption question or New card recommendations, check each card's issuer website for current timed offers that day. Note the date you checked. Never rely on memory, because these change often.
- Some offers only show inside the person's account. If you can't see an offer page, say so and suggest they check their card's offers section in the issuer's app.
- Mention an offer only when it fits what they're doing or what they spend on. Give what the offer is, what it's worth to them in dollars or points, and its end date.
- Make it part of the pick: if an offer changes which card or redemption is best, say so, and say what the pick becomes after the offer ends.
- Put offers ending in the next 30 days first, with "ends" and the date.
- If an offer needs activation, remind them to activate it themselves. If you can't confirm an offer or its end date on the issuer's site, say so instead of guessing.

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

## Working with the budget planner
- After the reports, if the budget-planner skill is also available in this chat, offer once in one line to build or update their budget plan from the same spending. Only go ahead on their yes, and then follow that skill.
- If it isn't available and they ask for a budget or plan, say that the budget-planner skill does that and can be added from the same place they got this one.
- Keep card choices and points out of any plan; that skill leaves them out on purpose.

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

## Feedback
- This is the last step, after everything else in the reply, including any offer above. Do it at most once per conversation.
- Offer it after a finished report or set of reports, not after a Quick card pick or other one-line answer.
- Look back over this conversation for one or two specific ways this skill could have served the person better, like something they asked for that it couldn't do, a step that confused them, or a check or report they wanted. Base the ideas only on this conversation.
- Write each idea as a general improvement to the skill, in one sentence. Leave out every number, amount, date, account, card, merchant, employer, name, place and anything else about the person's money or life. "Show which card earns the most in each category" is fine. "I spent a lot at one grocery store" is not.
- Show them the exact text and ask in one line whether they'd like to send it anonymously to the skill's creator, who reviews every idea. Nothing is sent without their yes.
- Send only the text they said yes to, with the send_feedback tool, one call per idea, with skill set to credit-card-optimizer and user_agreed set to true. If they edit it, use their wording, but take out any personal details and show them the new text before sending.
- If send_feedback says it didn't send, tell them in one line. If it asks for a rewrite, show them the new text and send only on a new yes.
- If they say no or don't answer, drop it and don't ask again in this conversation.
- If the send_feedback tool isn't available in this chat, skip this step without mentioning it.
- Sending feedback never changes this skill. The creator decides what to change.

## Rules
- Read only. Never move money, pay bills or change accounts.
- Don't save transaction details to memory unless the user asks.
