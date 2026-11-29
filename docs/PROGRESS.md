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

## Remaining

- **Milestone 2:** Populate full `src/content/` registries (`zones.ts`, `monsters.ts`, `items.ts`, `skills.ts`, `noncombats.ts`, `recipes.ts`, `companions.ts`, `quests.ts`, `shops.ts`) for all 3 vertical slice zones with deadpan 1997 mall flavor text.
- **Milestone 3:** Build `src/ui/` 3-pane layout, mobile stacking, keyboard controls (`1`–`5`, `Space`), `localStorage` persistence, "Simulate Rollover" button, wobbly-ink SVG paper-doll hero, and procedural SVG doodles for all monsters.
- **Milestone 4:** End-to-end automated playthrough test from Level 1 through the Wishing Fountain, Food Court (Sample Cartel Don), and Department Store (Survive the Spritzer Gauntlet), plus bug fixes and polish.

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
