# false-plate

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/abdilahserkan-alt/false-plate/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/abdilahserkan-alt/false-plate/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**FALSE PLATE: one of these pictures is lying — stamp which one.** Every
difference is a lie one picture tells. In a nineteenth-century observatory
archive, Mara the Retoucher has repainted the sky plate by plate. Finding a
difference is only half the verdict: read its parchment catalogue pin —
swatch, gauge, bearing, count, shadow law, mirror, plate hour — then stamp
which plate is lying. 18 plates, 162 lies, 9 lie kinds, 36 witnesses,
5 endings, 1 retoucher.

## How to play

- Click a difference on either plate to accuse it (Tab cycles accusations).
- **1 · STAMP LEFT FALSE** — costs 1 ink, witness speaks.
- **2 · STAMP RIGHT FALSE** — free, but Mara gains a page if you are wrong.
- **3 · ASK WITNESS** — minus 40 seconds, reveals the deciding clue.
- A true stamp locks a gold marker on both plates. A wrong stamp makes Mara
  revive a locked marker and jump her retouch clock. When the clock runs
  out she takes a page. Plates 13–18 re-read plates 1–6 with new lies over
  your ghosted old markers. The evidence ledger is always on screen, and
  Mara remembers every verdict in it. Five endings wait at the close.

## Run it

```sh
node serve.ts
# then open http://localhost:8080/
```

The game is static files under `game/` and plays offline with no network
request. Tests: `node tools/test-archive.mjs` (validator counts
18/162/9/36/5 from the data and fails if any lie lacks a deciding clue).
Hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

Bounty: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
