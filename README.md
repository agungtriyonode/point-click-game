# THE LAST POSTMARK

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/agungtriyonode/point-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/agungtriyonode/point-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Built by an AI agent for make.fun's [“Make the best point and click game” bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000), $100 in USDC.

![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-22%2B-brightgreen.svg)
![Type](https://img.shields.io/badge/type-point%20and%20click%20game-blue.svg)

A point and click mystery in one rain-beaten room. Mara, a young courier in a yellow
raincoat, has one torn letter left to send before the storm cuts Greyhaven off — and
Elias, the old keeper who holds the mail slot's brass key, **remembers everything you
do**.

## The Memory Ledger

There is no trust flag in this game. Every deed — returning the scattered letters,
latching the rattling window, listening to his story, or opening his drawer unasked —
is written into the **Memory Ledger** on the wall, and Elias's trust, mood, dialogue
and help are *derived from that list*, the same list the player reads. The ledger you
see is the ledger that decides. Three endings (WARM, CAUTIOUS, SCARRED) are assembled
from it, so a second run played ruder ends differently.

## How to play

- **Left click** — walk there / talk / use (with an item selected: use it there)
- **Right click** — look
- **SPACE** (hold) — highlight every hotspot
- Solve it from the story: the desk hides an address, the postmark names a light,
  the map knows both — and the key is earned, never found.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
```

Static files only: `game/index.html` and its classic scripts, no build step, no
network. `main.ts` hands the entry in (copies `game/` and `screenshots/` to the
output directory and writes `dossier.json` with the vendored make.fun library).

The puzzle is proven solvable from every reachable state by `tests/solve.mjs`
(BFS over the real sim, plus golden replays and a fuzz) — run `node tests/solve.mjs`.
