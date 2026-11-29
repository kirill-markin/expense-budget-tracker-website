---
title: "How to Export Quicken Transactions to CSV on Mac and Windows"
description: "Export Quicken Classic transactions to CSV on Mac or Windows, then check one bank statement for missing rows, misclassified transfers, and duplicate splits."
date: "2026-11-29"
image: "https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/3b5997930a231a16bf0a8923b480a2caa2df3958c1757d19ea1ae36f8f75636f.webp"
keywords:
  - "export Quicken transactions to CSV"
  - "Quicken Classic CSV export"
  - "Quicken transaction report"
  - "export Quicken to Excel"
---

Quicken Classic for Mac exports CSV from the account register. On Windows, open a Transactions report and save it as CSV if that option appears, or export it to Excel and save it as CSV there.

Start with one closed checking or savings statement. Use the first and last dates the statement covers, even if there’s no activity on those days. Record the statement’s opening and closing balances. The opening balance is your starting point before any activity from the first covered day. Use both balances to check the export before you work with it in a spreadsheet or move it into another tracker.

![Two pieces of apple pie sit on a plate beside the single gap they came from](https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/3b5997930a231a16bf0a8923b480a2caa2df3958c1757d19ea1ae36f8f75636f.webp)

## Export Quicken transactions to CSV on Mac

1. Open the account register and set its date range to the statement period. Clear any search text and transaction type or status filters so you can see all the rows in that range.
2. Choose **File → Export → Register Transactions to CSV File…**
3. Select **All visible transactions** and leave **Include Scheduled transactions** unchecked. Click **Next**, choose a file name and location, and click **Save**. [Quicken’s Mac register export instructions](https://info.quicken.com/mac/exporting-register-transactions-to-a-csv-spreadshe)

## Export a Quicken Transactions report on Windows

1. Open **Reports → Reports & Graphs Center**, select **Transactions** under **Banking**, and click **Show Report**. You can also use **Reports → Banking → Transactions**. [Quicken’s Windows export instructions](https://info.quicken.com/win/export-data-from-quicken), [Quicken’s Banking menu instructions](https://www.quicken.com/support/working-categories-quicken/)
2. In **Customize**, set the statement dates and select the account on that statement. Check for category, payee, tag, or status filters left over from a saved report. If **Advanced → Transfers** offers **Include all**, select it and check that a known transfer appears. [Quicken’s report filter guide](https://info.quicken.com/win/what-if-the-numbers-look-wrong-on-my-report-or-gra), [Quicken’s transfer settings](https://info.quicken.com/win/how-do-i-use-the-advanced-tab-to-customize-a-repor)
3. If you need the categories within split purchases and the report offers **Display → Breakdown of split trans.**, turn it on. Check a known split in the report. Confirm that the amounts retain their cents and use the account’s currency. [Quicken’s report display settings](https://info.quicken.com/win/how-do-i-use-the-display-tab-to-customize-a-report)

To save a CSV from the report, click **Print** on the toolbar. Under **Print to**, select **Export to**, then **CSV file** if offered. Click **Export** and choose a location. [Quicken’s report export options](https://info.quicken.com/win/how-do-i-save-a-report-or-graph)

For the Excel route, choose **Export → Export to Excel Worksheet** from the report and save the file. Open a copy in Excel and select the worksheet with your transactions. Choose **File → Save As** and pick a CSV format. Excel saves only the active worksheet to CSV. [Quicken’s Excel export instructions](https://info.quicken.com/win/export-data-from-quicken), [Microsoft’s guide to saving a worksheet as CSV](https://support.microsoft.com/en-us/excel/save-a-workbook-to-text-format-txt-or-csv)

## Match the CSV to the bank statement

Keep the original export and make your edits in a copy. Remove report titles, blank rows, and subtotals so you have a single header row and the transaction detail. Inspect the lines of a split purchase before deleting anything that looks like a subtotal. Record the opening balance separately from the rows you sum.

Check the account and currency, then match a known deposit and withdrawal before converting signed amounts or separate debit and credit columns. A date like `10/11/2026` can mean October 11 or November 10. If the spreadsheet’s interpretation is unclear, import the date column as text. Compare it with Quicken before converting the dates. [Microsoft’s guide to importing CSV files](https://support.microsoft.com/en-us/excel/get-started/import-or-export-text-txt-or-csv-files)

Match each posted statement item to a transaction in the export by amount, payee or description, and date. Then look for export rows that have no statement match. If rows are missing or extra near either cutoff, check Quicken just outside the date range. The register date and the bank’s posting date can differ. If you find a missing match there, widen the export and bring over the matched row. Use the bank’s posting date to decide what belongs in the statement period. Leave scheduled reminders, pending items, and rows posted after the cutoff out of the checked CSV.

## A worked example with a transfer and a split purchase

This illustrative October statement has four checking transactions. The savings row shows the other side of the $150 transfer. Use the columns in your own export to build your worksheet.

| Posted date | Account | Transaction | Signed amount (USD) | Treatment |
| --- | --- | --- | ---: | --- |
| 2026-10-02 | Checking | Payroll | +1,200.00 | Income |
| 2026-10-07 | Checking | Store purchase | -90.00 | $65 groceries and $25 household |
| 2026-10-12 | Checking | Move to savings | -150.00 | Transfer to savings |
| 2026-10-12 | Savings | Move from checking | +150.00 | Same transfer from checking |
| 2026-10-20 | Checking | Grocery refund | +20.00 | Offset grocery spending |

Add the posted amounts to the opening balance for each account. Checking closes at **$1,980** ($1,000 + $1,200 − $90 − $150 + $20). Savings closes at **$450** ($300 + $150). Each side of the transfer belongs in its own account’s balance. In a checking-only review, use the savings deposit to confirm the transfer and keep it outside the checking total. For help with a balance difference, see [how to reconcile your budget with your bank balance](/blog/how-to-reconcile-your-budget-with-your-bank-balance/).

Check spending separately. The $20 refund brings grocery spending down to $45. Add $25 for household items and you get **$70** in net spending.

- Label the $150 as a transfer to savings. If it’s filed as an expense, checking still closes at $1,980 and net spending jumps to $220. If you import both accounts, pair the outgoing and incoming rows as one transfer. If the destination creates both movements automatically, match the incoming row to the movement it already created. [How to record transfers between your own accounts](/blog/do-bank-transfers-count-as-expenses/)
- Check the $90 purchase against its split in Quicken. Put the full amount under groceries and the balance and $70 net spending still match, while the categories show $70 in groceries and zero for household items. [How to split a transaction across budget categories](/blog/how-to-split-a-transaction-across-budget-categories/)
- Count the purchase once. Import it as one transaction with two splits if the destination supports that structure. For an import that uses a separate row per category, use the $65 and $25 components and omit the $90 total row. Counting all three subtracts $180 and leaves checking at $1,890.

## When the CSV is ready to use

Save the cleaned CSV once every posted movement has a match, you’ve accounted for every extra row, the closing balance matches the statement to the cent, and the transfers, splits, and refunds land where you expect. Reopen the CSV and spot-check the columns, dates, amount signs, and cents. If any check fails, resolve the difference before you import or rely on the totals.

If you’re moving to another tracker, confirm how it will read your dates, amounts, account, currency, and categories. Compare potential duplicates against transactions already in the destination using the date, amount, and payee or description. Equal amounts alone are weak evidence. If the destination needs a starting balance, use the statement’s opening balance once, before the first imported activity. Import just this period, check the resulting balance and categories in the destination, then decide whether to add more history. Keep your original export and your Quicken backup. If you’re choosing a destination, see [Nentaf’s Quicken alternatives guide](/blog/quicken-alternative/).

In Nentaf, you can enter the checked transactions manually or have a connected agent draft the entries for you to review. Approve the draft before writing anything to the account, then check the account balance. [How to import bank statements into an expense tracker](/blog/how-to-import-bank-statements-into-an-expense-tracker/)

*AI drafted and edited this guide. The menu instructions come from the linked official documentation.*
