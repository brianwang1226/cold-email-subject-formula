// The Cold-Email Subject Line Formula — entry for make.fun
// Writes one reusable fill-in formula plus one filled example to entry.txt.
// Gate: 1-280 characters, under 40 words total.
// Shell: name + one observed leak + a counted cost + a tiny promised fix.
// Specificity does the opening; the same slots refill for any recipient or offer.
// The counted cost (41 orders) is the hook a busy stranger cannot skim past.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "[Name], [observed leak] cost you [number] [unit] last [period] — want the 2-line fix? Example: Maya, your checkout retries cost you 41 orders last week — want the 2-line fix?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
