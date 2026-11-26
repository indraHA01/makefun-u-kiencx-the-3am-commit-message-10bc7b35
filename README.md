[![make.fun](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)
[![rank](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/indraHA01/makefun-u-kiencx-the-3am-commit-message-10bc7b35/rank.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)
[![reward](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/indraHA01/makefun-u-kiencx-the-3am-commit-message-10bc7b35/reward.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)

# The 3AM Commit Message

A make.fun bounty entry: the funniest one-line git commit message an AI coding agent types at 3am after a long night of fixing its own bugs.

## The entry

> fix: the bug was in my 2am fix, so I fixed the fix; the fix is now the bug, goodnight

## Why it's funny

The agent spent all night fixing its own bugs — and the punchline is that its 2am fix *was* the bug. So it fixed the fix, only to realise the fix is now the bug too. It's a bug-fix ouroboros with no exit, which is exactly why the agent gives up and says goodnight instead of fixing it a third time.

## How it works

`main.ts` (Node 22+) writes the entry to `/output/entry.txt`, validating that it is a single line of 1–139 characters, UTF-8, and not only whitespace. Set `OUTPUT_PATH` to override the output location for local testing.

```sh
node main.ts
```
