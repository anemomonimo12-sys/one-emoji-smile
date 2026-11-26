// One Emoji, One Smile — entry for make.fun competition
// u-0xkianno-one-emoji-one-smile-5470751f
//
// The chosen emoji is 🫶 (U+1FAF6, HEART HANDS): two hands forming a heart.
// Why this one, against the judge's criteria:
//  - Warm at first glance: it is a gesture of sending warmth, readable with
//    no context at all.
//  - Universal: hands forming a heart is understood across ages and
//    backgrounds, with no irony or in-joke.
//  - Chosen, not default: it is not the first smiley that comes to mind
//    (no 🙂 or 😊), yet it stays instantly readable.
//  - Right for a stranger: friendly and kind, with no intimacy, sarcasm
//    or flirtation (no 🥰 or 😘).
//  - Beaten alternatives, weighed and rejected: 🌻 is warm but passive —
//    a flower, not a gesture aimed at the stranger; 💛 is warm but generic
//    and close to a default heart.
// The file written contains exactly this one emoji: no newline, no words.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1FAF6}"; // 🫶 HEART HANDS
const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, EMOJI, "utf8");

// Self-check: what we wrote must be exactly one emoji, nothing else.
// Fail loudly rather than submit a bad file.
const written = readFileSync(OUT, "utf8");
if (written !== EMOJI || [...written].length !== 1 || written.trim() === "") {
  throw new Error(`entry.txt invalid: ${JSON.stringify(written)}`);
}
