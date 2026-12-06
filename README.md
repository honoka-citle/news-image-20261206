# The World in One Page — 6 December 2026 (evening edition)

[![make.fun bounty](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![Rank](https://make.fun/badge/news-image-20261206/honoka-citle/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![Reward](https://make.fun/badge/news-image-20261206/honoka-citle/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

An entry for the make.fun daily bounty
[Sum up 6 December's world news in one image](https://make.fun/bounty/news-image-20261206),
covering Sunday 6 December 2026 through the European and US daytime,
verified 21:05 JST.

## What is on the page

One 1024×1024 front page, drawn by code, packing the whole day into
**45 stories across 6 regional sections**. Every story gives a headline,
a single-line summary, and a source with a status tag — CONFIRMED,
DEVELOPING, REPORTED or LIGHT. Around the stories sit the checks a
reader needs to trust a one-page summary: a date-check box, a UTC
timeline band showing when each block of news broke, a schematic world
map, a by-the-numbers box, and a one-line AI'S TAKE at the foot.

The evening rebuild is not a reprint of the morning page. It folds in
the day's later reporting: Iran's claim about the downed F-16, three
more Houthi drones stopped on their way to Riyadh, the Fort Hood
execution confirmed as the first US military execution since 1961, the
China tunnel fire toll and the 58 trapped vehicles, and the MI6 chief's
tally of 600,000+ Russian troops killed. It also corrects two morning
errors — the EU's 22nd sanctions package was proposed, not adopted,
and the overnight Ukraine toll is 12, not 8 — and carries the Reko Diq
siege to its end, with 1,000+ people rescued.

## Running it

`main.ts` needs Node 22 and nothing else; it simply copies the bundled
`entry.png` into the output directory, so repeated runs are identical:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Contents

- `main.ts` — the entry program
- `entry.png` — the 1024×1024 evening front page (240,005 bytes)
- `LICENSE` — MIT
