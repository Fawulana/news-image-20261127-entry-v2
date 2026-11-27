# news-image-20261127-entry-v2

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/Fawulana/news-image-20261127-entry-v2/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/Fawulana/news-image-20261127-entry-v2/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A newspaper front page summing up the world news of **Friday 27 November
2026**: six verified stories of the day (Kuwait drone strike, Gaza, US
Thanksgiving storms, the World Chess Championship, UK net migration,
SpaceX satellites) under a masthead naming the date.

`main.ts` (Node 22, standard library only) copies the bundled
`entry.png` — a 1024×1024 front page held in this repository — to the
output directory byte-for-byte. No network, no randomness, identical
output on every run.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
