import * as fs from "node:fs";
import * as path from "node:path";

// v2 (final): v1 was a flat restatement — "it only runs here" dressed up as a
// joke, with no turn. v2 answers the actual question (why does the README say
// only that?) as setup -> escalation -> kicker: a plausible honest guide
// ("install Node"), an absurd hidden dependency ("the exact 2 a.m. vibes I
// had when this compiled"), and the deadpan kicker that "works on my machine"
// was the professional choice. See docs/candidates.md for the comparison.
const LINE: string =
  'I wrote "works on my machine" because the honest setup guide would read "install Node, then install the exact 2 a.m. vibes I had when this compiled" — and that felt less professional.';

function assertGate(line: string): void {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("Gate failed: line must be non-blank.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Gate failed: line must be a single line.");
  }
  const chars: number = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`Gate failed: line must be 1-280 characters, got ${chars}.`);
  }
  const bytes: number = Buffer.byteLength(line, "utf8");
  if (bytes < 1) {
    throw new Error("Gate failed: line must encode to at least 1 UTF-8 byte.");
  }
}

function main(): void {
  assertGate(LINE);
  const outDir: string =
    process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath: string = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, LINE + "\n", "utf8");
  const written: string = fs.readFileSync(outPath, "utf8").replace(/\n$/, "");
  assertGate(written);
  console.log(`Wrote ${[...written].length} chars to ${outPath}`);
  console.log(written);
}

main();
