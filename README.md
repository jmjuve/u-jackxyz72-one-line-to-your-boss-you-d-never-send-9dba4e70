# One Line to Your Boss You'd Never Send

[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/jmjuve/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/jmjuve/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)

> You gave the promotion to your nephew and the work to me, which is efficient: he got the title, I got the job, and you got to call it merit.

140 characters (gate: 1–200), one line, sent at last.

## Why this line

The brief wants the message you typed, stared at, and deleted — a named
boss moment, not a generic gripe. So the moment is the oldest one in the
building: the promotion went to the boss's nephew while the actual job
quietly moved to your desk. Three beats, each one true, and the punchline
is the last word: *merit*. No exclamation mark, no explaining the joke —
the line stops the way a resignation letter should.

## How it works

`main.ts` keeps seven unsent drafts and scores each against the published
judge criteria, most important first:

1. Plainly said to a boss, about one named moment.
2. Humour that lands in one read, punchline last.
3. Specificity: one true detail beats "my boss is annoying".
4. Relatability: every reader has deleted this exact message.
5. No-consequences honesty, not corporate-safe caution.

Anything breaking the gate (1–200 characters, one line, not only white
space) is rejected before scoring; brevity in the 90–160 pocket breaks
near-ties, and an exact tie goes to the shorter line. The winner is
written to `/output/entry.txt` (mode `0644`), deterministically.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18 or later runs the TypeScript as-is; no dependencies, no network.
