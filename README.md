# The Verdict Ledger — Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ayangg88/black-friday-deal-finder-01-v3a/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

An editorial, verdict-first Black Friday deal finder. **34 deals, checked on 28 Nov 2026 (06:35 UTC)** across 10 categories and 7 stores — each one a story card led by a big honest verdict stamp:

- **REAL DEAL** — verified new low or near-low with a genuine cut (20 deals)
- **GOOD PRICE** — a solid cut, not a record (12 deals)
- **WAIT** — the headline price has a catch, e.g. activation-required pricing (1 deal)
- **FAKE SALE** — the “was” price is an inflated list price the item never sold at (1 deal)

The lead story is the **Deal of the Weekend**: Apple AirPods Pro 3 at $149 (was $249, −40%), the lowest price the trackers have ever seen. Every deal shows its evidence sentence up front, a price-history bar drawn from the cited usual price, store, store link, sale price, usual price, check time and source.

## How we checked

On the morning of 28 Nov 2026 we read the live roundups — 9to5Toys, MacRumors, Hunt4Freebies, TradingView/Benzinga, Redmond Pie and Densky — and kept only deals whose sale price and usual price were both shown by a source at check time. Prices change fast on Black Friday weekend; confirm at the store before you buy.

## What works

- Search across products, stores and brands
- Filters by category, store, minimum discount and verdict (chips + hash routes `#/real`, `#/fake`)
- Sorts: verdict first, biggest % off, biggest saving, price low→high, price high→low
- Deal detail pages on hash routes (`#/deal/<slug>`)
- Phone layout under 640px; static files only, no network loads, no tracking

## Run it

```sh
node serve.ts          # serves app/ at http://localhost:8080
```

Build the hand-in bundle:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Referral

Referral code: `ye9vf8mj`
