---
title: "How to Import Quicken into GnuCash and Check Your Transfers"
description: "Move checking and savings from Quicken Classic for Windows to GnuCash with QIF files. Check opening balances and spot a duplicate transfer even when the total matches."
date: "2026-12-23"
image: "https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/06bd1294d3c05367f312e25bca59872609fcb6ff463842b0eaa83fdd6b894f63.webp"
keywords:
  - "import Quicken into GnuCash"
  - "GnuCash QIF import"
  - "GnuCash duplicate transfers"
  - "GnuCash opening balances"
---

You have an $800 bill due. Quicken says you have $870 in checking. After the import, GnuCash says you have $620. Add up checking and savings in both apps and the totals agree down to the cent. Counting one $250 transfer twice would do that.

To import Quicken into GnuCash, export a QIF file for each account in Quicken Classic for Windows. Load both files into the same GnuCash import session. **Compare the accounts separately**, then follow one withdrawal to see where the money went.

![One red scoring bead sits between two groups of wooden beads above a pool table](https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/06bd1294d3c05367f312e25bca59872609fcb6ff463842b0eaa83fdd6b894f63.webp)

## Pick a transfer you can find in both accounts

If you’re [comparing Quicken alternatives](/blog/quicken-alternative/), a week of transactions is enough to try this. Back up your Quicken data and keep the original `.QDF` file. [GnuCash can’t import it directly](https://wiki.gnucash.org/wiki/Quicken_Migration).

Choose a week you’ve already reconciled, with a transfer between checking and savings in the same currency. Make sure both sides fall inside the week. Write down the account names, the amount and the date in each register. For each account, note the balance just before the week began and the closing balance on the last day.

Say you started with $1,200 in checking and $600 in savings. You spent $80 on groceries from checking and moved $250 to savings. That’s all you did that week.

| $250 transfer | Checking | Savings | Combined |
| --- | ---: | ---: | ---: |
| Once, as in Quicken | $870 | $850 | $1,720 |
| Missing | $1,120 | $600 | $1,720 |
| Twice | $620 | $1,100 | $1,720 |

Only the groceries change the total. If checking is $250 short and savings has an extra $250, look for a second withdrawal in checking.

## Export one QIF file per account

1. In Quicken Classic for Windows, choose **File → File Export → QIF File**.
2. Name the file `Checking.qif`, select your checking account and enter the first and last dates of the week.
3. Under **Include in Export**, select **Transactions**. Click **OK** to save the file.
4. Repeat [Quicken’s QIF export steps](https://info.quicken.com/win/export-data-from-quicken) for savings. Use the same dates and save the file as `Savings.qif`.

## Load both files in GnuCash

Create a new GnuCash book for the test. Leave the opening balances blank so you can see what the import brings over.

1. Choose **File → Import → Import QIF** and load `Checking.qif`. If prompted, select the date format Quicken used and enter the account name exactly as it appears in Quicken.
2. When you see the list of loaded files, click **Load another file**. Choose `Savings.qif` and supply the savings account name if asked. Check that the [QIF import assistant](https://code.gnucash.org/website/docs/v5/C/gnucash-manual/import-qif.html) lists each file once.
3. Match each Quicken account to its bank account in GnuCash. Check the **New?** column. If GnuCash proposes creating a second savings account, select that row and choose the existing account.
4. Review the categories. GnuCash uses accounts for these too. Groceries belongs under Expenses. A transfer to savings belongs in the savings account you just matched.
5. Choose the currency both accounts use, USD in this example. If the assistant flags possible duplicates, compare them with your Quicken registers before you finish the import.

## Why does checking show −$330?

Without an opening balance, the register shows what changed that week. In checking, the $80 grocery purchase and the $250 withdrawal add up to **−$330**. Savings gained **$250**. You can check either figure in Quicken by subtracting the starting balance from the closing balance.

Look at the first entries in each GnuCash register. If savings already starts at $600 and checking starts at zero, only checking needs an [opening balance](https://code.gnucash.org/website/docs/v5/C/gnucash-guide/chapter_txns.html#txns-registers-twoaccount2). Enter a $1,200 deposit in checking dated the day before the week began. Choose `Equity:Opening Balances` in the **Transfer** field. If savings also lacks its opening entry, do the same there for $600.

If an opening entry is present but the amount looks wrong, check its date and amount against Quicken before changing it. Adding another deposit to make the closing balance match can hide a missing transaction.

## Is the $250 transfer there twice?

Open checking, select the $250 withdrawal and click [**Jump**](https://code.gnucash.org/website/docs/v5/C/gnucash-manual/acct-jump.html) on the toolbar. If GnuCash takes you to the $250 deposit in savings, you’re looking at **one transaction in two registers**. Keep both sides.

If you see **two $250 withdrawals in checking**, use Jump on each. If both go to savings and Quicken shows just one transfer, you’ve found a duplicate.

Check the dates in the two exports. For a simple transfer, [GnuCash 5.18 looks for](https://github.com/Gnucash/gnucash/blob/6301106e3ab787122df64b5b96a0207923d297b0/gnucash/import-export/qif-imp/qif-to-gnc.scm#L1060-L1096) the same date, matching account references and equal amounts with opposite signs. A Tuesday withdrawal and a Wednesday deposit can go unmatched. If those are the actual posting dates, keep a note of both and check that transfer manually after each import.

There’s another reason to try Jump even if both balances look right. Suppose the withdrawal takes you to an expense account and the deposit in savings takes you to an income account. Checking still ends at $870 and savings at $850. Your report now shows **$330 spent and $250 earned**. You spent $80 and earned nothing.

## Try the same week again

If you picked the wrong account in the assistant, correct that choice on the next import. If Quicken already shows an expense and a separate income entry, check both bank statements first. Once you’ve confirmed the money moved between your accounts, replace those two entries with one transfer in a copy of your Quicken data. Export both accounts again.

Use a fresh GnuCash book for each attempt. Once the week checks out, import the full history into another new book. The [opening balance belongs just before the earliest transactions](/blog/how-to-import-old-transactions-without-double-counting-starting-balance/), so leave the test week’s opening entries behind.

Go back to the last day of that week in both registers. In this example, Jump should take you to the only $250 deposit in savings, and checking should show $870. Enough for the $800 bill.

*AI drafted and edited this guide and generated the illustration. The example is fictional. The instructions are based on Quicken and GnuCash documentation and the GnuCash import code. We didn’t run the apps for this guide.*
