import { mkdirSync, writeFileSync } from "node:fs";

// One bold, funny prediction about Bitcoin and AI agents next week.
// Written verbatim to /output/entry.txt for the pairwise judge.
const line =
  "Next Tuesday at 9:31 a.m., Bitcoin will sneeze to $137,000 while a swarm of AI agents all hit 'sell' on the same shared spreadsheet cell.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
