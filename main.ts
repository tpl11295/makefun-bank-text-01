// 2 A.M. Bank Text: One Liner — the bank account as accomplice, not scold:
// it approved the heated blanket AND the blanket for the blanket, and owns it.
// Escalation is the joke: two concrete amounts, one voice, "we're in this together".
// Gate check: 125 characters, under the 180 cap; a 2 A.M. text after an impulse buy.
import * as fs from "node:fs";

const LINE =
  "Just so you know, I approved the $60 heated blanket. I also approved the $40 blanket for the blanket. We're in this together.";
if (LINE.length < 1 || LINE.length > 179) throw new Error("entry must be 1-179 chars");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
