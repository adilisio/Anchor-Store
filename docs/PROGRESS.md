# Anchor Store — Engineering Progress

## Completed

### Milestone 1: Scaffold, Content Types & Pure Engine Core
- **Project Scaffold:** Added `.gitignore`, `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, and Vite + TypeScript + Vitest toolchain (vanilla TS, no UI framework).
- **Content Contracts (`src/content/types.ts`):** Typed data schemas read by the engine (`ItemDef`, `SkillDef`, `MonsterDef`, `NonCombatDef`, `ZoneDef`, `RecipeDef`, `CompanionDef`, `QuestDef`, `ShopDef`, `StarterKitDef`, `ContentRegistry`).
- **Pure UI-Agnostic Engine (`src/engine/`):** `rng.ts`, `state.ts`, `leveling.ts`, `organs.ts`, `combat.ts`, `adventure.ts`, `crafting.ts`, `rollover.ts`, and `index.ts`. Zero DOM/browser references inside `src/engine/`.

### Milestone 2: Vertical Slice Content Registries & Headless 3-Class Simulation
- **Content Registries (`src/content/`):** Full data registries (`items.ts`, `skills.ts`, `monsters.ts`, `noncombats.ts`, `zones.ts`, `recipes.ts`, `companions.ts`, `quests.ts`, `shops.ts`, `index.ts`) for all 3 Vertical Slice zones, 10 monsters (incl. **The Sample Cartel Don** boss), 9 slice skills, 6 non-combats, 8 recipes (Tier 1 & Tier 2), 5 companions, 39 items, and `concourse_kiosk` shop.
- **Engine Fix:** Wired `QuestDef.rewardSubstats` into `completeQuest` in `src/engine/state.ts`.

### Milestone 3: Playable 3-Pane UI, Hand-Drawn Wobbly-Ink SVG Art & Keyboard Controls
- **SVG Art Pipeline (`src/ui/art/`):** Shared global `#wobbly-ink` filter matching GDD Section 9, modular paper-doll Hero SVG (`#layer-body`, `#layer-pants`, `#layer-shirt`, `#layer-hat`, `#layer-offhand`, `#layer-weapon`), and unique hand-drawn SVG doodles for all 10 monsters, Feral Mall Pigeon companion, and 3 zone icons.
- **3-Pane Receipt-Paper UI (`src/ui/`):** Title/character creation screen, 3-pane desktop layout stacking vertically on mobile, `localStorage` auto-save/load, New Run reset, keyboard shortcuts (`1`–`5`, `Space`), `[Dev: Next Day >>]` rollover button, and Overdrink warning confirmation.

### Milestone 4: Playtest Fixes, Balance Tuning & End-to-End Verification
- **Starter Kits & Gentler Level-1 Curve:**
  - Added data-driven `STARTER_KITS` (`src/content/index.ts`, `src/content/items.ts`) so every new character begins with their class starter weapon equipped (`Plastic Security Flashlight`, `Tarnished Wallet Chain`, or `Bargain-Bin Laser Pen` ranged weapon for Hustler) plus `2x Mall Nurse Band-Aid` and a class-themed Tier 1 consumable.
  - Softened Wishing Fountain Level-1 monster stats so fresh Level 1 characters of all 3 classes reliably win >= 70% of fights (verified by automated 30-fight-per-class test in `tests/simulation.test.ts`).
- **Daytime HP/MP Recovery (`restAtFountain`):**
  - Added pure engine action `restAtFountain` (`src/engine/adventure.ts`) and the **"Sit on Fountain Rim (1m)"** button in the Directory and Beaten Up resolution screens: costs 1 Minute, restores 50% Max HP (min 12) and 50% Max MP (min 8), and clears Beaten Up without needing rollover.
- **Low-HP / Beaten Up Adventure Guard:**
  - Added `isCriticallyLowHp` (`src/engine/adventure.ts`) and guarded both `Space` (Adventure Again) and Directory adventure buttons so Beaten Up (1 HP) players cannot accidentally launch a 1-HP suicide fight; displays a "Heal up first" hint alongside Fountain Rim and Inventory shortcuts.
- **Auto-Accept Info Desk Quests (`syncEligibleQuests`):**
  - `createNewCharacter` automatically accepts **Clear the Drain** on Day 1, and completing quests / leveling up automatically activates the next eligible Info Desk quest (`Break the Sample Cartel`, `Survive the Spritzer Gauntlet`), ensuring early fights are never wasted.
- **Mobile (375px) Polish:**
  - Fixed active tab text contrast bug where sticky mobile `:hover` applied yellow background over yellow text; `.nav-tab.active` now preserves `#ffd600` on `#1a1a1a` in all states.
  - Added a compact sticky `.mobile-status-strip` at the top on narrow viewports (`<= 960px`) showing Name, Level/Class, HP, MP, Minutes, Quarters, and Stomach/Liver/Jitters organs at all times.
- **Verification:** `npm test` (**9 test files, 44/44 tests passing**, incl. 70%+ L1 win-rate test, 9 multi-day class simulations, and E2E feature tests) and `npm run build` (`tsc --noEmit && vite build`) pass cleanly.

## How to Play

1. **Create a Shopper:** Pick a name and choose **Security** (Guts / Tank / Food), **Goth** (Edge / Static & Bleed spells / Buzz), or **Hustler** (Hustle / Ranged Crit, Blind & Loot / Booze). You start with a starter weapon equipped, 2 Band-Aids, a class consumable, 40 Minutes, 20 Quarters, and **Clear the Drain** already active.
2. **Explore the Mall Directory:** Click **Adventure (1m)** in **The Wishing Fountain** (Lvl 1) to fight monsters or trigger multi-choice Non-Combats. Adopt the **Feral Mall Pigeon** in *"The Coin-Fountain Standoff"* (or receive it on finishing Clear the Drain) for scaling `+Item Drops`.
3. **Combat Controls:** Click buttons or press keyboard shortcuts: `1` Attack, `2`–`3` Class Skills, `4` Combat Item tray, `5` Run Away, and `Space` to Adventure Again after a fight.
4. **Recover & Optimize Your Day:** Spend 1 Minute to **Sit on the Fountain Rim** if hurt, buy gear/consumables with Quarters at the **Kiosk Shop**, equip gear in **Inventory** (updates your paper-doll SVG live), and eat **Food** (Stomach 10), chug **Buzz** (Jitters 10), or drink **Booze** (Liver 10) for extra Minutes and Minute-counted buffs.
5. **Nightcap & Rollover:** At 10/10 Liver you may drink one final high-yield **Nightcap** booze to gain its Minutes, which triggers **86'd / Passed Out in the Ball Pit** until rollover. Click **`[Dev: Next Day >>]`** in the right pane to simulate daily rollover (resets Minutes to 40, organs to 0/0/0, HP/MP to full).
6. **Beat the Vertical Slice:** Reach Level 2 (unlocking Tier 2 class crafting), complete **Clear the Drain** to open **The Food Court** (Grease zone), defeat **The Sample Cartel Don** boss to open the **Department Store Ground Floor** (Perfume zone), and finish **Survive the Spritzer Gauntlet**!

## Known Issues & Limitations (Vertical Slice Scope)

- **Vertical Slice Cap:** Progression caps at **Level 4** and covers the first 3 zones (Wishing Fountain, Food Court, Department Store Ground Floor). Zones 4–9, Level 6–10 skills, the Level 5 organ-upgrade quest, Ascension ("Be Kind, Rewind"), and leaderboards are planned for post-slice milestones.
- **Companions:** **Feral Mall Pigeon** is unlockable and active in the slice; the other 4 GDD companions exist in the content registry as data only.
- **Local Persistence Only:** Game state auto-saves to browser `localStorage` (`anchor_store_97_save_v1`) with a manual `[Dev: Next Day >>]` rollover button rather than a server-side midnight cron.

## Design Decisions (Where GDD Was Silent)

1. **Substat-to-Stat Scaling:** Starting characters begin at `6` prime / `4` off-stats (`0` substats). Base stat points scale as `startingBase + floor(sqrt(substats))`, aligning smoothly with `(L - 1)^2 * 10` level thresholds (~3 base stat gain per level).
2. **Substat Distribution on Monster Kill:** Split 50% to the player's prime stat (rounded up) and 25% to each off-stat.
3. **Booze Overdrink Rule:** While `liver <= maxLiver` (up to 10/10), one final drink pushing `liver > maxLiver` succeeds, grants its Minutes and buffs, sets `passedOut = true`, and locks further booze and adventuring until rollover.
4. **Critical Hits & Monster Retaliation:** Player crit chance is `clamp(5 + floor(hustle * 0.5) + critBonus, 0, 95)` for `2x` base damage (always hits). Monster hit chance uses player Hustle as defense (`-20%` when Blinded); raw damage is mitigated by `floor(guts * 0.5) + armor` before elemental resistance.
5. **Status Effect Durations & Limits:** `Cited` (-25% monster Atk & Def) and `Spritz & Swipe`'s -15% Def shred last the rest of combat without stacking; `Spritz & Swipe` steals loot once per combat; `Marked` (+50% next attack damage) consumes on the next damaging hit; `Bleed` ticks at end of round before enemy retaliation.
6. **Companion Weight Curve:** Active companions gain 1 XP per combat victory (`weight = clamp(1 + floor(xp / 2), 1, 20)`).
7. **Buff Duration Timing:** Buffs count in Minutes (adventures) and tick down by 1 when an adventure concludes; newly granted non-combat buffs start at full duration.
8. **Daytime Recovery & Low-HP Guard:** Sitting on the Fountain Rim costs 1 Minute to restore 50% Max HP (min 12) and 50% Max MP (min 8) and clear Beaten Up; Adventure Again is disabled while Beaten Up (1 HP) to prevent accidental 1-HP loops.
