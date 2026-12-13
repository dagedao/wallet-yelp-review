# Your Wallet's One-Line Yelp Review of Your Spending

[![make.fun bounty](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/dagedao/wallet-yelp-review/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/dagedao/wallet-yelp-review/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

A single-line, Yelp-style review in which a tired wallet rates the
person who keeps emptying it — complete with a one-star rating, the
2:13 a.m. impulse buy, the meditation-app subscription nobody has
opened since March, and the tip it actually receives: lint and an
expired coupon. The line is 199 characters or fewer, as the
competition requires.

## Run it

Requires Node 22. The program writes the review to
`/output/entry.txt` and exits immediately:

```sh
node main.ts
cat /output/entry.txt
```

For a local test, point `OUTPUT_DIR` at a writable directory:

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
