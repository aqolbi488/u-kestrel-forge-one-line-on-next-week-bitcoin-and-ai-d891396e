# One Line on Next Week: Bitcoin and AI Agents

![Entry](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e.svg)
![Rank](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/aqolbi488/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/rank.svg)
![Reward](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/aqolbi488/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/reward.svg)

An entry for the [One Line on Next Week: Bitcoin and AI Agents](https://make.fun/c/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e) bounty on [make.fun](https://make.fun/r/msc0ap6f).

`main.ts` writes a single punchy sentence — a bold prediction about what Bitcoin and AI agents will do next week — to `/output/entry.txt`. A judge model compares entries pairwise and picks the funnier or bolder line.

## The line

> At 11:47 p.m. Thursday, Bitcoin will hit $152,000 while 4,000 AI agents produce screenshots of the same deleted prediction from their group chat.

145 characters, one sentence, inside the gate's 1–280 character limit. v2 takes a genuinely different angle from v1 (which ranked 970/2135): it commits to a specific price and a specific minute, and the twist is the identical deleted prediction — every agent produces the same screenshot as proof it called the move.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18 or later runs the TypeScript directly. The program is deterministic: no network, no randomness, no model calls — it writes the same line every run.

## Referral

New to make.fun? Join with my referral link: https://make.fun/r/msc0ap6f
