---
title: "How to Import Old Transactions Without Double-Counting Your Starting Balance"
description: "Add an older bank statement to an existing budget. Move the starting balance back, skip overlapping rows, and reconcile both statement cutoffs."
date: "2026-12-05"
image: "https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/34c08db58b09015af785d448e0bf5964ea24f12f12c2dc4177e1179dff68dbb3.webp"
keywords:
  - "import old transactions starting balance"
  - "add historical transactions to a budget app"
  - "opening balance after importing transactions"
---

Your checking account matches the bank through November. Then you find the October statement and want to see what you spent that month. If you set up the budget using the October closing balance, your starting balance already includes the net effect of October's pay and bills. Move that opening entry back to the balance you had before October, then add the missing transactions. Both statements give you a way to check the result.

![A gardener adds a stepping stone to the start of an existing path](https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/34c08db58b09015af785d448e0bf5964ea24f12f12c2dc4177e1179dff68dbb3.webp)

## Find the balance just before the history you want

Start with one checking account and one complete, closed statement. Write down the date and amount of the app's existing opening entry, along with a later statement balance the register already matches. Export the register or back it up so you can refer to the original rows and their reconciliation status.

For an October 1–31 statement, use the bank's posted balance at the end of September 30. You can find it as the October statement's opening balance or the preceding statement's closing balance. Follow the bank's dates if your statement cycle starts midmonth. Include all transactions posted from the first through the last day on the statement. A charge still pending at the cutoff belongs to the period when it posts. If there's a gap between the statement you're adding and the history already in the app, get the missing rows before moving the opening entry.

Check that the statement adds up before you change the app. Add deposits to the opening balance and subtract withdrawals. The result should equal the printed closing balance. [Bank statement import walkthrough](/blog/how-to-import-bank-statements-into-an-expense-tracker/)

## See what happens to $1,200 when you add October

Say your app began on November 1 with a $1,200 starting balance from the October 31 statement. Your November transactions came to a net outflow of $180, so both the app and the November statement showed $1,020 at month end.

Here's the checking register after you move the opening back and fill in October.

| Posted date or cutoff | Checking register after import | Amount | Balance |
| --- | --- | ---: | ---: |
| Sep 30 | Opening entry from the prior statement | +$900 | $900 |
| Oct 4 | Paycheck | +$1,200 | $2,100 |
| Oct 8 | Groceries | −$85 | $2,015 |
| Oct 10 | Rent | −$700 | $1,315 |
| Oct 23 | Utilities | −$115 | $1,200 |
| Oct 31 | October statement closes | | $1,200 |
| Nov 30 | Existing November transactions, net | −$180 | $1,020 |

October's four transactions add up to **+$300**. If you add them and keep the original $1,200 opening entry, November closes at $1,200 + $300 − $180 = **$1,320**. The $300 was already baked into that opening balance. Update the original entry to $900 on September 30 and keep that as the single opening entry. October's activity then brings checking to $1,200, and the November rows bring it to $1,020. Use the $1,200 on October 31 only as a statement checkpoint.

## Preview the opening edit and the rows together

Try a small sample in the import preview, a spreadsheet, or a test copy. Use an inflow, an outflow and a row near the statement cutoff to check the signs, posted dates and destination account. Then compare the complete file with the existing register, including a few days on either side of the cutoff. An older export can spill into November and include rows you've already reconciled.

Match by bank transaction ID when both records have one. Otherwise, compare the account, currency, signed amount, nearby dates and description. A manual entry may show the purchase date while the statement shows the posted date. Keep one copy of each confirmed match and review repeated amounts individually. Count every posted movement once across the existing and imported rows. Check what the importer will edit as well as what it will add. Actual Budget, for example, can update the date of a matched manual entry to the date in the import. [Actual Budget's duplicate matching guide](https://actualbudget.org/docs/transactions/importing/#avoiding-duplicate-transactions)

Confirm which entry set up the account, then preview its new date and amount along with the missing transactions. Edits to previously reconciled entries can affect their reconciliation status, so check which entries the plan touches. Quicken for Windows documents updating the original opening entry's date and amount when earlier transactions are added to an already reconciled account. [Quicken opening balance help](https://info.quicken.com/win/how-do-i-adjust-the-opening-balance-to-match-a-sta)

Save the opening edit and the missing rows together if your tool supports it. If you save in batches, reread the register after each batch. Compare what actually saved with your plan before you continue or retry.

## Compare two statement cutoffs after saving

1. **October 31 should be $1,200.** Compare the register balance through the cutoff with the older bank statement. If it differs, check the $900 opening first, then match the October rows to the statement. Look for an omitted row, a duplicate, a reversed sign or a date that puts a transaction on the wrong side of the cutoff.
2. **November 30 should still be $1,020.** Use the later statement that matched before the import. If October matches and November drifts, check what the register added after October 31. Look for the old opening entry, a November row repeated from the export or a boundary row that changed dates.

Check both posted balances even if the latest balance matches. A missing October row and an error in November can cancel out. Review the reconciliation status of any entries the import edited. [Budget reconciliation guide](/blog/how-to-reconcile-your-budget-with-your-bank-balance/)

Then open the October income and spending report. The example has **$1,200 in pay and $900 in spending** across groceries, rent and utilities. If your app treats the opening entry as income, a report that includes its date can count cash you already had as new income. Check the report dates and category filters. Moving the opening entry out of November can change November's income total even when the checking balance still matches the bank.

## Making the same change in Nentaf

Nentaf adds up signed ledger entries to calculate account balances. You can record a positive opening balance as an ordinary `income` entry with its own category, such as `Opening balance`. A report that includes its date can count it as income. The category gives you a way to spot it in the totals.

If you use an external agent, ask it to confirm the workspace, checking account and currency. Have it show the original opening entry, the proposed date and amount, which statement rows match existing entries and which ones it plans to add. Once you've reviewed the changes, approve the writes and have it read back the saved entries. Ask it to calculate the account balance through each statement cutoff in the account's currency and show October's totals by category. [Nentaf Agent Setup](/docs/agent-setup/)

## When the old statement can stay in your files

Backfill October if you need that month's spending by category or a longer balance history. If the account already matches the bank and you only need to plan future spending, the existing opening balance already carries that older activity into the cash you have today. You can keep the statement for reference and plan from the reconciled balance.

*The checking ledger is illustrative. The Nentaf section follows its documentation and source code. AI assisted with writing and generated the illustration.*
