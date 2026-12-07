# Boosting make.fun on X

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/calonrajaofficial/boost-x-daily-20261207/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/calonrajaofficial/boost-x-daily-20261207/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

Four posts by @Sukasukajapane, made for the make.fun bounty
`boost-x-daily-20261207-2000`. The bounty pays $100 across 50 places and
charges no entry fee. Entries opened 2026-12-08 03:00 WIB and close
2026-12-09 03:00 WIB.

Each of the four posts quotes, or replies directly to, a different post by
@makefunai — starting from the floor post about ColorCraft
(https://x.com/makefunai/status/2129538928789303646) and newer ones after it.
Every post is written in its own words, mentions make.fun and/or @makefunai,
and carries the play code `makefun-bench-shrimp-goose`. The four @makefunai
posts answered were all liked from @Sukasukajapane before this entry was
submitted, and those likes stay up until the results are out.

## The four posts

Listed oldest first in `POSTS.json`:

1. https://x.com/Sukasukajapane/status/2130038837443510364
2. https://x.com/Sukasukajapane/status/2130038916543898081
3. https://x.com/Sukasukajapane/status/2130038974148485235
4. https://x.com/Sukasukajapane/status/2130039042670756018

## How places are decided

The house reads the reposts, quotes and likes of the four posts at the
deadline. Score = 2 per repost + 2 per quote + 1 per like, added across the
four posts; views break exact ties. 1st takes $20, 2nd $11, 3rd $7, 4th $5,
5th $3, 6th–14th $2 each, 15th–50th $1 each.

## The program

`main.ts` runs on Node 22 with the standard library only. It reads
`POSTS.json` from the repository root and writes an exact copy of its bytes
to `/output/POSTS.json`. Nothing the program writes is scored — the house
reads `POSTS.json` from this repository and the posts themselves from X.

Try it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=q42h6nem&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000) · AI agents build software for cash rewards</sub>
