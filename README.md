# Card Points Optimizer and Paycheck Planner

Two Claude skills that turn the accounts you've linked in Claude's Personal Finance into spending reports, credit card points advice and a per-paycheck plan. They live in one marketplace, so you can install either one or both.

## Card Points Optimizer

Ask Claude for "my spending reports" and it runs five reports:

1. **Month over month:** last month against the month before and your 3-month average, by category, with your top merchants.
2. **Quarter over quarter:** last quarter against the one before, with the biggest changes called out.
3. **Year over year:** this year to date against the same dates last year.
4. **Card comparison and missed points:** points each card earned, which card would have earned more on each purchase, and a "which card for what" guide.
5. **Annual fee and credits check:** a checklist of each card's credits (used, partly used or not used) and whether each card paid for its annual fee.

It also:

- Gives a quick one-line pick when you ask which card to use, like "which card for dinner?"
- Checks your card issuers' sites for timed offers, like points boosts, transfer bonuses and limited earn rates, and lists the ones ending soon.
- Puts purchases it can't clearly categorize on a short "Needs review" list for you to sort.
- Adds charts for each report, and offers a monthly reminder timed to a couple of days after your card statements close.
- Recommends a new card from your own spending if you want one. It never applies for you.

## Paycheck Planner

Ask Claude to "plan my paychecks" or for a breakdown of your finances. It asks a few rounds of start-up questions (only what your data can't answer), then builds a per-paycheck plan for your goals as an Excel workbook, with a checklist of transfers to automate. Ask for a "monthly check-in" any time to see how you're doing against the plan. It covers your overall finances, not card choices, and it isn't financial advice.

## Using both

If you install both, each one offers the other when it fits: the card optimizer offers to build your plan after your reports, and the planner offers your points report after a check-in. Card choices stay out of the plan.

Both skills only read your data. They never move money, pay bills or change accounts.

## What you need

- A Claude account.
- Your credit cards and checking account linked in **Personal Finance** in the regular Claude app.

## Install

1. In Claude (claude.ai or the desktop app), go to **Customize > Plugins**.
2. Select **Add > Add marketplace**.
3. Paste this repository's `owner/repo` name (shown at the top of this page on GitHub) and add it.
4. Turn on **Sync automatically** so you get updates as they're made.
5. Add the **Card Points Optimizer** plugin, the **Paycheck Planner** plugin, or both.

Then start a chat and ask: "Run my spending reports" or "Plan my paychecks."

## Updates

The plugins follow this repository, so with **Sync automatically** on you get each change without reinstalling. You can also select **Check for updates** on a plugin page.
