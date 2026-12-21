---
title: "How Much Have I Spent on DoorDash This Year?"
description: "Use a simple worksheet to total this year’s DoorDash charges across your cards, check them against your order history, and see what you paid for DashPass."
date: "2026-12-21"
image: "https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/038200a092fe7d053cb4dc0fd2d4b9b2a8fa4c1c729404b1876060d2ee4cc546.webp"
keywords:
  - "how much have I spent on DoorDash"
  - "DoorDash order history"
  - "DoorDash total spending"
  - "DashPass charges"
---

Say you order the same $32 dinner twice. The first time, the dumplings are missing. DoorDash gives you an $8 credit, so your card gets charged $24 for the second dinner. It’s tempting to knock $8 off the first dinner, too. After all, that’s the one that came without the dumplings.

To see how much you’ve spent on DoorDash with your cards this year, **add up the charges that posted from January 1 through today and subtract any refunds that posted separately in that period.** The $8 credit already brought the second charge down to $24. Count the two charges as they appear on your cards and keep DashPass on a separate line.

![Two takeout boxes of noodles, one with an empty side compartment and the other with three dumplings](https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/038200a092fe7d053cb4dc0fd2d4b9b2a8fa4c1c729404b1876060d2ee4cc546.webp)

## Find the charges on each card

Search each debit and credit card’s transaction history for “DoorDash” and “DashPass.” Remember any card you replaced during the year. If you’ve already pulled your statements together for a [spending audit](/blog/how-to-do-a-spending-audit/), you can search that list as long as it includes refunds.

Use the date each transaction posted. A December 31 dinner that posts on January 2 goes into the new year. So does a January refund for a December charge. Leave pending transactions off the sheet and check back when they settle.

Copy each posted transaction once. Use the full amount, including any tax, fees and tip already in the charge. Skip the payment from your checking account to cover the credit card bill.

## A worksheet for two dinners and a month of DashPass

Suppose you used Card A for the first dinner and a month of DashPass. You switched to Card B for the second dinner. A few days after the $24 charge posted, a separate $6 refund for that order showed up on Card B.

Start a blank spreadsheet with these headers in A1 through E1. Replace the sample rows with your transactions. In column E, enter charges as positive numbers and refunds as negative numbers, even if your bank shows the signs the other way around.

| Posted | Card | Category | Note | Amount (USD) |
|---|---|---|---|---:|
| Dec 2, 2026 | A | Membership | DashPass | 9.99 |
| Dec 5, 2026 | A | Meals | First dinner | 32.00 |
| Dec 12, 2026 | B | Meals | Second dinner after $8 credit | 24.00 |
| Dec 16, 2026 | B | Meals | Refund for second dinner | -6.00 |

Put the formulas in column G. They scan all of columns C and E, so keep C for categories and E for transaction amounts only. Even a single monthly subtotal in E would count that month twice.

| Cell | What you spent | Formula | Example |
|---|---|---|---:|
| G2 | Restaurant meals | `=SUMIF(C:C,"Meals",E:E)` | $50.00 |
| G3 | DashPass | `=SUMIF(C:C,"Membership",E:E)` | $9.99 |
| G4 | Total on both cards, including DashPass | `=SUM(E:E)` | $59.99 |

The two dinners cost $32 + $24 − $6 = **$50**. If you got $42, you subtracted the $8 credit twice. You can check the total one card at a time. Card A shows $41.99 including DashPass. Card B comes to $18 after the refund. Together they come to **$59.99**.

There’s another way that same $18 can show up. If DoorDash issues the $6 refund while the $24 charge is pending, your bank may post a single $18 charge. In that case, replace both Card B rows with one $18 meal. [DoorDash’s guide to credits and refunds](https://help.doordash.com/en-us/consumers/article/how-can-i-check-the-status-of-my-credit-or-refund) explains how this works and how DoorDash automatically applies account credits to your next order.

## Check your DoorDash order history for gaps

To [find a DoorDash receipt](https://help.doordash.com/en-us/consumers/article/how-do-i-receive-a-receipt-for-my-order), open **Orders** and select the order. In the app, tap **Receipt** under **Order Details**. On the website, click **View Receipt**.

Say both dinners appear in your order history, but only the first made it into the sheet. Clear the merchant filter on Card B and look around the order date for the $24 charge or the adjusted $18. Once you match the charge, search the rest of the year for the exact wording your bank used.

Check off each payment as you match it. Adding the receipt amount as well would count that dinner twice. If a charge has no matching order, open **Manage DashPass** and check **Billing History** for a [membership payment](https://help.doordash.com/en-us/consumers/article/what-is-dashpass). If you still can’t identify it, note the date, card and amount separately and leave it out of your confirmed total until you can verify it.

For your [eating-out budget](/blog/how-to-budget-for-eating-out/), use “Meals” for restaurant orders, “Groceries” for grocery deliveries and “Membership” for DashPass. Give each refund the same category as the original charge. G2 will show just the meals. G4 includes groceries and DashPass, too.

Label the result with the dates and cards you checked. For example, “DoorDash, January 1 through December 21, 2026, Cards A and B, $59.99 including DashPass.” Any portion you paid with a gift card or someone else’s card won’t show up here. If you’re missing a statement, note the gap beside the total.

*AI drafted and edited this guide. The orders, credit, refund and membership charge are fictional.*
