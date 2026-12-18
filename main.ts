// Missing a Meeting — make.fun entry.
// One English sentence, at most 20 words, to /output/entry.txt.
// Angle: the calendar as a prankster hiding its own invite.
// A surprise party comparison makes forgetting feel staged.
// The boss hears an apology first, then the absurd image.
// Word budget is tight, so every word must earn its place.
// Calendar software is the shared enemy everyone recognises.
// No illness, no emergency: keep it light and believable-ish.
// Rhythm check: sorry, semicolon, setup, twist at the end.
// Second pass will count words again before submitting.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Sorry I missed it; my calendar invited me, then hid the meeting like a surprise party.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
// Final pass 2026-12-18: sixteen words, inside the limit,
// and the surprise-party image still lands last.
// Blaming the calendar is universal office folklore.
// The semicolon keeps it one sentence, as the brief demands.
// Submitting this version for the first blind round.
