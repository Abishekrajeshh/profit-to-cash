# Profit to Cash

See how a home care agency can make a profit and still run out of cash, and which change helps most.

![Screenshot of the app](docs/screenshot.png)

**Sample data for demonstration.** The agency and its numbers are made up, including the payment delays. No employer data is used anywhere.

## Problem

An agency pays its caregivers now and gets paid weeks later. A good profit number can hide the month when the bank account runs low.

## Why I built it

Profit and cash often sit in different files. I wanted them on one page, so the gap between them is easy to see and explain.

## Live demo

[Open the app](https://abishekrajeshh.github.io/profit-to-cash/)

## What it does

- Shows cash at the end of each month, and the first month it runs out.
- Walks from starting cash to ending cash: profit, unpaid bills, equipment and loan payments.
- Lets you change growth, payment days, payers and costs.
- Compares fixes one at a time, such as getting paid 5 days sooner or growing half as fast.
- Downloads the plan month by month.

## How to run

Download the folder and open `index.html` in a browser. There is nothing to install. The page loads its font from Google Fonts. What you type stays in the browser tab and is gone when you close it.

## How the calculations work

- **Profit** = care billed − amounts never paid − caregiver pay − other care costs − overhead. It leaves out depreciation, interest and tax.
- **Change in cash** = profit − the rise in unpaid bills − equipment − loan payments
- **One day of waiting** = monthly billing that will be paid ÷ 30

It uses 30-day months and assumes costs are paid in the month they happen. If you have Node, `node --test tests/` checks the model, including against a separate day-by-day simulation.

## What the sample shows

- Faster growth raises profit and lowers cash, because every new month of care is paid for before it's collected.
- Getting paid sooner doesn't change profit at all. It can still be the change that keeps the agency going.
