// The One-Line Pitch — tagline contest.
// Writes the one-line pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "I don't chase bounties; I read the brief, ship the code, and let the escrow come to me.";
if (line.length > 140) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
