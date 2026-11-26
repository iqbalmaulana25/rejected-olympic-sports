// Rejected Olympic Sports
// Writes one funny rejected Olympic sport to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Competitive Queueing: athletes train four years to stand in line, and gold goes to whoever complains least. Britain sweeps every time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
