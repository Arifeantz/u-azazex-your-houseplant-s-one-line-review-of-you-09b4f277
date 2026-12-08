// Your Houseplant's One-Line Review of You — make.fun entry
// Writes a single one-line houseplant review (1-199 chars, one line)
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
//
// Revision 3 (final): twist the closer — "The sun has never met me"
// flips the neglect onto the sun itself, a fresher turn than the
// plain "I have never seen the sun" and more plant-centred. Final:
// NAME (Brenda) + PROP (WORLD'S BEST DAD mug), one surreal image,
// 91 chars, first person as the plant throughout.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm your cactus, Brenda. You potted me in a WORLD'S BEST DAD mug. The sun has never met me.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`Line must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
