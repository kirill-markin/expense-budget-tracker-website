---
title: "How to Export YNAB Data and Check Both Files"
description: "Export your YNAB plan and transactions as CSV or TSV, then check a bank balance and a budget category before moving to a spreadsheet or another tracker."
date: "2026-12-17"
image: "https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/35a72bc7010ca8c4c2869d5dd3f7a74c58156217739bfad54dadc9e24e69ed0a.webp"
keywords:
  - "how to export ynab data"
  - "ynab csv export"
  - "export ynab transactions"
  - "ynab plan and register"
---

In the YNAB web app, click your plan name at the top of the left sidebar and choose **Export Plan**. Save both files. The plan file contains your categories, category groups, and monthly figures. The register file contains your transactions. YNAB exports them as CSV files, or as tab-separated TSV files if your currency uses a decimal comma. [YNAB’s export guide](https://support.ynab.com/en_us/how-to-export-plan-data-Sy_CouWA9)

Before you move to a spreadsheet or another tracker, use the register to rebuild what each account had at the end of a statement period. Then use the plan file to check what was left to spend in one category.

![A person checks a blue fabric sleeve against its paper pattern beside an open project bag](https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/35a72bc7010ca8c4c2869d5dd3f7a74c58156217739bfad54dadc9e24e69ed0a.webp)

## Export selected transactions and save any extras

For a smaller export, open one account or **All Accounts** in the sidebar. Use search or the date filter under **View** to narrow the list, tick the rows you want, then choose **More** → **Export # Transactions**. [YNAB’s steps for exporting selected transactions](https://support.ynab.com/en_us/how-to-export-plan-data-Sy_CouWA9)

Save any targets and category notes you need separately. You can also download transaction photos one at a time from the register. If you’ve canceled a paid subscription, download what you need before the current subscription period ends. [YNAB’s export guide](https://support.ynab.com/en_us/how-to-export-plan-data-Sy_CouWA9), [YNAB’s subscription guide](https://support.ynab.com/en_us/how-to-manage-your-subscription-BJXBVDb0q?mobile-help=true)

## Check each account against a closed statement

1. Pick a closed statement period that the YNAB register covers in full. Use that account’s statement opening balance. Leave out any YNAB starting-balance entry already included in that opening. If you’re starting with the full register instead, enter zero for **Opening** and count the dedicated **Starting Balance** entry once. [YNAB’s guide to starting balances](https://support.ynab.com/en_us/the-starting-balance-an-overview-H1uozOfJs)
2. Match register entries to the bank’s posted transactions for that period. Check both ends of the date range. For example, a payment dated November 30 in YNAB that posted on December 1 belongs in the December statement check. Use the statement’s posting dates to decide which entries count, even if a later payment now shows as cleared in YNAB. Flag missing or duplicate register entries as you go. [YNAB’s reconciliation troubleshooting guide](https://support.ynab.com/en_us/troubleshooting-reconciliation-issues-rJkijlVki)
3. Add the matched register inflows to the opening balance and subtract the matched outflows. Enter outflows as positive amounts in the worksheet below. Compare the result with that account’s cleared closing balance at the bank on the same date.

In this November example, both accounts are in dollars and every transaction shown posted by November 30.

| November activity | Checking | Savings |
| --- | ---: | ---: |
| Statement opening balance | $1,200 | $300 |
| Pay | +$950 | |
| Groceries | −$180 | |
| Transfer from checking to savings | −$250 | +$250 |
| Cleared closing balance | $1,720 | $550 |

The $250 transfer appears in both cash accounts and leaves Groceries unchanged. If both transfer entries go missing, checking comes to $1,970 and savings to $300. The combined balance still comes to $2,270, which is why the two account rows need to match on their own. [YNAB’s guide to transfers](https://support.ynab.com/transfer-transactions-a-guide-HJOsZz4Jj?mobile-help=true)

## Check what rolled over in one category

Pick a month and an ordinary spending category that ended the previous month with money left. In the plan file, take the previous month’s **Available** and add **Assigned** and signed **Activity** from the month you’re checking. In the example, Groceries carries $35 into November, gets another $220, and has −$180 in Activity. That leaves $75 in November’s Available. If you get $40, look for the prior month’s $35. Credit card payment categories and month-end overspending follow their own rules. [YNAB’s monthly rollover guide](https://support.ynab.com/en_us/when-the-month-rolls-over-a-guide-rkyyd6qC9?mobile-help=true), [YNAB’s glossary](https://support.ynab.com/en_us/ynab-glossary-a-guide-BJd80SORq?mobile-help=true)

## Copy the worksheet

Paste this tab-separated block into cell A1 of a blank sheet. If it lands in one column, split it using tabs. Replace the sample amounts with your own. In **Reference**, enter each account’s cleared balance from the bank at the statement close. For the category, enter **Available** for the month you’re checking from the plan export and confirm it against the same month in YNAB. A zero in **Difference** means that row matches.

```text
Account	Opening	Inflow	Outflow	Calculated	Reference	Difference
Checking	1200	950	430	=B2+C2-D2	1720	=E2-F2
Savings	300	250	0	=B3+C3-D3	550	=E3-F3
Combined	=B2+B3	=C2+C3	=D2+D3	=B4+C4-D4	=F2+F3	=E4-F4
Category	Rollover	Assigned	Activity	Calculated	Reference	Difference
Groceries	35	220	-180	=B6+C6+D6	75	=E6-F6
```

If an account is off, check the opening balance, posting dates, and both sides of any transfer against the source rows. When a category is off, check the month on each figure and the sign on Activity. [How to reconcile your budget with your bank balance](/blog/how-to-reconcile-your-budget-with-your-bank-balance/)

Keep the two original files with the worksheet in a private folder. If you’re switching trackers, try one closed period in a separate test sheet or workspace before moving the rest. Compare the cleared account balances at the same cutoff and check the category if the new tracker shows a monthly amount left to spend.

*This AI-assisted guide draws on YNAB’s published instructions. The worked example is fictional.*
