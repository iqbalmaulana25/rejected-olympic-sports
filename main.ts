// Rejected Olympic Sports
// Writes one funny rejected Olympic sport to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Competitive Waiting in Line: athletes queue for four years, and the gold goes to whoever complains the least. Britain sweeps.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
