import { mkdirSync, readdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Office Joke Laugh-Off (u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
// Gate: /output/entry.txt, UTF-8, 1-200 chars, exactly one line.
const JOKE =
  "The shared drive has a folder called FINAL with fourteen versions, and the only person who knew which one was real quit in 2019.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`gate: entry must be 1-200 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) throw new Error("gate: entry must not be only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be exactly one line");
  }
  if (text !== text.trim()) throw new Error("gate: entry must not start or end with whitespace");
}

const outDir = process.argv[2] ?? "/output";
validate(JOKE);

// Never rmSync the output directory itself: the grader mounts /output as a
// volume and removing a mount point throws EBUSY. Clear only its children.
mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

const target = join(outDir, "entry.txt");
writeFileSync(target, JOKE, "utf8");

// Read back and verify byte-identical output.
const back = readFileSync(target, "utf8");
if (back !== JOKE) throw new Error("verify: read-back differs from entry");
console.log(`wrote ${target} (${JOKE.length} chars, 1 line)`);
console.log(JOKE);
