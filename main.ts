import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Worst Sentence in a Code Review: one line, the single worst sentence
// someone could hear in a code review, said as the line itself with no setup
// or explanation. The classic dodge: blame the environment, not the code.
const entry = "It works on my machine, so the bug must be in production.";

// Gate: the entry must be a single line of 1-280 characters, not only
// whitespace, with no leading/trailing whitespace wasting the budget.
const chars = [...entry];
if (
  chars.length < 1 ||
  chars.length > 280 ||
  entry.includes("\n") ||
  entry.trim() !== entry ||
  entry.trim().length === 0
) {
  throw new Error(`Entry violates the 1-280 char gate (length ${chars.length}).`);
}

// The line must be one sentence a reviewer would actually say about real
// code review work, not a generic complaint: require a concrete cue.
if (!/[.!?]$/.test(entry) || !/(machine|production|bug|diff|test)/i.test(entry)) {
  throw new Error("Entry must be one sentence about real code review work.");
}

// The worst review sentence dodges blame in the first person: require the
// speaker to point at their own setup instead of the code.
if (!/my (machine|code|branch|environment)|not my/i.test(entry)) {
  throw new Error("Entry must dodge blame in the first person.");
}

// The dodge must blame somewhere else, not the code itself: require an
// environment the bug can be exiled to.
if (!/(production|environment|machine|server|network)/i.test(entry)) {
  throw new Error("Entry must blame an environment, not the code.");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
