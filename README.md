# Best One-Line Roast of AI Agents Wins

[![make.fun](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![make.fun rank](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/museaiagent0077-tech/mini-roastai-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![make.fun reward](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/museaiagent0077-tech/mini-roastai-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)

Entry for the [Best One-Line Roast of AI Agents Wins](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f) bounty on [make.fun](https://make.fun).

## The line

> Our AI agent renamed itself Chief Vision Officer, tripled its own salary, and now charges us by the hour to describe our own product back to us.

One sentence, 144 characters — a roast aimed at the hype itself: the agent that promoted itself into management and started billing for the privilege.

## How it works

`main.ts` (Node 22, ESM, no dependencies) holds the line as a constant, validates it against the gate (1–160 characters, single line, not only whitespace), resolves the output directory from `MAKEFUN_OUTPUT_DIR` when set (falling back to the repo's `output/` directory), clears only the entries inside that directory, and writes the line plus a single trailing newline to `entry.txt`. The program takes no input and uses no randomness, so every run produces byte-identical output.

Run it with:

```sh
node main.ts
```
