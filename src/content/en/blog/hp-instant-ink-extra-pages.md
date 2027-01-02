---
title: "HP Instant Ink Extra Pages — What Will a Class Set Cost?"
description: "Estimate what 20 double-sided worksheets will add to your HP Instant Ink bill and check whether printing a teacher’s copy will cost another $2."
date: "2027-01-02"
image: "https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/449fb17f78005fdda080c3ab69c6201c520fb617b1dd2904bc03921994f8d524.webp"
keywords:
  - "HP Instant Ink extra pages"
  - "HP Instant Ink rollover pages"
  - "double-sided printing"
  - "classroom printing costs"
---

You’ve typed 20 in the copies box, one worksheet for each student. Just before you hit Print, you remember you’ll need a copy to write the answers on. You change 20 to 21.

That one copy can cost as much as all 20 student copies put together. In the example below, printing 20 double-sided worksheets at home adds **$2** to your HP Instant Ink bill. Make it 21 and the extra charge goes up to **$4** before tax.

![A graph paper airplane rests on matching worksheets tucked into a yellow canvas tote](https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/449fb17f78005fdda080c3ab69c6201c520fb617b1dd2904bc03921994f8d524.webp)

## How HP counts double-sided worksheets

Say your worksheet has math problems on the front and a grid on the back. Under [HP’s US terms for monthly ink plans](https://instantink.hpconnected.com/us/en/terms), each printed side counts as a page. Printing on both sides cuts the paper you need in half, but those 20 sheets still count as **40 pages**.

Suppose you’re on [HP’s $5.99 monthly plan for 50 pages](https://www.hp.com/us-en/subscriptions/instant-ink/plans.html) and you started this billing cycle with 10 rollover pages. That gives you 60 pages. If your household prints 30 other pages over the whole cycle, you can fit 15 double-sided worksheets into the remaining 30 pages.

## What happens at 21 copies?

HP charges for extra pages in whole sets. [HP’s US FAQ](https://www.hp.com/us-en/subscriptions/instant-ink/faq.html) lists $2 for a set of 10 to 15 pages, depending on the plan. Let’s assume **10 pages per set** for this example. Check the set size and price on your own plan before you print.

| Copies at home | Worksheet pages | Total pages this cycle | Pages over 60 | Extra charge |
| --- | ---: | ---: | ---: | ---: |
| None | 0 | 30 | 0 | $0 |
| 15 | 30 | 60 | 0 | $0 |
| 20 | 40 | 70 | 10 | $2 |
| 21, including yours | 42 | 72 | 12 | $4 |

The first $2 covers you through page 70. At 72 pages, you need a second set even though you’ll use only two pages of it. The other eight roll over to the next billing cycle, subject to your plan’s rollover limit.

With **15 pages per set**, the same $2 covers you through page 75. You can print your copy for no extra charge.

With 10-page sets, keeping your copy on screen saves you $2. If your school copier allowance covers five double-sided worksheets, you can also print five at school and 15 at home. That brings the extra ink charge to $0.

## Try it with your own page count

Check the billing dates and page count for your home printer in your Instant Ink account. For **other pages**, count everything you’d print on that printer this cycle if you skipped this batch of worksheets. Include other schoolwork, too. If you’ve printed 22 pages so far and expect another eight before the cycle ends, enter 30. Use the rollover balance you had at the **start** of the cycle.

Paste this into cell `A1` of a blank spreadsheet. Replace the numbers in `B1` through `B7`. In `B4`, count only the copies you’ll print at home, including your own if you want one.

```tsv
Monthly plan pages	50
Rollover pages at start	10
Other pages for full cycle	30
Worksheet copies at home	21
Printed sides per copy	2
Pages per extra set	10
Price per set in dollars	2
Extra charge without worksheets	=ROUNDUP(MAX(0,B3-B1-B2)/B6,0)*B7
Extra charge with worksheets	=ROUNDUP(MAX(0,B3+B4*B5-B1-B2)/B6,0)*B7
Cost added by worksheets	=B9-B8
```

With the sample numbers, `B10` gives you $4. Change `B4` to 20 and it drops to $2. That’s the change to this cycle’s ink bill before tax. The monthly fee stays the same, and paper costs are separate.

Try adding just one page to your household estimate. Maybe you’ll need to print a return label next week. With 31 other pages, you’ll end up at 71 pages with 20 copies or 73 with 21. Either way you’ll pay $4 extra, even if the label is the last thing you print.

## How much goes in the classroom budget?

Leave `B4` at 20 and change `B3` to 61. Your household alone would go one page over the allowance, so you’d pay $2 extra anyway. Add 20 double-sided worksheets and you’re at 101 pages, or 41 over. That takes five sets at $2 each.

The spreadsheet rounds up to whole sets separately for each bill, then subtracts the two charges. Of the $10 in extra charges, **$8** goes in your [classroom supply budget](/blog/how-to-budget-for-classroom-supplies/). If you’ve already recorded the full HP bill as a household expense, move $8 of that expense to classroom printing. Adding a separate $8 purchase would count it twice.

*AI helped draft, edit and illustrate this guide. The household and classroom examples are fictional.*
