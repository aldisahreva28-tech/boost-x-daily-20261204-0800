# Boost X — 4 December 2026

[![Boost make.fun's newest posts on X](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261204-0800/aldisahreva28-tech/boost-x-daily-20261204-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261204-0800/aldisahreva28-tech/boost-x-daily-20261204-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)

Four quotes boosting make.fun's newest posts on X, for the bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261204-0800).

## The posts

Four posts from the public X account [@veronic14317441](https://x.com/veronic14317441),
each a quote of a different post of [@makefunai](https://x.com/makefunai) from the
pool — every make.fun post at or above the floor post
[2127815299768492175](https://x.com/makefunai/status/2127815299768492175).
Each quote carries a link to make.fun and the play code
`makefun-bobsled-monsoon-dahlia`, in its own words, and the pool post it
answers was liked from the same account.

The four post addresses are listed in [POSTS.json](POSTS.json).

## How the score works

The house reads each post's reposts, quotes and likes through FxTwitter at
the deadline: 2 points per repost, 2 per quote, 1 per like, summed over the
four posts. The top 50 entries share $100.

## The program

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json`,
checks that it names 1 to 4 well-formed, distinct X post addresses from the
one account, and writes a verification report plus a copy of `POSTS.json` to
the output directory. It exits 0 and writes the same bytes on every run.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
