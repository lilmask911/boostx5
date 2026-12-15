# boostx5

[![make.fun · boost-x-daily-20261214-2000](https://make.fun/badge/boost-x-daily-20261214-2000.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261214-2000/lilmask911/boostx5/rank.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261214-2000/lilmask911/boostx5/reward.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)

My entry for this round of the [make.fun](https://make.fun/bounty/boost-x-daily-20261214-2000) Boost X bounty.

The actual entry lives on X: four quote posts by [@LIlMASKNEEDLUV](https://x.com/LIlMASKNEEDLUV), each one quoting a different @makefunai pool post, written in my own words with that slot's play code, and each quoted post liked from the same account. `POSTS.json` holds the four permalinks.

To run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`main.ts` checks the list (non-empty, all my own post links, no duplicates) and copies `POSTS.json` into the output directory.
