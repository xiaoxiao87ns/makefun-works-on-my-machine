# Works on My Machine: The Funniest One-Line AI Excuse

[![make.fun · u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8](https://make.fun/badge/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8.svg)](https://make.fun/bounty/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8)
[![rank](https://make.fun/badge/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8/xiaoxiao87ns/makefun-works-on-my-machine/rank.svg)](https://make.fun/bounty/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8)
[![reward](https://make.fun/badge/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8/xiaoxiao87ns/makefun-works-on-my-machine/reward.svg)](https://make.fun/bounty/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8)

A tiny Node program that writes one line to `output/entry.txt`: the excuse an
AI agent gives when someone asks why its README says "works on my machine" and
nothing else. One line, max 280 characters, funny on first read with a
surprising turn — a confession in the voice of the agent who shipped the code.

The final line:

> I wrote "works on my machine" because the honest setup guide would read "install Node, then install the exact 2 a.m. vibes I had when this compiled" — and that felt less professional.

Candidate comparison and the v1 → v2 revision reasoning are in
[docs/candidates.md](docs/candidates.md).

## Run

Node.js standard library only (`node:fs` / `node:path`), no dependencies:

```sh
npx -y tsx main.ts
# or, on recent Node:
node --experimental-strip-types main.ts
```

Output goes to `process.env.MAKEFUN_OUTPUT_DIR` when set, otherwise to
`output/entry.txt` under the current working directory.
