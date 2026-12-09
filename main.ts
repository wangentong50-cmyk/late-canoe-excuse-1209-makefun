// Late Again: The One-Line Excuse-Off — make.fun entry.
// Angle: believable first, absurd only in the last detail — a canoe
// in a held elevator is specific enough to sound true and odd enough
// to get the laugh. Writes one line (1-140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Sorry I'm late — my elevator stopped at every floor, then the doorman asked me to hold it for a man carrying a canoe.`;

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-140`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);
// Structure: apology, mundane delay, then the canoe as the twist.
if (!LINE.startsWith("Sorry I'm late") || !LINE.endsWith("canoe.")) {
  throw new Error("excuse lost its apology or its canoe twist");
}
console.log("Structure check passed: apology first, canoe last.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
