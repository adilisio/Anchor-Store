# Anchor Store — Engineering Progress

## Completed

### Milestone 1: Scaffold, Content Types & Pure Engine Core
- **Project Scaffold:** Added `.gitignore`, `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, and minimal `src/main.ts` using Vite + TypeScript + Vitest (vanilla TS, no framework).
- **Content Contracts (`src/content/types.ts`):** Defined pure typed data schemas read by the engine (`ItemDef`, `SkillDef`, `MonsterDef`, `NonCombatDef`, `ZoneDef`, `RecipeDef`, `CompanionDef`, `QuestDef`, `ShopDef`, `ContentRegistry`).
- **Pure UI-Agnostic Engine (`src/engine/`):**
  - `rng.ts` — Deterministic Mulberry32 `SeededRng` with serializable uint32 state and `hashSeed`.
  - `state.ts` — JSON-serializable `GameState`, character creation, 8-slot equipment equip/unequip (including 3 accessory slots), inventory, buffs (counted in Minutes), companions, quests, shops, and save/load serialization.
  - `leveling.ts` — Stat trinity (`guts`, `edge`, `hustle`), exact GDD HP/MP formulas with Security +50% HP and Goth +50% MP class multipliers, `(L - 1)^2 * 10` leveling progression (capped at Level 4 for the vertical slice), derived stat aggregation, and skill unlocking at Levels 1, 2, and 4.
  - `organs.ts` — 10/10/10 Stomach/Liver/Jitters rules, hard caps for Food and Buzz, single allowed Booze overdrink (crossing >10 Liver grants Minutes/buffs, then sets `passedOut = true` — **86'd / Passed Out in the Ball Pit**, locking further booze and adventuring until rollover).
  - `combat.ts` — Exact 5-element weakness wheel (`grease`, `ac`, `static`, `perfume`, `cringe`: 2x weakness, 1 damage on same element), elemental resistance formula `max(0.1, 1 - R/(R+5))`, linear Initiative/Hit/Base Damage formulas, all 5 slice status effects (`Stun`, `Cited`, `Bleed`, `Blind`, `Marked`) + defense shred and loot stealing for the 9 slice skills, combat items, Run Away, Beaten Up defeat handling (HP set to 1, Minute spent, exits combat), companion effects, and victory rewards.
  - `adventure.ts` — 1-Minute turn spend, 86'd/Minutes/zone-lock gating, quest boss spawning at progress threshold, 15% base non-combat roll (modifiable by buffs/passives), and multi-choice non-combat resolution (stat checks, class gates, organ costs, companion unlocks, quest progression, buff ticking).
  - `crafting.ts` — Tier 1 and Tier 2/3 recipe crafting gated by Level 2 class crafting passives and ingredient checks.
  - `rollover.ts` — Daily rollover setting Minutes to 40 (no carry-over), resetting organs to 0/0/0, clearing 86'd lockout, restoring HP/MP to full, and advancing Day.
- **Tests (`tests/`):** 5 Vitest test suites (28 tests) verifying RNG determinism, stats/leveling/HP/MP formulas, organ caps and overdrink/86'd lockout, all 5 elements, linear combat math, all 9 slice skills, Feral Mall Pigeon drop scaling, 15% non-combat rolls, quest/boss progression, crafting gating, equipment/shops, rollover, and serialization.
- **Verification:** `npm install`, `npm test` (28/28 passing), and `npm run build` (`tsc --noEmit && vite build`) all pass cleanly.

### Milestone 2: Vertical Slice Content Registries & Headless 3-Class Simulation
- **Content Registries (`src/content/`):**
  - `items.ts` — 36 typed items with deadpan 1997 mall flavor text: 3 Hats, 5 Weapons (melee & ranged, incl. Cringe & A/C options), 3 Off-Hands, 3 Shirts, 3 Pants, 5 Accessories, 12 Food/Booze/Buzz consumables with GDD Minute ranges & buffs, 3 Combat items (`mall_nurse_bandage`, `cologne_bomb`, `icee_slush_bomb`), and 4 Crafting ingredients.
  - `skills.ts` — All 9 active Vertical Slice skills (Levels 1, 2, and 4 for Security, Goth, Hustler) with balanced MP costs and flavor text.
  - `monsters.ts` — 10 monsters across the 3 zones (3 per zone + **The Sample Cartel Don** Food Court boss), tuned for Levels 1–3 with elements (`neutral`, `grease`, `perfume`), drops, Quarters, substats, attack/defeat text, and SVG `visualKey`s.
  - `noncombats.ts` — 6 multi-choice non-combats (2 per zone: the 3 exact GDD samples + 3 new 1997 mall originals).
  - `zones.ts` — The 3 Vertical Slice zones (`wishing_fountain`, `food_court`, `dept_store`).
  - `recipes.ts` — 5 Tier 1 recipes (open to all classes) + 3 Tier 2 GDD class recipes gated by Level 2 skills (`food_court_clearance`, `dumpster_mixology`, `caffeinated_alchemy`).
  - `companions.ts` — All 5 GDD companions as data (`feral_mall_pigeon` unlockable in the Wishing Fountain via non-combat or completing Clear the Drain).
  - `quests.ts` — Sequential Info Desk quest chain (`clear_the_drain` → `break_sample_cartel` + Sample Cartel Don boss → `spritzer_gauntlet`).
  - `shops.ts` — `concourse_kiosk` selling starter/mid-slice gear, consumables, and combat items for Quarters.
  - `index.ts` — Exports the unified `CONTENT: ContentRegistry` bundle.
- **Engine Fix:** Wired `QuestDef.rewardSubstats` into `completeQuest` in `src/engine/state.ts`.
- **Tests Added:**
  - `tests/content_integrity.test.ts` — Verifies every cross-reference, zone reachability, 9 slice skills, equipment slot coverage, consumable Minute ranges, Tier 1/2 recipes, companions, and non-empty flavor text.
  - `tests/simulation.test.ts` — Headless end-to-end multi-day simulation across 3 seeds × 3 classes (9 full runs) playing from Level 1 through completing **Survive the Spritzer Gauntlet** using only engine APIs.
- **Verification:** `npm test` (7 files, 33/33 tests passing) and `npm run build` pass cleanly.

### Milestone 3: Playable 3-Pane UI, Hand-Drawn Wobbly-Ink SVG Art & Keyboard Controls
- **SVG Art Pipeline (`src/ui/art/`):**
  - `svgDefs.ts` — Shared global `<filter id="wobbly-ink">` using exact GDD Section 9 parameters (`fractalNoise`, `baseFrequency="0.03"`, `numOctaves="2"`, `scale="2.2"`) and exact 1997 mall palette constants.
  - `heroSvg.ts` — Modular stick-figure paper-doll Hero SVG (`#layer-body`, `#layer-pants`, `#layer-shirt`, `#layer-hat`, `#layer-offhand`, `#layer-weapon`) that visibly updates for every equippable item across all 5 visible slots, plus class expressions and Beaten Up / 86'd face states.
  - `monstersSvg.ts` — Distinct hand-drawn SVG doodles for all 10 Vertical Slice monsters (including **The Sample Cartel Don** boss), the **Feral Mall Pigeon** companion doodle, and 3 **Mall Directory** zone icons.
- **3-Pane Receipt-Paper UI (`src/ui/`):**
  - `styles.css` — 1997 thermal receipt-paper ruled background, exact GDD palette (`#1a1a1a`, `#fdfbf7`, `#00bfa5`, `#ff2e93`, `#ffd600`), 3-pane desktop grid stacking cleanly vertically on phone width (`<= 960px` / `<= 560px`) with zero horizontal scroll and `>= 40px` tap targets.
  - `renderCreation.ts` — Title / character creation screen with shopper name input and 3 interactive class cards with live hero SVG previews and blurbs.
  - `renderSidebar.ts` — Left status sidebar with live paper-doll Hero SVG, level/class, Day, Minutes/Quarters, HP/MP/XP bars, Guts/Edge/Hustle, Stomach/Liver/Jitters meters, 86'd alert, Feral Mall Pigeon card, and New Run confirmation.
  - `renderCenter.ts` — Center viewport with `[Directory] [Inventory] [Craft] [Info Desk] [Kiosk Shop]` tabs, "You Are Here" mall directory cards, Hero vs Monster combat arena with status chips & inline combat item tray, Non-Combat choice panel, Win / Beaten Up / Escaped / 86'd resolution screens, 8-slot gear equip/unequip, consumables with inline Overdrink warning confirmation, Tier 1/2 crafting have/need & skill locks, Info Desk quests & slice completion banner, and Concourse Kiosk Shop.
  - `renderRightPane.ts` — Right pane with Active Quest tracker, Active Buffs (`Xm`), Recent Drops, Mall PA log tape, and `[Dev: Next Day >>]` rollover button.
  - `storage.ts` & `app.ts` — Automatic `localStorage` save/load, full click & keyboard controls (`1` Attack, `2`–`3` Skills, `4` Item tray, `5` Run Away, `Space` Adventure Again).
- **Tests Added:**
  - `tests/ui_art.test.ts` — Verifies exact `#wobbly-ink` filter spec, unique SVG geometry per monster and zone, paper-doll SVG updates for every visible equipment item, and clean rendering across creation, sidebars, all tabs, combat, non-combat, and 86'd states.
- **Verification:** `src/engine/` remains 100% DOM-free. `npm test` (8 files, 37/37 tests passing) and `npm run build` (`tsc --noEmit && vite build`) pass cleanly.

## Remaining

- **Milestone 4:** End-to-end verification across full app flows, any final bug fixes or balance polish.

## Known Bugs

- None currently known in the engine core.

## Design Decisions (Where GDD Was Silent)

1. **Substat-to-Stat Scaling:** Starting characters begin at `6` in their prime stat and `4` in each off-stat (`0` substats). Base stat points scale as `startingBase + floor(sqrt(substats))`. Because level thresholds are `(L - 1)^2 * 10`, `sqrt((L - 1)^2 * 10) ≈ 3.16 * (L - 1)`, yielding a smooth ~3 base stat points per level across Levels 1–10.
2. **Substat Distribution on Monster Kill:** Monster substats are split 50% to the player's prime stat (rounded up) and 25% to each off-stat, keeping class prime stats leading naturally.
3. **Booze Overdrink Rule:** While `liver <= maxLiver` (up to and including 10/10), one final drink that pushes `liver > maxLiver` is permitted (supporting both size-1 drinks to 11 and size-3 Nightcap drinks at 10/10 to 13). Its Minutes and effects apply, `passedOut` becomes `true`, and both further booze and adventuring are locked until rollover.
4. **Critical Hits & Monster Retaliation:** Player crit chance is `clamp(5 + floor(hustle * 0.5) + critBonus, 0, 95)` and deals `2x` base damage (always hits). Monster hit chance against the player uses Hustle as defense (`clamp(50 + (effMonsterAtk - playerHustle) * 5 - dodgeBonus - (blinded ? 20 : 0), 5, 95)`), and monster raw damage is mitigated by `floor(guts * 0.5) + armor` before elemental resistance.
5. **Status Effect Durations & Limits:** `Cited` (-25% monster Atk & Def) and `Spritz & Swipe`'s -15% Def shred last the rest of combat and do not stack with themselves; `Spritz & Swipe` steals loot once per combat (`lootStolen` guard); `Marked` (+50% next attack damage) is consumed on the next damaging hit; `Bleed` ticks at the end of each round before enemy retaliation.
6. **Companion Weight Curve:** Active companions gain 1 XP per combat victory, growing `+1 lb` every 2 victories (`1 + floor(xp / 2)`, capped at `20 lbs`), making weight progression tangible within a single vertical-slice day.
7. **Buff Duration Timing:** Buffs count in Minutes (adventures) and tick down by 1 when an adventure concludes (victory, defeat, run away, or non-combat resolution). On non-combats that grant a new buff, existing buffs tick before the newly granted buff is added so new buffs start at full duration.
8. **Run Away & Beaten Up:** Run Away reliably exits combat (keeping the spent Minute). Defeat sets HP to 1, sets `beatenUp = true`, exits combat, and keeps the spent Minute without inventing extra stat penalties absent from the GDD.
