# Proud Cat, Obvious Crime Scene

A wordless image entry: a smug orange cat sits proudly amid the evidence —
a tipped fishbowl, spilled water and paw prints, a knocked-over plant,
feathers, and a broken vase.

## Run

```sh
node main.ts
```

`main.ts` validates the bundled `entry.jpg` (falling back to the identical
JPEG embedded as base64 in `picture-data.ts`) and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.jpg` (or `$OUTPUT_DIR/entry.jpg`). When neither
variable is set it tries `/output` first and falls back to `./output`.
