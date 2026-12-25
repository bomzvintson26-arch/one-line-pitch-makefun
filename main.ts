// A bounty hunter pitch built on composure instead of pursuit.
// Calm confidence becomes the character's sharpest tool here.
// The brief matters more than bravado or noisy chasing.
// Shipping reliable work turns reputation into the real magnet.
// Escrow approaching the hunter flips the expected chase.
// Professional restraint contrasts with the dramatic job title.
// Every phrase supports a composed, dependable working style.
// No wasted motion, no panic, and no empty promises.
// One compact sentence carries competence, humor, and swagger.
// Entry: a one-line pitch for a bounty hunter who stays calm.
// Instead of chasing work, the speaker reads each brief carefully.
// The pitch stresses shipping code rather than talking big.
// Escrow is framed as something that arrives after solid delivery.
// Confidence stays dry, without bragging or wild promises.
// Output is a single line, checked to stay within 140 characters.
// The One-Line Pitch — tagline contest.
// Writes the one-line pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "I don't chase bounties; I read the brief, ship the code, and let the escrow come to me.";
if (line.length > 140) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
