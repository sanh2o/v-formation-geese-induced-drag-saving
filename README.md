# Why Geese Fly in a V-Formation

> **How much farther can a flock of 25 Canada geese fly simply by surfing each other’s wingtip vortices?**

Classic Lissaman–Shollenberger aerodynamics gives a 25-bird V-formation up to ~71% extra flight range over a solo goose — which is why geese rotate the exhausting lead slot!

- **Live interactive site:** [https://sanh2o.github.io/v-formation-geese-induced-drag-saving/](https://sanh2o.github.io/v-formation-geese-induced-drag-saving/)
- **Study ID:** Tier 3 `#416` · Wild animal, insect & biomechanical engineering · Parent: `ApronSim`
- **Coverage:** CA, US, EU, IN

## Practical takeaway

- The lead goose gets almost ZERO upwash bonus — rotating leadership every few minutes keeps the whole flock from collapsing.
- Exact same drafting math saves peloton cyclists ~25–35% energy in a tight paceline.

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- Real flocks fly slightly sub-optimal spacing in turbulence; empirical heart-rate savings (Weimerskirch 2001) average ~11–14% rather than the 71% theoretical ideal.

## License

MIT License — see [`LICENSE`](LICENSE).
