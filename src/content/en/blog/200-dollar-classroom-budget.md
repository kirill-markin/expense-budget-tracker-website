---
title: "How to Spend a $200 Classroom Budget"
description: "Copy a classroom supply budget for 24 students. See how to cover a 25th student, leave $40.75 for restocks and spend $0 of your own money."
date: "2026-12-29"
image: "https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/6d6c4f3b2170236bfec3f0034daaadd75125ef6a976fd54fe7e5b1ff236727fa.webp"
keywords:
  - "$200 classroom budget"
  - "classroom supply budget"
  - "teacher supply list"
  - "classroom budget example"
---

Your school’s order for 24 students comes to $150, delivery included. Before you submit it, a 25th student joins your class. You update the quantities in the cart and the total jumps to $215.

You’re one mini whiteboard short, so you’ve added a pack of ten. The same thing happens with the markers, folders, notebooks and pencils. One more student costs $65 if you buy everything in full packs.

If the school’s vendor sells individual items, you can get that same student set up for $9.25. In this example, that brings the order to **$159.25** and leaves **$40.75** of your $200 classroom budget for later in the year, with nothing coming out of your paycheck.

![A yellow chair at the end of a classroom table with a mini whiteboard and marker ready for one more student](https://kisawtnsjrjeautf.public.blob.vercel-storage.com/marketing/6d6c4f3b2170236bfec3f0034daaadd75125ef6a976fd54fe7e5b1ff236727fa.webp)

## What goes in the $150 order?

In [AdoptAClassroom.org’s 2025 survey](https://www.adoptaclassroom.org/2025/06/09/2025-teacher-survey-spending-stats-classroom-needs/), the median amount teachers said their schools gave them for supplies was $200. Say that’s your allowance for the whole year.

Before you fill a cart, ask the office what you can get from the supply closet, which vendors the school can pay directly and when you have to place your last order. If you can order again later, you can wait to see what runs out first.

Start with a lesson you teach often. Say you want everyone to work out a math problem and hold up their answer at the same time. You’ll need a mini whiteboard and a dry erase marker for each student. Try writing on the boards in the closet. Four still wipe clean, so you only need to buy 20.

Add a folder, a notebook and four pencils per student. You’re starting from scratch on those and the markers. These are sample prices for full packs, with $8 delivery per order and no other charges.

| Supply | Price per pack | 24 students | 25 students |
| --- | --- | ---: | ---: |
| Mini whiteboards | $30 for 10 | 2 packs · $60 | 3 packs · $90 |
| Dry erase markers | $6 for 6 | 4 packs · $24 | 5 packs · $30 |
| Folders | $6 for 12 | 2 packs · $12 | 3 packs · $18 |
| Notebooks | $15 for 12 | 2 packs · $30 | 3 packs · $45 |
| Pencils | $8 for 48 | 2 packs · $16 | 3 packs · $24 |
| Supplies | | $142 | $207 |
| Delivery | | $8 | $8 |
| **Total** | | **$150** | **$215** |

With 24 students, even the pencils work out to the last one. Two boxes give you 96 pencils. Buy a third box for the four you’re missing and you’ll have 44 spares.

## What if you can buy one whiteboard?

You might well use those 44 pencils this year. What would you do with nine spare whiteboards?

If the school’s approved vendor also sells individual items, go back to the $150 cart and add just what’s missing. You’re still placing one order, so you pay for delivery once.

| Extra supplies | Sample price |
| --- | ---: |
| 1 mini whiteboard | $4.00 |
| 1 dry erase marker | $1.50 |
| 1 folder | $0.75 |
| 1 notebook | $2.00 |
| 4 pencils | $1.00 |
| **Total to add** | **$9.25** |

The board costs $3 in a pack and $4 on its own. Paying the extra dollar per board saves you $26 on this order. Do the same for the rest of the list and the total drops from $215 to $159.25.

If the vendor only sells full packs, ask the office for **one more whiteboard**. Find one and you can take the $30 pack out of the $215 cart. That brings the order to $185 and leaves $15. If there’s no spare, the whole class could hold up answers on notebook paper instead. You can also ask the school to approve the extra $15 before you order.

## Price your own classroom supply list

Copy the tab-separated block into cell `A1` of a blank spreadsheet. It starts with 24 students in `B1`, a $200 allowance in `D1` and $8 for delivery in `F1`. The formulas price all five supplies in full packs.

```tsv
Students	24	Budget	200	Delivery	8
Item	Per student	On hand	Pack size	Pack price	Packs to buy	Cost
Boards	1	4	10	30	=ROUNDUP(MAX(0,$B$1*B3-C3)/D3,0)	=F3*E3
Markers	1	0	6	6	=ROUNDUP(MAX(0,$B$1*B4-C4)/D4,0)	=F4*E4
Folders	1	0	12	6	=ROUNDUP(MAX(0,$B$1*B5-C5)/D5,0)	=F5*E5
Notebooks	1	0	12	15	=ROUNDUP(MAX(0,$B$1*B6-C6)/D6,0)	=F6*E6
Pencils	4	0	48	8	=ROUNDUP(MAX(0,$B$1*B7-C7)/D7,0)	=F7*E7
Order total	=SUM(G3:G7)+F1
Budget left	=D1-B8
```

You should see $150 in `B8` and $50 left in `B9`. Change `B1` to 25 and the balance goes to −$15. Now change the boards on hand in `C3` from 4 to 5. That one board puts you $15 under budget.

For your own order, replace the numbers in row 1 and the supply details in columns A through E. Count individual items in the “On hand” column. Include any other order fees with delivery. Try adding one student and check which rows get more expensive. Those are the items to price individually.

## What can you restock with $40.75?

With the $159.25 order, you could set aside $8 for the next delivery. That leaves $32.75 for supplies. Two packs of markers and a box of pencils would cost $20, leaving $12.75.

If the school only allows one order and you know you’ll use those extras, add them now. The total comes to $179.25, with $20.75 still available before you submit the order.

Keep the school order separate from [any classroom spending in your household budget](/blog/how-to-budget-for-classroom-supplies/). If you’ve already paid for an approved purchase, [track the reimbursement](/blog/how-to-track-classroom-supply-reimbursements/) until the money reaches your account.

*AI helped draft, edit, and illustrate this guide. The class sizes, orders and prices are fictional.*
