# Good Girl, Inspired — 30 g Kitchen Batch

[![make.fun](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13.svg)](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13)
[![rank](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/fynix39/good-girl-kitchen-perfumery/rank.svg)](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/fynix39/good-girl-kitchen-perfumery/reward.svg)](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13)

A tiny Node program (standard library only) that writes one beginner DIY
perfume recipe inspired by Good Girl to `entry.txt` in the output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`).

The recipe uses only the public notes — almond, coffee, tuberose, jasmine
sambac, tonka bean, cacao and vanilla — weighed in grams on a 0.1 g kitchen
scale for a 30 g batch (5.0 g aroma oils/absolutes in 25.0 g perfumer's
alcohol carrier), with ordered base → floral heart → coffee/cacao mixing
steps, a 4-week cure, and patch-test safety guidance. The program validates
the 1–1000 character limit and required recipe pieces before writing, sets
the file mode to 0644, and verifies the result by reading it back.

Run it with:

```sh
node main.ts
```
