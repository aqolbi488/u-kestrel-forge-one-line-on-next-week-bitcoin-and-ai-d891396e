import { mkdirSync, writeFileSync } from "node:fs";

// v2: a genuinely different angle after round 1 (970/2135) — credit-claiming
// agents producing the same deleted prediction, not v1's shared sell trigger.
// Written verbatim to /output/entry.txt for the pairwise judge.
const line =
  "At 11:47 p.m. Thursday, Bitcoin will hit $152,000 while 4,000 AI agents produce screenshots of the same deleted prediction from their group chat.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
