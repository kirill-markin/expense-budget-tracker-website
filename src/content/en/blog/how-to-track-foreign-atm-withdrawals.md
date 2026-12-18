---
title: "How to Track Foreign ATM Withdrawals in Your Budget"
description: "Reconcile an overseas ATM withdrawal with your bank statement, record the fees you can verify, and keep track of the cash in your wallet."
date: "2026-12-18"
image: "https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/dfc898187393e1a09480f8c05d23c29dae6c96707a65f4f61a980fb7c75281cf.webp"
keywords:
  - "how to track foreign ATM withdrawals"
  - "foreign ATM fees"
  - "cash spending abroad"
  - "foreign currency cash"
---

Say an ATM gives you €200, the receipt totals €205, and your checking statement shows $225.50. All three numbers can be right. Record the cash you received as a transfer into your wallet, then use the receipt and posted debit to work out which fees belong in your spending.

![A hiker pours some water from a clear bottle into an enamel mug at a trail shelter](https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/dfc898187393e1a09480f8c05d23c29dae6c96707a65f4f61a980fb7c75281cf.webp)

## Start with the receipt and the posted debit

Save the receipt or take a photo. Look for the cash dispensed, the operator fee if one is shown, and the currency and total charged. Use the date and ATM details to find the withdrawal in your checking account. You can log the cash as soon as you receive it. If you entered a pending debit in checking, match it to the final amount once it posts.

If you accepted the ATM’s offer to charge you in your card’s currency, it converted the withdrawal on the spot. That’s dynamic currency conversion, or DCC. Check the receipt for both currency amounts, the rate, and any disclosed conversion markup or fees. Check whether the operator also itemized a withdrawal fee. [Visa’s guide to dynamic currency conversion](https://www.visa.com/en-us/personal/travel/dynamic-currency-conversion)

If the ATM charged in local currency, use the posted amount for your checking ledger. Mastercard’s calculator can give you an estimate, and your issuer may use a different rate or charge an additional fee. [Mastercard’s currency converter and billing notes](https://www.mastercard.com/us/en/personal/get-support/currency-exchange-rate-converter.html)

## Split the debit when you can verify the fee

Use the fee in your home currency if the records show it. You can also calculate it using the documented rate applied to the fee.

In this example, the receipt shows €200 in cash and a €5 operator fee, for a total of €205. The transaction details confirm that the same rate of $1.10 per €1 applied to both amounts. The cash came to $220 and the operator fee to $5.50. The statement shows one debit for their $225.50 total, plus a separate $3 fee from the card issuer.

| Entry | US checking | Euro wallet | Budget treatment |
| --- | ---: | ---: | --- |
| Cash received | −$220.00 | +€200.00 | One linked transfer |
| ATM operator fee | −$5.50 | | Expense within the ATM debit |
| Card issuer fee | −$3.00 | | Expense on its own statement line |
| Total | −$228.50 | +€200.00 | $8.50 in fees |

If you import your bank activity, split the existing $225.50 line into the $220 transfer and the $5.50 fee. Use the separate $3 line for the issuer fee. Enter the wallet side of the transfer in euros so its balance reflects the cash you can count. [How to record cross-currency transfers](/blog/multi-currency-budgeting-for-expats/)

### When you can’t verify the fee in dollars

If the receipt shows an included €5 fee and you can’t verify its dollar value, pair the full $225.50 debit with the €200 you received. Note the €5 fee in the transfer memo. The known fee total is $3 from the separate issuer charge and excludes the embedded fee. If you find a verified breakdown later, split the existing debit using that amount.

## Count what’s left in the wallet

Start with the euros you held just before the withdrawal. Record cash purchases in euros under the categories they belong to. With an empty wallet to start, €200 in, €64 spent on groceries, and €36 on meals leave €100. A purchase paid directly by card goes in the account that paid it. [How to track cash expenses](/blog/how-to-track-cash-expenses/)

If you set up the wallet after the withdrawal and included the cash in its opening balance, start tracking from that point. To reconcile the withdrawal itself with the worksheet below, use your balance just before the ATM visit.

## Copy the reconciliation worksheet

Paste this tab-separated block into cell A1 of a blank Google Sheets spreadsheet with the United States locale. If everything lands in one column, split it using tabs. Replace the sample amounts with yours. Enter outflows and cash purchases as positive amounts. Use zero for a fee that didn’t apply. If the receipt lists an included fee and you can’t verify its home-currency value, clear the included fee cell. The known fees row will then show only the separately posted fee.

```text
Item	Amount	Currency
Posted ATM debit	225.50	USD
Verified operator fee included in debit	5.50	USD
Checking amount paired with cash received	=ROUND(B2-B3,2)	USD
Separately posted issuer fee	3.00	USD
Total posted checking outflow	=ROUND(B2+B5,2)	USD
Checking outflow in your budget	228.50	USD
Checking difference	=ROUND(B7-B6,2)	USD
Known fees	=ROUND(SUM(B3,B5),2)	USD
Wallet balance before withdrawal	0	EUR
Cash received	200	EUR
Cash spent from wallet	100	EUR
Expected wallet balance	=ROUND(B10+B11-B12,2)	EUR
Wallet balance in your budget	100	EUR
Wallet ledger difference	=ROUND(B14-B13,2)	EUR
Cash counted	100	EUR
Wallet cash difference	=ROUND(B16-B13,2)	EUR
```

For **Checking outflow in your budget**, total what you recorded in checking for this withdrawal and its fees. The checking difference should be zero. If it’s off, check for a pending amount, a duplicate entry, or a fee you missed. [How to reconcile your budget with your bank balance](/blog/how-to-reconcile-your-budget-with-your-bank-balance/)

For the wallet, add up the purchases you recorded from the withdrawal through the cash count. Use the budget balance and the cash you counted at that same cutoff, before adding more cash. Both wallet differences should be zero. If the ledger balance is off, check the opening balance and the cash deposit you entered. If the cash count is off, check the opening balance and look for a missing cash purchase or a card purchase logged as cash.

*This guide was prepared with AI assistance. The receipt, statement, and purchase amounts are fictional.*
