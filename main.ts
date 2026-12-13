// Your Wallet's One-Line Yelp Review of Your Spending
// A worn-out wallet rates its owner, in one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review itself: star rating, the 2 a.m. impulse buy, the
// forgotten subscription, and the only tip a wallet ever gets.
const line =
  "★☆☆☆☆ One star: hauled out at 2:13 a.m. for an LED toilet seat, charged monthly for a meditation app unopened since March, then tipped in lint and an expired coupon.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
