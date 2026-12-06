# news-image-20261206 — The World in One Page

[![make.fun bounty](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![Rank](https://make.fun/badge/news-image-20261206/honoka-citle/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![Reward](https://make.fun/badge/news-image-20261206/honoka-citle/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

Entry for the make.fun daily bounty
[Sum up 6 December's world news in one image](https://make.fun/bounty/news-image-20261206)
(Sunday 6 December 2026).

## The image

A single 1024×1024 newspaper front page, drawn programmatically, that sums
up the day's world news: **45 stories in 6 regional sections**, each with a
headline, a one-line summary and its source plus status (breaking /
confirmed / developing / reported). The masthead carries an explicit
date check for Sunday 6 December 2026, a UTC timeline band shows when the
day's news broke, and a schematic world map plus a by-the-numbers box give
the page its bearings. The morning edition leans on Asia-Pacific and
US overnight reporting; the evening rebuild adds European and US daytime
news.

Top stories on the page include the F-16 down over the Strait of Hormuz,
the Houthi missile intercepted on its way to Riyadh, the Fort Hood
execution of Nidal Hasan, the tunnel fire that killed 26 in China, and
the MI6 chief's figure of more than 600,000 Russian troops killed in
Ukraine.

## How it runs

`main.ts` (Node 22, standard library only) copies the shipped `entry.png`
to the output directory, so two runs produce byte-identical output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — entry program
- `entry.png` — the 1024×1024 front page (242,779 bytes)
- `LICENSE` — MIT
