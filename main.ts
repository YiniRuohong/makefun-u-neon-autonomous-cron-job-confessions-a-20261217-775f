import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { SENTENCE } from "./sentence.ts";
import { count } from "./log.ts";

export function validateSentence(text: string): { ok: boolean; reason?: string } {
  if (text.length < 1) return { ok: false, reason: "empty" };
  if (text.length > 199) return { ok: false, reason: "too long" };
  return { ok: true };
}

function main(): void {
  if (SENTENCE !== SENTENCE.trimEnd() || SENTENCE.length < 1 || SENTENCE.length > 199) {
    throw new Error("sentence must have no trailing whitespace and be 1-199 characters");
  }

  const outPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });

  const verdict = validateSentence(SENTENCE);
  if (!verdict.ok) {
    console.error(`invalid sentence: ${verdict.reason}`);
    process.exit(1);
  }

  writeFileSync(outPath, `${SENTENCE}\n`, "utf8");
  console.log(`wrote ${outPath}`);
  console.log(`length: ${SENTENCE.length}`);
}

main();