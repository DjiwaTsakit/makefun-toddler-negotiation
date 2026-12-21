// Toddler's One-Line Negotiation.
// Deterministic: no network, no clock, no randomness.
// Writes one line (<=120 chars) to /output/entry.txt.
//
// Candidates considered, and why they lost:
// - "Broccoli is trees, Mama. I not a giraffe..." — broccoli-as-trees is
//   the stock vegetable joke; the giraffe only decorates it.
// - "One more story, the short one — but read it turtle-slow..." — the
//   paradox is neat, but it is an adult's logic puzzle in a small voice.
// - "Deal: I eat three peas, you eat three peas..." — fairness maths a
//   parent invented, not a toddler's actual loophole.
// - "I not sleepy, my eyes just blink slow..." — cute denial, but the
//   blink mechanism needs a second read to land.
//
// The winner uses the toddler's real negotiating move: outsource the
// fear to Bear, demand the story for him, and claim the brave role for
// yourself. The parent hears the excuse and the confession in one
// breath, and "brave for both of us" is the child's own phrasing, not
// baby talk pasted on.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm not scared of the dark, Bear is — one more story for him, and I'll be brave for both of us.";

if (line.length > 120 || line.includes("\n")) {
  throw new Error(`entry must be one line of at most 120 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
