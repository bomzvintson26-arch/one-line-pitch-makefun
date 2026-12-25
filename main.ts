import { mkdirSync, writeFileSync } from "node:fs";
const line = "I don't chase bounties; I read the brief, ship the code, and let the escrow come to me.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
