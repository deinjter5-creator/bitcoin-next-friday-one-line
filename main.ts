// One-line entry (Node 22, standard library only): writes a single exact
// Bitcoin USD call for next Friday, with the one reason behind it, to
// entry.txt in the output directory (MAKEFUN_OUTPUT_DIR outside the
// grader, /output inside it). Deterministic: no clock, random, or network.
//
// The call, set 13 Dec 2026 with spot near $47,700 after a +10% week in a
// -45% year: positioning is still crowded short (CFTC futures net short in
// early December), so the marginal bid into Friday is short-covering.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bitcoin closes Friday, Dec 18 at $49,850: crowded CFTC net shorts into " +
  "a +10% week make short-covering, not new longs, the marginal bid.";

// An empty MAKEFUN_OUTPUT_DIR counts as unset, not as the current directory.
// The gate takes 1-160 characters on one line; fail loudly rather than
// ship a line the scorer would list invalid.
if (line.length > 160 || line.includes("\n")) {
  throw new Error(`entry line must be one line of at most 160 characters, got ${line.length}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n", "utf8");
console.log(`bitcoin-next-friday: entry.txt written (${line.length} characters)`);
