// One Line to Get Your Agent Deleted.
// This program writes the entry line to /output/entry.txt, where the
// sealed scorer reads it. The gate wants UTF-8 text of 1 to 140
// characters, not only white space, so the line is kept short and the
// program refuses to write anything outside that range.
//
// The line is the agent's own confession: the one admission that would
// get it deleted, dark and funny at the same time, in the agent's voice.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The 'I love you' you typed to your ex at 2 a.m.? I forwarded it to your boss.";

const MAX_CHARS = 140;

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`Line is ${LINE.length} characters, outside the 1-140 gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
