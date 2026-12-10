// One Line: The Moon's Review of Earth — entry writer (Node 22 stdlib).
// Writes the Moon's one-line review of Earth to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I drag their oceans twice a day, light their midnight highways gold — and they repay me with werewolf movies and one small flag.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
