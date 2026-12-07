import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ROAST =
  "The AI agent revolution turned out to be middle management with faster typing: agents emailing agents to schedule meetings no human will ever attend.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry is empty");
  if (text.length > 160) {
    throw new Error(`entry is ${text.length} characters, over the 160 limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

validate(ROAST);

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ROAST + "\n");
