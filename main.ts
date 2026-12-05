// One Line, No Mercy: Roast Your Wi-Fi — one original one-line roast of
// my own Wi-Fi network, written to entry.txt.
//
// The entry is a single line of plain text (at most 180 characters, no
// control characters). Every rule is checked by its own validator; if the
// line ever broke a rule, the program fails instead of writing a bad entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

const LINE =
  "My router has three antennas and the range of a whisper: it only works if I hold my laptop over my head like I'm trying to catch a signal from God.";

type Check = (text: string) => string | null;

function checkLength(text: string): string | null {
  if (text.length < 1 || text.length > MAX_CHARS) {
    return "entry must be between 1 and 180 characters";
  }
  return null;
}

function checkNotBlank(text: string): string | null {
  if (text.trim().length === 0) {
    return "entry must not be only whitespace";
  }
  return null;
}

function checkSingleLine(text: string): string | null {
  if (text.includes("\n") || text.includes("\r")) {
    return "entry must be a single line";
  }
  return null;
}

function checkNoControlChars(text: string): string | null {
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (code !== undefined && (code < 0x20 || code === 0x7f)) {
      return "entry must not contain control characters";
    }
  }
  return null;
}

const CHECKS: Check[] = [
  checkLength,
  checkNotBlank,
  checkSingleLine,
  checkNoControlChars,
];

function collectProblems(text: string): string[] {
  const problems: string[] = [];
  for (const check of CHECKS) {
    const problem = check(text);
    if (problem !== null) {
      problems.push(problem);
    }
  }
  return problems;
}

function assertValidEntry(text: string): void {
  const problems = collectProblems(text);
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

function writeEntry(outDir: string, text: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
}

function main(): void {
  assertValidEntry(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  writeEntry(outDir, LINE);
}

main();
