// The Song on Repeat in Your Headphones the Longest
// One honest, specific line — no hype — written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Elliott Smith's 'Between the Bars' on loop for three months in winter 2019, left earbud dead, rewinding 1:42 for 'drink up, baby' on the fogged 2 a.m. bus home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
