// The Funniest One-Line Text From Your Alarm Clock After the Fifth Snooze
// One line, at most 139 characters, written to /output/entry.txt.
//
// The clock as witness with receipts: it watched five rounds of duvet
// negotiation, took matters into its own hands with Derek, and closes on
// the physical evidence. Selected from 168 generated candidates; GLM duel
// 2-0 (margins 2+2) against the strongest control candidate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I watched you negotiate with the duvet five times, so I texted Derek at 7:42: the Q3 deck is done. It's not. You have one shoe on.";

const MAX_CHARS = 139;

function main(): void {
  if (ENTRY.length === 0 || ENTRY.length > MAX_CHARS) {
    throw new Error(`entry length ${ENTRY.length} outside 1..${MAX_CHARS}`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  // Deterministic: same bytes on every run, one trailing newline.
  writeFileSync(outPath, ENTRY + "\n", { encoding: "utf8" });
}

main();
