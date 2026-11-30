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

### Milestone 5: Zones 4–6, Level 6 Cap, L6 Passives, Organ Upgrade & Save Migration
- **Level Cap 6 & Save Migration (`src/engine/state.ts`, `src/engine/leveling.ts`):**
  - Replaced `SLICE_MAX_LEVEL` with `CAMPAIGN_MAX_LEVEL = 6` and bumped `SAVE_VERSION` from `1` to `2`.
  - Added `migrateState` (run inside `deserializeState`) + `syncMigratedState` (called on app boot) so existing v1 `localStorage` saves (`maxLevel: 4`) seamlessly upgrade to `maxLevel: 6`, recalculate level from banked substats, preserve all progress, and unlock `video_rental` if `spritzer_gauntlet` was already finished.
- **Level 6 Class Passives (`src/content/skills.ts`):**
  - Security: **Polyester Uniform** (`+25% Max HP`, `+2 Grease & A/C Res`).
  - Goth: **Dead Inside** (`+25% Max MP`, `+2 Static & Cringe Res`).
  - Hustler: **Smooth Talker** (`+15% Crit`, `+15% Dodge`, `+20% Quarters`, `+15% Item Drops`).
  - All passives apply automatically inside `getDerivedStats`.
- **Zones 4–6, 12 New Monsters (incl. 3 New Bosses), 7 New Non-Combats & Quests:**
  - **Zone 4 (`video_rental`, Lvl 4, Static):** Quest *Rewind the Cursed Tape*; monsters *Unrewound VHS Wraith*, *CRT Snow Golem*, *RadioShack Battery Hoarder*, Boss *The Late-Fee Lich*; 2 non-combats; exclusive ingredients (`magnetic_tape_spool`, `static_battery_cell`).
  - **Zone 5 (`the_arcade`, Lvl 5, Static/Cringe):** Quest *Beat the High Score*; monsters *Sticky-Joystick Lurker*, *Token Goblin*, *Laser-Tag Tryhard*, Boss *A.S.S. (The High-Score Monarch)*; 2 regular non-combats + the one-time Level 5 Organ Upgrade non-combat (*The Propped-Open Service Corridor*); exclusive ingredients (`neon_carpet_lint`, `melted_arcade_token`).
  - **Zone 6 (`clearance_basement`, Lvl 6, A/C):** Quest *Thaw the Thermostat*; monsters *Blasting Vent Specter*, *Animatronic Mall Santa*, *Frostbitten Stock Clerk*, Boss *The Lockbox Thermostat Warden*; 2 non-combats; exclusive ingredients (`freon_frost_shard`, `clearance_tag_roll`). Completing *Thaw the Thermostat* shows *"To be continued at the Novelty Wing..."*.
- **New Gear, Tier 3 Recipes & Second Shop (`items.ts`, `recipes.ts`, `shops.ts`):**
  - Added 2+ new equipment items per visible slot (12 new gear pieces + 4 new accessories: Pager, Walkman, Puka Shells, Keyring variants) with strong Static/Cringe/A/C resistances and elemental weapons.
  - Added second shop `electronics_counter` (**RadioShack & Basement Surplus**), unlocked when `video_rental` opens.
  - Added new Tier 1/2 consumables, 3 new combat items, 2 universal combat recipes, and 3 **Tier 3 class recipes** (`Triple-Decker Clearance Melt`, `Backroom Neon Long Island`, `Overclocked 9-Volt Surge Elixir`) unlocked by each class's Level 2 skill.
- **Exact Cap-Only Overdrink Rule (`src/engine/organs.ts`):**
  - Overdrinking is now allowed **only when `current liver === maxLiver`** (at cap); drinking a booze that would overshoot cap while below cap is rejected. Displayed Liver clamps cleanly to `maxLiver + 1` (`getDisplayedLiver`).
- **Tests & Balance:**
  - Extended `tests/content_integrity.test.ts`, `tests/leveling.test.ts` (L6 passives + v1->v2 migration), `tests/organs.test.ts` (cap-only overdrink + Fake ID clamp), `tests/e2e_features.test.ts` (Tier 3 crafting + L5 Organ Upgrade + campaign end), and `tests/simulation.test.ts`.
  - **Verification:** `npm test` (**9 test files, 46/46 tests passing**) and `npm run build` pass cleanly.

### Milestone 6: Bespoke Zones 4–6 SVG Art, UI Polish, Boss Prep Gates & 3–4 Day Pacing
- **Bespoke Wobbly-Ink SVG Art (`src/ui/art/`):**
  - Replaced every placeholder with unique hand-drawn `#wobbly-ink` SVG doodles in `monstersSvg.ts`: all 9 new regular monsters (`vhs_wraith`, `crt_golem`, `battery_hoarder`, `joystick_lurker`, `token_goblin`, `laser_tryhard`, `vent_specter`, `animatronic_santa`, `stock_clerk`), all 3 larger & more detailed bosses (`late_fee_lich`, `arcade_high_score_king`, `thermostat_warden` on an expanded `156x172` boss canvas), plus 3 new Directory zone icons (`video_rental`, `the_arcade`, `clearance_basement`) and a lava-lamp teaser icon (`novelty_wing`).
  - Added unique paper-doll Hero SVG layers in `heroSvg.ts` for all 12 new visible Zone 4–6 equipment items (`demo_headset`, `fleece_beanie`, `fryer_skimmer`, `degaussing_wand`, `laser_phaser`, `space_heater`, `crt_buckler`, `strategy_guide`, `arcade_windbreaker`, `down_parka`, `cargo_pants`, `thermal_pants`).
- **UI Polish (`src/ui/`):**
  - **Directory Map:** Displays all 6 playable zones with boss prep requirement callouts plus a locked **Zone 7: The Back-Corner Novelty Wing ("COMING SOON")** teaser card.
  - **Level 5 Organ Upgrade Screen:** Dedicated 3-card one-time choice screen for *The Propped-Open Service Corridor* (`10 → 13` cap previews); sidebar and mobile sticky strip display upgraded caps (`0/13`) with `+3` badges.
  - **Shop Tab:** Highlights the unlocked **RadioShack & Basement Surplus** restock counter once Video Rental opens.
  - **End-of-Campaign Summary Screen:** Displays full run receipt (Shopper, Class & Level, In-Game Days, Total Minutes, Quarters, Organ Upgrade, Companion Weight, Quests Cleared, *"To be continued at the Novelty Wing..."*, and a prominent **"Start a New Run"** button) upon completing *Thaw the Thermostat*.
- **Boss Prep Gates & Multi-Day Pacing Retune (`src/engine/adventure.ts`, `src/content/`):**
  - Added data-driven `QuestDef.bossRequirement` + `checkBossRequirement` requiring both a zone non-combat key item (`rewind_override_key`, `vip_arcade_token`, `thermostat_prybar`) and elemental resistance (`+2 Static` for Late-Fee Lich, `+2 Cringe` for A.S.S., `+4 A/C` for Thermostat Warden). Missing key items automatically surface a key-granting non-combat once progress is full so runs can never soft-lock.
  - Retuned Zones 4–6 quest targets so optimized 3-class simulation bots finish Zones 1–6 in **3 in-game days (~275–281 Minutes)** while preserving snappy Day-1 onboarding and >= 70% fresh Level-1 Wishing Fountain win rates.
- **Verification:** `npm test` (**9 test files, 47/47 tests passing**) and `npm run build` (`tsc --noEmit && vite build`) pass cleanly.

### Milestone 7: Rebalance Zones 4–6 (Multi-Step Quests, No Difficulty Cliff & Casual Bot)
- **Multi-Step Zone 4–6 Quests (`src/content/quests.ts`, `src/content/types.ts`, `src/engine/adventure.ts`, `src/ui/`):**
  - Replaced inflated grind counters (`68 / 82 / 88`) with tight **15 / 18 / 20** objectives (`Rewind the Cursed Tape`, `Beat the High Score`, `Thaw the Thermostat`).
  - Added multi-step structure displayed in both Directory cards and the Active Quest panel: **Step 1** zone hazards (with `+3` non-combat shortcuts), **Step 2** collect **3 quest pieces** (`requiredItemCount: 3`: 3 Rewind Override Tapes / 3 Golden VIP Tokens / 3 Heated Lockbox Keys) + elemental resistance prep (`+2 Static`, `+2 Cringe`, `+4 A/C`), **Step 3** defeat the zone boss.
- **Difficulty Curve & Elemental Visibility (`src/engine/combat.ts`, `src/content/monsters.ts`, `src/content/items.ts`):**
  - Added `'occult'` weaponKind scaling with Edge for Goth class weapons (`cheap_wallet_chain`, `spiked_wallet_chain`, `crt_degaussing_wand`), switched `crt_degaussing_wand` to Neutral and `overclocked_laser_phaser` to Perfume so basic attacks are never self-resisted in Zones 4–6.
  - Added a `50%` pre-resistance physical mitigation floor (`max(ceil(effAtk * 0.5), effAtk - floor(guts * 0.4) - floor(armor * 0.6))`) so Elemental Resistance always visibly reduces incoming elemental hits (e.g. Basement Santa hits drop from `21.0` dmg at `0 Res` to `6.0` dmg at `+8 A/C Res`).
  - Added shirt & pants drop chances to Zones 2–4 monsters and boosted Zone 4–6 resistance/weapon drop rates (`18–24%`) so drop-only players gear up naturally.
  - Retuned Zones 4–6 monster HP/ATK/DEF so bare starter-gear Level 5 Security wins **51.1%** of regular Arcade fights (eliminating the 0/10 cliff) while reasonably geared characters win **91–100%** across Zones 4–6 and fresh Level-1 Wishing Fountain stays **>= 70%** per class.
- **3-Day Optimal Pacing & Casual Drop-Only Simulation (`tests/simulation.test.ts`):**
  - Balanced XP/substat pacing and non-GDD filler consumable yields so **Optimal** bots finish Zones 1–6 in **3 days (median 210–216 Minutes)** across all 3 classes (5 seeds each), and **Casual drop-only** bots (no shop purchases, naive drops & consumables, basic attacks + Level 1 skill only) finish all 6 quests in **3–4 days (median 3 days, 208–220 Minutes)** — well under the `<= 10` day target.
- **Verification:** `npm test` (**9 test files, 53/53 tests passing**) and `npm run build` (`tsc --noEmit && vite build`) pass cleanly.

### Milestone 8 (Pass A): Migration v3, Non-Combat Pity, Villain Scrub/Clues, Bestiary, Overlay Queue & `?dev=1` Jump
- **Save Schema v3 & Per-Field Migration (`src/engine/state.ts`, `tests/migration_v3.test.ts`, `tests/fixtures.ts`):**
  - Bumped `SAVE_VERSION` to `3` and added `seenMonsterIds`, `defeatedCounts`, `pityCounters`, `lastNonCombatByZone`, `caseFileEntries`, and `muted` to `GameState`.
  - `migrateState` backfills every missing field individually (regardless of save version), preserves mid-combat and mid-non-combat saves, and marks the active combat enemy as seen when migrating a mid-combat v2 save (verified against the live v2 mid-combat fixture).
- **Non-Combats, Pity Counter & Anti-Repeat (`src/engine/adventure.ts`, `src/content/noncombats.ts`, `src/content/zones.ts`):**
  - Added 12 new non-combats (2 per zone → **4 per zone**, and **5 in The Arcade** including the Level 5 Service Corridor) with stat checks, companion moments, buffs, and mystery clues.
  - Added KoL-style per-zone pity counter (`pityThreshold = clamp(ceil(targetProgress / 3), 2, 6)` → Fountain 2, Food Court 4, Dept Store 4, Video Rental 5, Arcade 6, Basement 6) and strict `startAdventure` priority: **boss spawn → priority L5 NC → key fallback → pity → normal 15% NC roll → combat**.
  - Prevented back-to-back duplicate non-combats per zone (repeating only when 1 eligible NC exists; skipping pity if no NCs are eligible).
  - **Quest progress rule (unchanged):** Non-combats do **not** automatically grant quest progress on trigger; individual choices explicitly specify their progress (`+1` to `+3` for shortcut/objective choices, `0` for pure loot/heal/buff choices). Quest `targetProgress` values (`6/10/12/15/18/20`) were not modified.
  - **90-Run Casual Non-Combat Telemetry (30 seeds × 3 classes):** Early-NC runs rose from `38% / 66% / 70% / 68% / 100% / 78%` to **`100%` across all 6 zones**; NC share is **`34.3% / 23.3% / 26.1% / 24.1% / 23.0% / 22.8%`** (all within the `15–35%` band).
  - **Bot Pacing (Before → After, 5 seeds/class):** Optimal `3d (210–216m)` → `3d (221–226m)` (+8–14m, 0.0d drift); Casual `3d (208–220m)` → `3d (224–234m)` (+13–17m, 0.0d median drift).
- **Villain Mystery Scrub & Clue Items (`src/content/`, `src/ui/`, `tests/name_leak.test.ts`):**
  - Scrubbed all player-facing occurrences of the villain's name across items, monsters, zones, quests, creation screen, and end-of-campaign screen; updated end-of-campaign teaser to *"Someone upstairs is still making a wish."*
  - Added 6 mystery clue items (`clue_frosted_hair_gel`, `clue_cracked_puka_shell`, `clue_lost_jacket`, `clue_security_monitor_still`, `clue_scratched_mk2_rubbing`, `clue_frosty_surge_can`) awarded on quest completion and recorded into `state.caseFileEntries`.
  - Added automated name-leak test scanning `CONTENT`, `src/**/*.ts`, and `index.html`.
- **NEW-Monster Cards & Mall Directory of Horrors (`src/engine/combat.ts`, `src/ui/renderCenter.ts`, `tests/bestiary_and_new_cards.test.ts`):**
  - First sighting of any monster sets `isNewMonster: true`, logs it in `seenMonsterIds`, and presents a **NEW!** monster card (doodle, description, element, data-driven practical hint via `getMonsterPracticalHint`). Victories increment `defeatedCounts`.
  - Added **Case File** and **Mall Directory of Horrors (Bestiary)** sections in the Info Desk tab (seen monsters show doodle, element, description, hint, defeated count; unseen show as `???`).
- **Overlay Queue, Modal Input Capture & `?dev=1` Jump (`src/ui/overlayQueue.ts`, `src/ui/app.ts`, `src/engine/state.ts`, `tests/overlay_and_dev_jump.test.ts`):**
  - Added single ordered `OverlayQueue` (`new_monster` at fight start; post-win: `level_up` → `quest_turn_in` → `campaign_complete`, shown one at a time).
  - Modal input capture blocks all combat (`1`–`5`) and `Space` Adventure Again shortcuts while any overlay or confirmation dialog is open; `Space`/`Enter`/`Escape` closes only the active overlay.
  - Added hidden `?dev=1` late-game jump (`createDevLateGameState`) loading Level 6 with Zones 1–6 unlocked, 5 clues filed, and The Lockbox Thermostat Warden ready to spawn on the next Basement adventure.
- **Verification:** `npm test` (**13 test files, 68/68 tests passing**), `npm run build` (`tsc --noEmit && vite build`), and engine DOM-independence check all pass cleanly.

### Milestone 8 (Pass B): Story & Desk NPC, Level-Up Celebration & Buff/Skill/Consumable Legibility
- **Part 1 — Info Desk NPC, Quest Story Scenes & Case File Journal (`src/content/quests.ts`, `src/ui/art/npcSvg.ts`, `src/ui/overlayQueue.ts`, `src/ui/renderCenter.ts`, `src/ui/renderCreation.ts`, `tests/story_and_casefile.test.ts`):**
  - Introduced **Marlene Novak** (`MARLENE — INFO DESK (EST. 1991)`, catchphrase *"Forms first, panic later."*) with a bespoke hand-drawn `#wobbly-ink` SVG portrait (`renderInfoDeskClerkSvg`).
  - Gave all 6 quests a specific named mall person with a concrete 1997 problem (**Toby Alvarez**, **Denise Kowalski**, **Arthur Pendelton**, **Devon Morales**, **Keiko Tanaka**, **Carlotta Reyes**), a multi-line **offer scene** routed through `OverlayQueue` (`quest_offer`), and a **turn-in payoff scene** (`quest_turn_in`) that logs both scenes and the mystery clue into the re-readable **Case File** journal in the Info Desk tab.
  - Added the trapped-inside throughline and Marlene's portrait card to the character creation screen; automatically queues the opening **Clear the Drain** desk offer scene on Day 1.
- **Part 3 — Level-Up Celebration, WebAudio Jingle & Sidebar XP Bar (`src/engine/leveling.ts`, `src/ui/audio.ts`, `src/ui/overlayQueue.ts`, `src/ui/renderSidebar.ts`, `src/ui/styles.css`, `tests/levelup_celebration.test.ts`):**
  - Built a full-screen level-up celebration modal with a hand-drawn **LEVEL UP!** SVG burst stamp, animated receipt/quarter/ticket confetti, bouncing hero paper-doll SVG, side-by-side **Old → New** stats (`Max HP`, `Max MP`, `Guts`, `Edge`, `Hustle`), unlocked skill formulas + *"Try it:"* hints, and a calm `@media (prefers-reduced-motion: reduce)` fallback.
  - Added a pure-code WebAudio arpeggio/cash-register jingle (`playLevelUpJingle`) with a persisted **Sound: ON / MUTED** toggle in both the sidebar and level-up modal.
  - Added `getLevelXpProgress` and a clear **XP to Next Level** bar in the sidebar (plus compact XP pill in the mobile status strip).
- **Part 4 — Buff, Skill & Consumable Legibility (`src/engine/combat.ts`, `src/ui/renderCenter.ts`, `src/ui/renderRightPane.ts`, `src/ui/overlayQueue.ts`, `src/ui/app.ts`, `tests/legibility_ui.test.ts`):**
  - **Buffs:** Every active buff in the right pane now displays its plain-text stat modifiers inline (not hidden in `title`) and opens a tap-dismissable detail popover (`inspect-buff`) capturing modal keyboard input.
  - **Skills Tab:** Added a dedicated **[Skills]** tab listing all skills for the player's class (locked skills greyed out and labelled `"Unlocks at Level N"`), MP cost, flavor line, and live plain-number formulas generated directly from engine data (`describeSkillFormula`).
  - **Combat Skills & Items:** Combat skill buttons display MP cost + a one-line effect (`describeSkillOneLiner`) alongside an **`ⓘ`** button (`inspect-skill`) for full formula popovers; combat items in `[4] Item` display their one-line effect (`describeCombatItemOneLiner`) plus an **`ⓘ`** button (`inspect-item`).
  - **Consumables:** Inventory (and Kiosk Shop) consumables clearly display Minutes range, organ cost (`Cost: N Stomach/Liver/Jitters`), HP/MP heal, and a dedicated callout box showing the exact buff name, duration, and stat modifiers granted.
- **Verification:** `npm test` (**16 test files, 79/79 tests passing**), `npm run build` (`tsc --noEmit && vite build`), villain name-leak test, and engine DOM-independence check all pass cleanly.
- **Pass B Polish & Fixes (`3d3ab09`):** Fixed level-up whole-level stat snapshots (`levelStartStats`), added full HP/MP restore on level-up, introduced permanent class-flavored **Mall Perks** at Levels 3 & 5, formatted equal consumable Minute ranges as `+1 Min`, and deduplicated stat-list buff descriptions in detail popovers (**82/82 tests**).

### Milestone 9 (Pass A): Level Cap 10, Save v4, L7/L9 Perks, L8 Skills, Zones 7–8 & Dev Jump (a)
- **Part A1 — Level Cap 10, Save v4 Migration, L7/L9 Mall Perks & L8 Skills (`src/engine/state.ts`, `src/engine/leveling.ts`, `src/engine/combat.ts`, `src/content/skills.ts`, `src/ui/renderCenter.ts`, `src/ui/app.ts`, `tests/l8_skills.test.ts`):**
  - Raised `CAMPAIGN_MAX_LEVEL = 10` and `SAVE_VERSION = 4` with per-field migration and Zone-6 checkpoint continuity (unlocks `novelty_wing` and activates Quest 7 when loading a completed Zone-6 v3 save without losing progress).
  - Added 6 permanent Level 7 & Level 9 class-flavored **Mall Perks** (`Walkie-Talkie Shoulder Mic`, `Three-Wheeled Patrol Cart Keys`, `Tower Records Listening Booth Pass`, `Velvet Choker of Perpetual Indifference`, `Food-Court Tip Jar Intuition`, `Back-Door Delivery Manifesto`) and verified visible whole-level stat gains + full HP/MP restore across Levels **2–10** for all 3 classes.
  - Implemented all 3 Level 8 GDD skills: **Mall Walker Pace** (Security buff: `+5%` Non-Combats, `+25` Init for 10m via `castBuffSkill` + Skills tab Cast button), **Blast Bad Muzak** (Goth buff: `+5%` Combats, `+20%` Spell Dmg for 10m), and **Flash a Fake Badge** (Hustler dual-use combat skill: up to 3/day 0-Minute free skips vs normal monsters refunding the 1 Minute, or staggers Bosses with 1-round Stun + Marked). Mapped extra combat skill shortcuts to keys `6` & `7`.
- **Part A2 — Zones 7 & 8 Content, Marlene Quests & Clues #7–8, 8 Non-Combats, Gear, Shop, SVG Art & v4 Checkpoint Test (`src/content/`, `src/ui/art/`, `tests/migration_v4.test.ts`):**
  - Added **Zone 7: The Back-Corner Novelty Wing** (Lvl 7, Cringe — `Sentient JNCO Jeans`, `Bumper-Sticker Zealot`, `Incense Elemental`, Boss: `The Waxen Lava-Lamp Hierophant`), Quest 7 **Banish the Lava Lamp Cult** with **Mitch Callahan**, Marlene offer/turn-in scenes, **Clue #7** (`UV-Stamped Novelty Receipt`), and 4 non-combats.
  - Added **Zone 8: Service Corridors & Loading Dock** (Lvl 8, Grease / Perfume — `Dumpster Raccoon`, `Rogue Forklift`, `Off-Brand Cologne Smuggler`, Boss: `The Loading-Dock Pallet King`), Quest 8 **Crack the Contraband Ring** with **Gloria Vance**, Marlene offer/turn-in scenes, **Clue #8** (`Midnight Surge Freight Manifest`), and 4 non-combats.
  - Added 11 visible-slot gear upgrades, 2 accessories, 3 late-game consumables, 2 combat items, and the **Novelty Back-Counter & Dock Surplus** shop (`novelty_surplus`).
  - Hand-drew distinct `#wobbly-ink` SVG doodles for all 8 new monsters (with enlarged 156×172 canvases for both bosses), Zone 8 & Escalator Tower icons, and paper-doll hero layers for all 11 new visible gear items.
  - Added `tests/migration_v4.test.ts` verifying v3 Zone-6 checkpoint saves continue smoothly into Zone 7.
- **Part A3 — `?dev=1` Jump (a) & Zones 1–8 Simulation (`src/engine/state.ts`, `src/ui/`, `tests/overlay_and_dev_jump.test.ts`, `tests/simulation.test.ts`):**
  - Added `createDevZone7State` (`[Dev: Jump to Zone 7 (L6)]` when `?dev=1`) loading Level 6 at the start of Zone 7 with Zones 1–6 cleared, 6 Case File clues, and Quest 7 active.
  - Extended headless simulation & 90-run casual NC telemetry across **Zones 1–8**:
    - Optimal Z1–8: **3d (270–274m)**, Casual Z1–8: **4d (273–285m)**.
    - 90-run NC telemetry: `100%` early-NC across all 8 zones; NC share `20.8%` (`novelty_wing`) and `20.2%` (`service_corridors`)—all inside `15–35%`.
    - Full Zones 7–10 combat difficulty tuning (85–97% Optimal / 70–92% Casual) will be finalized alongside Zones 9–10 and L10 skills in Pass B.
- **Verification:** `npm test` (**18 test files, 87/87 tests passing**), `npm run build` (`tsc --noEmit && vite build`), villain name-leak test (3/3), and engine DOM-independence check (0 matches) all pass cleanly.

### Milestone 9 (Pass B): Full 10-Zone Campaign, L10 Skills, Escalator Tower, Staged Reveal, 3-Phase Final Boss, Closing-Time Ending & Full Balance
- **Part B1 — Level 10 Class Skills & Quest-Offer Ordering Fix (`790d345`):**
  - Implemented all 3 Level 10 class finishers in `src/content/skills.ts` & `src/engine/combat.ts`: **Citizen's Arrest** (Security: Guts melee finisher, `2x` vs Stunned or Cited), **Backroom Void** (Goth: heavy Edge spell that ignores Elemental Resistance), and **Liquidation Sale** (Hustler: Hustle ranged burst dealing bonus damage per active buff, up to 3 buffs, plus bonus Quarters on hit).
  - Fixed overlay ordering so Marlene's quest offer always triggers on zone/quest unlock (and before the first encounter in a zone), never after a **NEW!** monster card (`tests/l10_skills_and_order.test.ts`).
- **Part B2 — Zone 9: The Escalator Tower & 5 Elemental Security Shutters (`f576886`):**
  - Added **Zone 9 (`escalator_tower`, Lvl 9)** with 5 mixed-element monsters (`Escalator Step-Gear Gremlin`, `Atrium Skylight Draft`, `Rubber-Handrail Static Shock`, `Penthouse Diffuser Sentry`, `Velvet-Rope VIP Bouncer`), bespoke `#wobbly-ink` SVG doodles, Quest 9 **Climb the Tower** with **Ray Delgado**, Marlene offer/turn-in scenes, and **Clue #9** (`Signed 1997 Office Lease`).
  - Added 5 elemental **Security Shutter** puzzle non-combats (`Grease`, `A/C`, `Static`, `Perfume`, `Cringe`) solvable via `+5` matching Elemental Resistance OR a consumable counter-item, with a fallback hint choice that guarantees no softlock (`tests/shutters_no_softlock.test.ts`).
- **Part B3 — Zone 10: Locked Management Office, Staged Reveal & 3-Phase Final Boss (`9834ac9`):**
  - Isolated all reveal-only copy and the villain's name inside `src/content/reveal.ts` (`CONTENT.reveal`).
  - Built the 4-beat staged `reveal_scene` overlay inside the Locked Management Office calling back every collected Case File clue (#1–#9) plus Marlene's closing beat, followed by the bespoke-SVG 3-phase final boss (`the_wisher_boss`):
    - **Phase 1:** Cycles through all 5 elements every 2 rounds (telegraphed in combat).
    - **Phase 2:** Telegraphed **MK II Combo** (cancelled by Stun; Run Away locked).
    - **Phase 3:** One-time Surge heal (`+25%` Max HP) and escalated damage; losing triggers a custom taunt + tactical hint (`tests/final_boss_and_reveal.test.ts`).
- **Part B4 — Closing-Time Ending & Pre-Office Spoiler Isolation (`af10af2`):**
  - Built the full closing-time ending screen (`campaign_complete` on completing `dethrone_the_wisher`): shattered silver dollar doodle, PA announcement (*"Attention shoppers, the mall is now closing."*), individual epilogues for all 9 helped mall NPCs plus Marlene Novak, full run stats receipt, *"Rewind Booth (coming soon)"* teaser, and a working **"Start a New Run"** flow with confirmation dialog.
  - Updated `tests/name_leak.test.ts` so `/brad|sterling/i` is permitted **only** in `src/content/reveal.ts` (`CONTENT.reveal`) and added a Level 9 Pre-Office render test verifying zero spoilers appear anywhere in UI render output before the Management Office reveal.
- **Part B5 — `?dev=1` Jump (b) & Honest Zones 7–10 Balance / Full-Campaign Pacing (`114818b`, `7261a8d`):**
  - Added `createDevOfficeDoorState` (`[Dev: Jump to Office (L10)]` when `?dev=1`): Level 10, all 5 shutters open, 9 clues filed, standing outside the Management Office with `revealSeen = false`.
  - Fixed a real late-game player trap (`incense_censer_chain` changed to Neutral so Goth isn't double-walled against Static enemies in Zone 9), added Level 7+ combat threat (minimum accuracy floor + Heavy Hit trauma leaving Zones 1–6 untouched), and tuned Zones 7–10 monster/item values honestly to all `BRIEF_M9` targets:
    - **Optimal Z1–10 (5 seeds/class, target 5–7d, Z7–9 85–97%):** Security `6d (641m)` Z7 `94%` / Z8 `93%` / Z9 `93%`; Goth `6d (648m)` Z7 `96%` / Z8 `91%` / Z9 `92%`; Hustler `6d (639m)` Z7 `96%` / Z8 `96%` / Z9 `92%`.
    - **Casual Drop-Only Z1–10 (5 seeds/class, target 7–11d, Z7–9 70–92%):** Security `9d (738m)` Z7 `75%` / Z8 `81%` / Z9 `87%`; Goth `10d (765m)` Z7 `84%` / Z8 `76%` / Z9 `78%`; Hustler `8d (658m)` Z7 `86%` / Z8 `89%` / Z9 `91%`.
    - **Final Boss First-Attempt Win Rate (30 trials/class, target 60–90% Optimal / < 50% Casual):** Security `83.3%` Opt / `26.7%` Cas; Goth `60.0%` Opt / `3.3%` Cas; Hustler `86.7%` Opt / `0.0%` Cas.
    - **90-Run Casual NC Telemetry (Zones 1–9):** `100.0%` early-NC across all 9 zones; NC share `21.2%–34.3%` across all 9 zones (Z7 `21.4%`, Z8 `21.4%`, Z9 `24.2%`).
- **Verification:** `npm test` (**21 test files, 100/100 tests passing**), `npm run build` (`tsc --noEmit && vite build`), villain name-leak + Pre-Office spoiler render test (5/5), and engine DOM-independence check (0 matches) all pass cleanly.
- **Final Boss & L10 Skill Rebalance (`c5d740d`, `178a295`, `7228e13`):**
  - **Un-skippable Boss Phases:** Clamped all damage sources at Phase 2 (`67%` HP) and Phase 3 (`34%` HP) floors in `src/engine/combat.ts` (`applyDamageToEnemy`), advancing at most one phase per round so Phase 2 (MK II Combo) and Phase 3 (one-time Surge heal + Surge Overdrive) always play.
  - **L10 Skill Rebalance & Max-MP Cost Scaling:** Added `mpCostPctMaxMp` (`getSkillMpCost`) across engine and UI so `Citizen's Arrest` (`12 + 20% Max MP`), `Backroom Void` (`18 + 26% Max MP`, capped dual-element bonus vs cycling final boss, still one-shots normal mobs + 50% overkill refund), and `Liquidation Sale` (`12 + 20% Max MP`) are real tactical decisions; added 1-round Stun to `Shattered Blacklight Tube` so every class can interrupt Phase 2's telegraphed MK II Combo.
  - **Viable Retries for Casual Players:** Added `finalBossLosses` to `GameState` (with migration backfill): losing to the final boss triggers Marlene handing over 2 Security First-Aid Kits + 1 Shattered Blacklight Tube and stacks a **Rattled** debuff (`-8%` Boss HP/ATK & reduced combo pressure per retry, up to 5 stacks, zero effect on Attempt #1).
  - **Dev Jump (b) Alignment & 30-Seed Real-Campaign Boss Verification:** Matched `createDevOfficeDoorState` to real full-campaign optimal Office-door snapshots and measured 30 real full-campaign seeds/class (`tests/simulation.test.ts`, with `safetyRounds < 45` preserved):
    - **Final Boss (30 real seeds/class, 1st attempt):** Security `80.0%` Opt (`med 15r`, min 9 / max 19) / `40.0%` Cas; Goth `86.7%` Opt (`med 8r`, min 6 / max 13) / `6.7%` Cas; Hustler `83.3%` Opt (`med 10r`, min 9 / max 14) / `10.0%` Cas — 100% of wins experience Phase 2 and Phase 3 + Surge heal.
    - **Full-Campaign Pacing (Z1–10, 5 seeds/class):** Optimal `6d` all 3 classes (Z7–9 `91%–97%`); Casual Security `9d` (`70%–83%`), Casual Goth `8d` (`79%–86%`), Casual Hustler `7d` (`86%–91%`).
    - **Verification:** `npm test` (**21 test files, 101/101 tests passing**) and `npm run build` pass cleanly.

## Visual Pass (2026-11-29, Claude, src/ui only)

The owner approved Claude editing `src/ui` directly for this pass. No engine, content or balance changes.

1. **Sticky combat dock:** Actions and the item tray stay pinned to the bottom of the viewport. Before, they sat below the fold in boss fights at 1360x860 and about 1700px down on phones. Root cause: `overflow-x: hidden` on `html, body` made `<body>` a scroll container, which also silently broke the sticky mobile status strip. It is now `overflow-x: clip`.
2. **Compact NEW-monster banner:** After round 1 it shrinks to a one-line tip.
3. **Hit feedback:** Floating damage and heal numbers plus a one-shot shake. They fire only on renders where HP actually changed (`app.ts` `applyCombatFeedback`) and respect `prefers-reduced-motion`.
4. **Player HP/MP meters in combat:** Any HP bar at or below 25% gets magenta/ink hazard stripes in the sidebar and in combat. I used stripes instead of recoloring because the GDD fixes HP as magenta everywhere. The mobile HP pill keeps its solid-magenta low-HP alarm.
5. **Final-boss phase ticks:** Marks at 67% and 34% on the boss HP bar, mirroring the engine's phase ratios.
6. **Arcade boss art fix:** `BIG_BOSS_KEYS` listed `arcade_high_score_king`, but the visual key is `high_score_king`, so the boss was clipped on the small canvas. The marquee text was also fitted to its sign.
7. **Color-coded combat log:** Your actions get a teal rule, enemy hits a magenta rule, phase/element shifts a yellow band, and crits are bold (`classifyCombatLogLine`).
8. **Result card:** A rubber-stamp VICTORY / BEATEN UP / ESCAPED, a knocked-over monster doodle, and reward chips (+XP, +Q, items with icons). The chips are computed from a UI-only baseline taken when the encounter starts. Non-combat results get reward chips too.
9. **Mobile:**
   - Keyboard hints are hidden at 960px and below, and key badges are hidden on touch devices.
   - The HP/MP pills show fill meters.
   - A new encounter or result scrolls in under the sticky strip.
   - Hero and monster sit side by side.
   - The dock is compact, with 2 skills per row; formulas stay behind ⓘ.
10. **Item and slot icons:** A glyph per item type (gear slot, Food/Booze/Buzz, combat, ingredient, quest) in Inventory, Shop, Craft and Info Desk rows. Empty equipment slots show a ghosted, dashed outline.
11. **Also fixed:** `.tag` now sets ink text explicitly. The "Grease" element tag in the dark combat header used to render yellow on yellow.

Verification: `npm test` (22 files, 108 tests, including the new `tests/visual_pass.test.ts`) and `npm run build` pass. The name-leak grep returns only `reveal.ts`. Browser check at 1360x860 and 375x812: Fountain, Arcade and final-boss combat, result cards, Inventory, the mobile directory, the Shop/Craft/Info Desk rows, the item tray in the dock, and a modal over the dock.

## How to Play

1. **Create a Shopper:** Pick a name and choose **Security** (Guts / Tank / Food), **Goth** (Edge / Static & Bleed spells / Buzz), or **Hustler** (Hustle / Ranged Crit, Blind & Loot / Booze). You start with a starter weapon equipped, 2 Band-Aids, a class consumable, 40 Minutes, 20 Quarters, and **Clear the Drain** already active.
2. **Explore the Mall Directory:** Click **Adventure (1m)** in **The Wishing Fountain** (Lvl 1) to fight monsters or trigger multi-choice Non-Combats. Adopt the **Feral Mall Pigeon** in *"The Coin-Fountain Standoff"* (or receive it on finishing Clear the Drain) for scaling `+Item Drops`.
3. **Combat Controls:** Click buttons or press keyboard shortcuts: `1` Attack, `2`–`3` Class Skills, `4` Combat Item tray, `5` Run Away, and `Space` to Adventure Again after a fight.
4. **Recover & Optimize Your Day:** Spend 1 Minute to **Sit on the Fountain Rim** if hurt, buy gear/consumables with Quarters at the **Kiosk Shop**, equip gear in **Inventory** (updates your paper-doll SVG live), and eat **Food** (Stomach 10), chug **Buzz** (Jitters 10), or drink **Booze** (Liver 10) for extra Minutes and Minute-counted buffs.
5. **Nightcap & Rollover:** At 10/10 Liver you may drink one final high-yield **Nightcap** booze to gain its Minutes, which triggers **86'd / Passed Out in the Ball Pit** until rollover. Click **`[Dev: Next Day >>]`** in the right pane to simulate daily rollover (resets Minutes to 40, organs to 0/0/0, HP/MP to full).
6. **Beat the Vertical Slice:** Reach Level 2 (unlocking Tier 2 class crafting), complete **Clear the Drain** to open **The Food Court** (Grease zone), defeat **The Sample Cartel Don** boss to open the **Department Store Ground Floor** (Perfume zone), and finish **Survive the Spritzer Gauntlet**!

## Known Issues & Limitations (Current Build: Full Campaign Zones 1–10 / M9 Complete)

- **Campaign Progress (Level 10 Cap / Zones 1–10 Complete):** Full 10-zone campaign is playable start-to-finish (Zones 1–9 + Zone 10 Locked Management Office reveal, 3-phase final boss, closing-time epilogue, and confirmed New Run reset). The **Rewind Booth** New Game+ / Ascension loop is teased as *"Coming soon"*.
- **Companions:** **Feral Mall Pigeon** is unlockable and active; the other 4 GDD companions exist in the content registry as data only.
- **Local Persistence Only:** Game state auto-saves to browser `localStorage` (`anchor_store_97_save_v1`, save schema `version: 4`, auto-migrating `v1`/`v2`/`v3` saves incl. Zone-6 checkpoints and backfilling missing fields individually) with a manual `[Dev: Next Day >>]` rollover button and hidden `?dev=1` jumps (Zone 7 L6 and Management Office L10).

## Design Decisions (Where GDD Was Silent)

1. **Level 5 Organ Upgrade Placement (Milestone 5):** The GDD places the Level 5 Organ Upgrade side quest in the Service Corridors (Zone 8), which is not built yet. Decision: at Level 5, a priority one-time non-combat in **The Arcade & Neon Carpet** (`propped_service_door` — *"The Propped-Open Service Corridor"*) reveals an ajar Service Corridor door offering the exact one-time choice of **Stretch-Waist Khakis** (`+3` Max Stomach), **Laminated Fake ID** (`+3` Max Liver), or **Cracked Surge Cooler** (`+3` Max Jitters).
2. **Exact Cap-Only Overdrink Rule (Milestone 5):** Per Milestone 5 spec, an overdrink (Nightcap of any size) is permitted **only when `current liver === maxLiver`** (e.g., 10/10, or 13/13 after Laminated Fake ID). Overshooting cap while below cap (such as drinking size 3 at 8/10) is rejected. The Liver meter clamps to `maxLiver + 1` (`11/10` or `14/13`) once overdrunk and locks adventuring until rollover.
3. **Substat-to-Stat Scaling:** Starting characters begin at `6` prime / `4` off-stats (`0` substats). Base stat points scale as `startingBase + floor(sqrt(substats))`, aligning smoothly with `(L - 1)^2 * 10` level thresholds (~3 base stat gain per level).
4. **Substat Distribution on Monster Kill:** Split 50% to the player's prime stat (rounded up) and 25% to each off-stat.
5. **Critical Hits, Weapon Scaling & Monster Retaliation:** Player crit chance is `clamp(5 + floor(hustle * 0.5) + critBonus, 0, 95)` for `2x` base damage (always hits). Melee weapons scale with Guts, ranged weapons with Hustle, and occult weapons (wallet chains & CRT wands) with Edge. Monster hit chance uses player Hustle as defense (`-20%` when Blinded); raw damage is mitigated by `floor(guts * 0.4) + floor(armor * 0.6)` with a `50%` pre-resistance floor so Elemental Resistance always makes a clear, visible difference.
6. **Status Effect Durations & Limits:** `Cited` (-25% monster Atk & Def) and `Spritz & Swipe`'s -15% Def shred last the rest of combat without stacking; `Spritz & Swipe` steals loot once per combat; `Marked` (+50% next attack damage) consumes on the next damaging hit; `Bleed` ticks at end of round before enemy retaliation.
7. **Companion Weight Curve:** Active companions gain 1 XP per combat victory (`weight = clamp(1 + floor(xp / 2), 1, 20)`).
8. **Buff Duration Timing:** Buffs count in Minutes (adventures) and tick down by 1 when an adventure concludes; newly granted non-combat buffs start at full duration.
9. **Daytime Recovery & Low-HP Guard:** Sitting on the Fountain Rim costs 1 Minute to restore 50% Max HP (min 12) and 50% Max MP (min 8) and clear Beaten Up; Adventure Again is disabled while Beaten Up (1 HP) to prevent accidental 1-HP loops.
