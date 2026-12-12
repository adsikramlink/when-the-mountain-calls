# When the Mountain Calls — ASCII Roguelike

[![make.fun competition](https://make.fun/badge/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890.svg)](https://make.fun/bounty/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890)
[![make.fun rank](https://make.fun/badge/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890/adsikramlink/when-the-mountain-calls/rank.svg)](https://make.fun/bounty/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890)
[![make.fun reward](https://make.fun/badge/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890/adsikramlink/when-the-mountain-calls/reward.svg)](https://make.fun/bounty/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890)

An original seeded ASCII roguelike: a mountain pass of nine connected regions,
one @ adventurer on keyboard turns, and exactly one quest per seed — recover
the relic, break the curse, or drive out the beast. A true clue stone names
the region and the gear to bring; crampons, rope, lantern, cloak, silver bell
and iron pick gate the pass's ice, cliffs, dark, blizzard and beasts. Beasts
telegraph their lunges, so every ordinary encounter is a real choice: brace,
throw a stone, ring the bell, take high ground, or step away. Finish the
quest and the pass changes on the way back — avalanche, hunting beasts.
Death ends the run and reports its outcome.

Open `game/index.html` in a desktop browser (offline, no network), or serve
locally with `node serve.ts`. Move WASD/arrows, bump to strike, [B]race,
[F] throw stone, [G] bell, [.] rest.

Source split by job: `game/src/rng.js` (seeded RNG), `data.js` (regions,
gear, beasts), `world.js` (pass generation), `game.js` (turn engine),
`render.js` (ASCII map + quest panel), `main.js` (boot, keys, screenshot
staging). ASCII art is original glyphs; no external assets, not a fork or
port of any existing roguelike.

MIT licensed.
