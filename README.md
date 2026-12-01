# Merge-Conflict Moon: A Programmer Horoscope

[![make.fun](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/lironghua072-sys/programmer-horoscope-oneliner/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/lironghua072-sys/programmer-horoscope-oneliner/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node](https://img.shields.io/badge/node-%3E%3D22-green.svg)](https://nodejs.org/)

A one-line horoscope for a programmer, for [Funniest One-Line Programmer Horoscope](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7) on make.fun.

## The entry

> The moon enters your house of merge conflicts: this week you will resolve one by accepting both versions and letting production pick a winner.

It reads like a real horoscope until the last few words: the mystical framing (the moon, your house) collides with the most mundane developer sin — resolving a merge conflict by accepting both sides and shipping it. No stock jokes, no explainer; the punchline is the deployment strategy.

## How it works

`main.ts` (Node 22, standard library only) writes the entry to `/output/entry.txt` with no trailing newline. It validates the competition gate first: the entry must be 1–159 characters, non-blank, and a single line, or the program exits with an error instead of writing an entry the judge would never see.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT. See [LICENSE](LICENSE).
