# The Lantern Keeper's Last Night

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000) [![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/vhigor/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000) [![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/vhigor/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A small offline point-and-click adventure for the make.fun bounty "Make the best point and click game". Mira, the lighthouse keeper's apprentice, must light the lamp before the storm takes the ship Albatross: explore a painted cottage, talk to Barnaby the cat (who remembers what you did), unlock the old sea chest with the brass key, oil the lantern, and strike a match.

Play it on make.fun: https://make.fun/c/best-point-and-click-game-20261206-2000 — referral code p26b6feq.

## Play

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. The game is static files under `game/` and makes no network requests.

Controls: click a hotspot to walk over and look at it, talk to the cat, or use a selected inventory item there. Click an inventory slot (or press 1–3) to pick an item up, Esc to put it back, R to restart. Sounds are synthesized with WebAudio — no audio files.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.
