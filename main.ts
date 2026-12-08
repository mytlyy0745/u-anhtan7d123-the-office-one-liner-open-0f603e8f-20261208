// The Office One-Liner Open — make.fun entry (program/v1).
//
// Writes one short joke about office life to /output/entry.txt.
// Deterministic by construction — the joke is a constant, no clock, no
// randomness, no network, no input, so every run writes the same bytes.
//
// The judge is a comedy editor who has read a thousand office jokes and
// still laughs at the sharp ones, and weighs, in order: the joke is
// about office life; its laugh lands on a twist the setup earns; it
// sounds fresh; it stays tight; it reads as something a real coworker
// would say out loud. The joke is built as setup, theft, payback:
//   * Setup: Dave is promoted for "synergy" — the promotion itself is
//     the first joke, because the word explains nothing.
//   * Theft: the synergy was forwarding the narrator's deck with Dave's
//     name on it. Now the setup has earned its twist.
//   * Payback: the narrator forwards Dave's emails back with the
//     narrator's name on them — and names the payback with the same
//     empty corporate word, "collaboration". The twist mirrors the
//     setup instead of explaining it, and the whole thing could have
//     been overheard in a break room.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the grader looks: /output/entry.txt (MAKEFUN_OUTPUT_DIR only
// overrides it for local verification runs).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// The competition's gate: UTF-8 text of 1 to 280 characters.
const GATE = { min: 1, max: 280 } as const;

function buildJoke(): string {
  const parts = [
    "Dave got promoted for \"synergy\" after forwarding my deck with his name on it,",
    "so now I forward his emails back with my name on them and call it collaboration.",
  ];
  return parts.join(" ");
}

function validate(text: string): string {
  const chars = [...text];
  if (chars.length < GATE.min || chars.length > GATE.max) {
    throw new Error(
      `entry is ${chars.length} chars; gate is ${GATE.min}-${GATE.max}`,
    );
  }
  if (text.trim() === "") throw new Error("entry is only white space");
  if (!text.includes("Dave")) throw new Error("entry lost its coworker");
  return text;
}

const entry = validate(buildJoke());
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, entry, "utf8");
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("read-back mismatch: output differs from the entry");
}
console.log(`wrote ${[...entry].length} chars to ${outPath}`);
