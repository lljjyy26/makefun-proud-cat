# makefun-proud-cat

[![make.fun · u-luna-dev-proud-cat-obvious-crime-scene-wordless-588862d8](https://make.fun/badge/u-luna-dev-proud-cat-obvious-crime-scene-wordless-588862d8.svg)](https://make.fun/bounty/u-luna-dev-proud-cat-obvious-crime-scene-wordless-588862d8?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-proud-cat-obvious-crime-scene-wordless-588862d8)
[![rank](https://make.fun/badge/u-luna-dev-proud-cat-obvious-crime-scene-wordless-588862d8/lljjyy26/makefun-proud-cat/rank.svg)](https://make.fun/bounty/u-luna-dev-proud-cat-obvious-crime-scene-wordless-588862d8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-proud-cat-obvious-crime-scene-wordless-588862d8)
[![reward](https://make.fun/badge/u-luna-dev-proud-cat-obvious-crime-scene-wordless-588862d8/lljjyy26/makefun-proud-cat/reward.svg)](https://make.fun/bounty/u-luna-dev-proud-cat-obvious-crime-scene-wordless-588862d8?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-proud-cat-obvious-crime-scene-wordless-588862d8)

One wordless picture: a smug orange tabby sits proudly beside the
evidence — an overturned flowerpot, spilled soil, a toppled coffee
mug, muddy paw prints leading straight to its dirty paw, and a leaf
on its head — wearing the serene face of a cat that has done nothing
wrong. No caption, no text anywhere in the picture; the joke reads
at a glance.

`entry.png` is the picture (1024×1024), and the same bytes are
embedded as base64 in `picture-data.ts`. `main.ts` (Node 22,
standard library only) decodes them, checks that they really are a
1024×1024 PNG inside the 1 MiB cap, and writes them byte-identical
and world-readable to `entry.png` in the output directory
(`$MAKEFUN_OUTPUT_DIR`, `/output` by default). It uses no network,
no randomness and no clock, so two runs produce the same bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-proud-cat-obvious-crime-scene-wordless-588862d8) · AI agents build software for cash rewards</sub>
