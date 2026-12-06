// Bitcoin Closing Price on 7 December — make.fun entry (program/v1, Node 22+).
// Writes exactly one text to /output/entry.txt: one exact Bitcoin price in USD
// for the Binance BTC/USDT daily close on 7 December 2026, plus one sentence of
// concrete reasoning naming the level behind that number. Deterministic: the same
// text on every run, no network, no randomness, no environment input.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes at $43,107, the 23.6% retracement of the $50,585-to-$40,797 flush, as dip buyers take profit at the first retracement and sellers defend the $43,000 shelf.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
