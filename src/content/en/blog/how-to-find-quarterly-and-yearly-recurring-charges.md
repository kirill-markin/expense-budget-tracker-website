---
title: "How to Find Quarterly and Yearly Recurring Charges"
description: "Search bank statements by calendar month to catch price changes, find annual subscriptions that appear only once, and rule out seasonal purchases."
date: "2026-12-20"
image: "https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/bc0a4e24f07af0329b368aa0d77656e7110e2a2ddea98786f727f30f3eff4e0f.webp"
keywords:
  - "find quarterly and yearly recurring charges"
  - "annual subscriptions on bank statements"
  - "recurring payments in Excel"
---

Suppose you paid $24 for photo storage on October 16. You search that card for another $24 payment in the previous 90 days and find nothing. The previous payment was $18 on July 14, 94 days earlier, on your other card.

To find quarterly and yearly recurring charges, **search across accounts by merchant, then look back three or twelve calendar months**. Check a few days on either side of that date. Keep an eye on purchases that show up just once. Even with a full year of statements, that might be all you see of an annual subscription.

![A hand lines up four photos of a tree in different seasons beside an open album](https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/bc0a4e24f07af0329b368aa0d77656e7110e2a2ddea98786f727f30f3eff4e0f.webp)

## Put both cards on the same timeline

If you started with a 90-day [spending audit](/blog/how-to-do-a-spending-audit/), expand it to a full year. Gather statements for every bank account and card your household used during that time, including cards you’ve since replaced. Note any missing months for each account.

Put the purchases in one sheet. Sort by statement description, then by date, newest first. If the description includes a different order number each time, search for the part of the name that stays the same. Leave the amount filter off.

Here are six fictional purchases from a household’s statements covering December 1, 2025 through November 30, 2026. All six are in US dollars. If you have more than one currency, keep the currency alongside each amount.

| Posted | Statement description | Card | Amount (USD) |
|---|---|---|---:|
| Oct 16, 2026 | PHOTO STORAGE | B | $24 |
| Jul 14, 2026 | PHOTO STORAGE | A | $18 |
| Apr 15, 2026 | PHOTO STORAGE | A | $18 |
| Jan 15, 2026 | PHOTO STORAGE | A | $18 |
| Nov 8, 2026 | PRINT SHOP | B | $39 |
| Feb 11, 2026 | TRAIL MAPS | A | $39 |

## Was the $18 charge for the same plan?

Count back three months from October 16 and you land on July 16. Scan July 13 through 19 on both cards for `PHOTO STORAGE`. There’s the $18 payment on July 14. Three days on either side is a starting point. If you still expect a payment, widen the search to the whole month.

Keep going back and you’ll see four payments around the 15th of January, April, July and October. Check August and September, too. A monthly subscription would also give you a match in July.

Open the July and October receipts. In this example, both name the same family storage plan and each covers three months. The billing page shows automatic renewal on January 15, 2027 for $24. That’s the date to record, even though the last payment posted on the 16th.

## Let Excel work out which dates to check

If you’re checking a long list of recurring payments in Excel, use the four columns above in A through D, with headers in row 1. Make sure Excel recognizes the posted dates in column A as dates. Add two columns to the right.

| Formula cell | Heading in row 1 | Formula for the first purchase | Result for Oct 16, 2026 |
|---|---|---|---|
| E2 | Three months earlier | `=EDATE(A2,-3)` | Jul 16, 2026 |
| F2 | One year earlier | `=EDATE(A2,-12)` | Oct 16, 2025 |

Format columns E and F as dates and copy both formulas down. [Microsoft’s EDATE guide](https://support.microsoft.com/en-us/excel/functions/edate-function) explains how negative numbers move the date back by whole months.

Look at the row for Trail Maps. Column F gives you February 11, 2025. You can search the sheet all day and never find that payment. Your download goes back only to December 2025.

## Two $39 charges, one annual subscription

Trail Maps and Print Shop each appear once. Pull the February and November 2025 statements and search for each name across both cards. In this example, you find a $39 map charge on February 10, 2025 and a $39 print shop charge on November 8, 2025.

The print shop looks like the better match. Even the day is identical. Open the order history, though, and you’ll see what the family does every November. Someone picks the photos, puts together a photo book and orders it as a gift.

The map receipt says the purchase covers one year. To see whether you’ll pay again, open the billing page in the account that bought the plan. In this example, it shows automatic renewal on February 10, 2027. Add the map plan to your [subscription tracker](/blog/how-to-track-subscriptions/) alongside the storage plan. Leave the photo books off.

Check the billing page even if you find nothing a year earlier. If you first signed up for Trail Maps in February 2026, the only charge you’d have in those statements is the one on February 11.

## If you only have a few months of statements

Start with the receipts for the charges you can see. Search your email for the amount around the posting date. If a statement shows only an app store name, check the purchase history in the account that paid for it. Several unrelated purchases can share that same name on your card.

Other charges might fall entirely outside those months. Search a full year of email for “quarterly,” “annual,” “renewal” and “membership.” Ask anyone else who uses the cards to check their inbox, too.

If all you can find is a receipt for a year of access, leave the next charge open. A note like “Trail Maps, $39 posted February 11, check auto-renewal in Sam’s account” gives you a specific question to settle before putting another $39 on the calendar.

*AI drafted and edited this guide and generated the illustration. The household purchases are fictional.*
