# Build Brief: Anchor Store, Vertical Slice (Milestone 1)

You are the main engineer on this project. The full design is in `docs/GDD.md`. Read it fully before writing code. This brief sets the scope and the order of work for the first playable build.

## Goal
Build a playable browser build of the **Vertical Slice** described in GDD section 10 ("Vertical Slice Scope"). It runs locally with `npm install` then `npm run dev`. It also passes `npm run build` and `npm test`.

## Stack (fixed)
- TypeScript + Vite, vanilla TS DOM (no React or other framework). Vitest for tests.
- No backend. Save state in `localStorage`, with a "Simulate Rollover" (Next Day) dev button.
- No external images or fonts from a CDN. All art is inline SVG made in code.

## Layout
```
src/engine/     pure, UI-agnostic: rng.ts (seeded), state.ts, combat.ts, organs.ts, leveling.ts, rollover.ts, crafting.ts, adventure.ts
src/content/    data registries: zones.ts, monsters.ts, items.ts, skills.ts, noncombats.ts, recipes.ts, companions.ts, quests.ts
src/ui/         3-pane UI, keyboard controls, SVG paper-doll hero + monster doodles
tests/          vitest specs for the engine
```
The engine must never touch the DOM. Content must be plain typed data that the engine reads.

## Must-have systems (follow the GDD numbers exactly)
1. Character creation: name + class (Security / Goth / Hustler). Prime stat, HP/MP formulas with the class +50% multipliers. Leveling uses `(L-1)^2 * 10` mainstat substats. The slice caps at **Level 4**. Skills at Levels 1, 2 and 4 are active for each class (9 skills total).
2. Daily loop: 40 Minutes per day. 1 Minute per adventure. Rollover sets Minutes to 40 (no carry-over), organs to 0, and HP/MP to full.
3. Organs at 10/10/10. Food and Buzz have hard caps. Booze allows one overdrink to 11: the drink is consumed, its Minutes are granted, and then the player is **86'd / Passed Out in the Ball Pit**. Adventuring is locked until rollover.
4. Combat: transparent formulas from GDD section 5 (initiative, hit %, base damage, resistances, 5 elements with 2x weakness and 1 damage against the same element). Stun, Cited, Bleed, Blind and Marked effects as needed by the 9 slice skills. Monster attacks back. Losing a fight costs the Minute, sets HP to 1 and sends the player out of combat ("Beaten Up"). Run Away works.
5. Non-combats: 15% base rate, multiple-choice branches. Use the 3 sample non-combats in the GDD, plus at least 1 more per zone (2 per zone total).
6. Zones (3): Wishing Fountain (Lvl 1), Food Court (Lvl 2, Sample Cartel Don boss), Department Store Ground Floor (Lvl 3). Each has 3+ monsters from the GDD table with element, stats, drops and Quarters. Unlock zones through Information Desk quests: Clear the Drain, then Break the Sample Cartel, then Survive the Spritzer Gauntlet.
7. Starter companion: Feral Mall Pigeon, unlocked in the Fountain. Weight grows with fights (1 lb to 20 lbs). Its item-drop bonus applies. One companion is enough for the slice. Other companions can exist as data only.
8. Equipment: 8 slots. At least 2 to 3 items per visible slot drop or can be bought. Equipping changes stats and the SVG paper-doll layers.
9. Crafting: Tier 1 and Tier 2 recipes (GDD sample table, plus a few more). Tier 2 recipes are gated by the Level 2 class skill.
10. Consumables: food, booze and buzz items with Minutes ranges and buffs. Buffs are counted in Minutes (adventures), not real time. A small vending machine or kiosk shop spends Quarters.
11. Keyboard: `1` Attack, `2`-`3` Skills, `4` Item, `5` Run, `Space` Adventure Again. Every action can also be clicked.

## Art and UI
- 3-pane layout from GDD section 9: left status sidebar with SVG hero, middle main viewport with tabs [Directory] [Inventory] [Craft] [Info Desk], right Mall PA log, quests, buffs and the Next Day button.
- The palette from GDD section 9, exactly. Receipt-paper background. The wobbly-ink SVG filter as specified. Round line caps, stroke widths 2.5 to 3.5.
- Every monster gets a distinct hand-drawn-style SVG doodle built from simple paths (it can be procedural and parameterized). Fun, readable and in the late-90s mall style.
- Must work at phone width (stack the panes vertically).
- Writing tone: deadpan 1997 mall humor. Write real flavor text for every monster, item, non-combat and combat message.

## Order of work
1. Scaffold (Vite + TS + Vitest), engine core with seeded RNG, combat math and organ rules, and **tests** for the formulas and organ/overdrink rules. Commit.
2. Content registries for all 3 zones. Commit.
3. UI, SVG art and keyboard controls. Commit.
4. Play through it yourself in the code paths. Make sure a new character can go from Level 1 to the Department Store and finish the Spritzer Gauntlet. Fix bugs. Commit.

## Rules
- Work only inside `C:\Projects\anchor-store`.
- Commit to `main` after each milestone with clear messages. Add a `.gitignore` for `node_modules` and `dist` first.
- Keep `docs/PROGRESS.md` updated: what's done, what's left, known bugs, and any design decisions you made where the GDD was silent.
- Do not start long-running servers that never exit. To check the build, use `npm run build` and `npm test`. Do not run `npm run dev` in the foreground.
- Don't stop at a skeleton. The slice should be fun and complete enough to play for a full in-game day.
