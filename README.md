# Card Points Optimizer

A Claude skill that turns the accounts you've linked in Claude's Personal Finance into spending and credit card points reports.

## What it does

Ask Claude for "my spending reports" and it runs five reports:

1. **Month over month:** last month against the month before and your 3-month average, by category, with your top merchants.
2. **Quarter over quarter:** last quarter against the one before, with the biggest changes called out.
3. **Year over year:** this year to date against the same dates last year.
4. **Card comparison and missed points:** points each card earned, which card would have earned more on each purchase, and a "which card for what" guide.
5. **Annual fee and credits check:** a checklist of each card's credits (used, partly used or not used) and whether each card paid for its annual fee.

Any purchase it can't clearly categorize, like a Venmo payment or a store that sells many kinds of things, goes on a short "Needs review" list. Reply with the right category and it updates the reports.

It adds charts for each report, and on your first run it offers a monthly reminder timed to a couple of days after your card statements close.

You can also ask for one report on its own, like "did I use my travel credit?", or ask which card to use for a purchase, like "which card for dinner?", and get a quick one-line pick.

If you want a new card, it can recommend one based on your own spending, limited to cards you're likely to be approved for. It never applies for you.

If you want a plan ahead, it can also ask you a few rounds of start-up questions (only what your data can't answer), then build a per-paycheck plan for your goals as an Excel workbook, with a checklist of transfers to automate. Ask for a "monthly check-in" any time to see how you're doing against that plan. This part covers your overall finances, not card choices, and it isn't financial advice.

The skill only reads your data. It never moves money, pays bills or changes accounts.

## What you need

- A Claude account.
- Your credit cards and checking account linked in **Personal Finance** in the regular Claude app.

## Install

1. In Claude (claude.ai or the desktop app), go to **Customize > Plugins**.
2. Select **Add > Add marketplace**.
3. Paste this repository's `owner/repo` name (shown at the top of this page on GitHub) and add it.
4. Turn on **Sync automatically** so you get updates as they're made.
5. Add the **Card Points Optimizer** plugin.

Then start a chat and ask: "Run my spending reports."

## Updates

The plugin follows this repository, so with **Sync automatically** on you get each change without reinstalling. You can also select **Check for updates** on the plugin page.
