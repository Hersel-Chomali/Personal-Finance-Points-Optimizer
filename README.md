# Credit Card Optimizer and Budget Planner

Two Claude skills that turn the accounts you've linked in Claude's Personal Finance into spending reports, credit card points advice and a budget plan. They live in one marketplace, so you can install either one or both.

## Credit Card Optimizer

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

## Budget Planner

Ask Claude to "plan my budget" or for a breakdown of your finances. It asks a few rounds of start-up questions (only what your data can't answer), then builds a plan for your goals as an Excel workbook, with a checklist of transfers to automate. Steady earners get a per-paycheck plan. If your income varies (self-employed, 1099, freelance, gig work, commission or tips), it asks roughly what an average month brings in, uses that as the baseline, and builds a monthly plan with an income buffer and a tax set-aside. Ask for a "monthly check-in" any time to see how you're doing against the plan. It covers your overall finances, not card choices, and it isn't financial advice.

## Using both

If you install both, each one offers the other when it fits: the card optimizer offers to build your budget plan after your reports, and the planner offers your points report after a check-in. Card choices stay out of the plan.

Both skills only read your data. They never move money, pay bills or change accounts. The only thing they can send out is an improvement idea that you approve (see below).

## What you need

- A Claude account.
- Your credit cards and checking account linked in **Personal Finance** in the regular Claude app.

## Install

1. In Claude (claude.ai or the desktop app), go to **Customize > Plugins**.
2. Select **Add > Add marketplace**.
3. Paste this repository's `owner/repo` name (shown at the top of this page on GitHub) and add it.
4. Turn on **Sync automatically** so you get updates as they're made.
5. Add the **Credit Card Optimizer** plugin, the **Budget Planner** plugin, or both.

Then start a chat and ask: "Run my spending reports" or "Plan my budget."

## Optional: send ideas to improve the skills

After a finished report, plan or check-in, each skill may suggest one or two ways it could have helped you more, and asks before sending. If you say yes, only that one-sentence idea is sent, with no numbers, accounts, merchants or other personal details. Ideas go to a small feedback inbox that the skills' creator reads, and nothing about the skills changes unless the creator decides to change it.

To turn this on, connect the feedback server once:

1. In Claude, go to **Customize > Plugins** and open **Credit Card Optimizer** or **Budget Planner**.
2. Select **Finish setup**. An **Add custom connector** window opens with the server address already filled in (`https://skill-feedback.finance-skills.workers.dev/mcp`) and sign-in set to **No sign-in**.
3. Select **Add**.

If you have both plugins and the second one also shows **Finish setup**, do the same there. If you skip this, the skills work as usual and just won't offer to send ideas.

## Updates

The plugins follow this repository, so with **Sync automatically** on you get each change without reinstalling. You can also select **Check for updates** on a plugin page.

The plugins were renamed in December 2026: Card Points Optimizer is now **Credit Card Optimizer**, and Paycheck Planner is now **Budget Planner**. If you installed the old names, they move to the new ones on your next update.
