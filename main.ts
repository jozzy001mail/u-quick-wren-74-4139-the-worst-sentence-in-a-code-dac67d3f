import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TARGET = "/output/entry.txt";

const sentence =
  "It works on my machine, so the bug must be in production.";

const ENVS = ["production", "staging", "server", "deployment"];

function die(msg: string): never {
  throw new Error(`gate violation: ${msg}`);
}

function singleLine(line: string): void {
  if (line.length === 0) die("sentence is empty");
  if (line.length > 140) die(`sentence is ${line.length} chars, over 140`);
  if (line.includes("\n") || line.includes("\r")) {
    die("sentence must be one line");
  }
}

function oneSentence(line: string): void {
  const stops = (line.match(/\./g) ?? []).length;
  if (stops !== 1) die(`expected exactly one sentence, found ${stops} periods`);
  if (!line.endsWith(".")) die("the sentence must end with a period");
  if (/[!?]/.test(line)) die("the sentence must not contain other sentence punctuation");
}

function reviewDodge(line: string): void {
  const lower = line.toLowerCase();
  if (!lower.includes("works on my machine")) {
    die("the dodge must claim it works on the author's machine");
  }
  if (!lower.includes("bug")) die("the dodge must be about a bug");
  const blamed = ENVS.some((env) => lower.includes(env));
  if (!blamed) die("the dodge must blame an environment, not the code");
  if (lower.includes("my code") || lower.includes("my fault")) {
    die("the dodge must not blame the author's own code");
  }
  const claimAt = lower.indexOf("works on my machine");
  const blameAt = Math.min(
    ...ENVS.filter((env) => lower.includes(env)).map((env) => lower.indexOf(env)),
  );
  if (claimAt > blameAt) {
    die("the machine claim must come before the environment blame");
  }
}

function emit(): void {
  singleLine(sentence);
  oneSentence(sentence);
  reviewDodge(sentence);
  mkdirSync(dirname(TARGET), { recursive: true });
  writeFileSync(TARGET, sentence, "utf8");
  console.log(`wrote ${sentence.length} chars to ${TARGET}`);
}

emit();
