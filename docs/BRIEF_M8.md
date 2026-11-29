# Milestone 8: Story, Feel and Legibility (playtest feedback)

The owner played the live build and sent six notes. Fix all six. Keep the engine pure (no DOM), keep the content as typed data, keep the existing pacing tests green, and add tests where noted. Bump the save version to 3 with a migration from v2 so existing players keep their progress.

## 1. "Why are we questing? Who cares? Are we helping someone?"
Right now the quests are bare objectives. Give them a reason and people.
- Give the Information Desk a face: one recurring NPC (for example a bored, mildly omniscient desk clerk with a name, a name tag and a catchphrase) who speaks every quest offer and turn-in. Add a small SVG portrait.
- Every quest (all 6) helps a specific named mall person with a concrete, funny, slightly sad problem. Examples of the tone: a kid stuck at the Fountain since 1997 who still wants to go home, Food Court workers whose shift never ends, a video-store clerk whose late fees have reached infinity. Each quest gets:
  - an **offer scene** (2-4 short lines of dialogue) shown when it unlocks,
  - a **turn-in scene** after the boss with a payoff: the person is freed or happier, and gives a reward or a line,
  - one **clue** about who made the wish (see point 2).
- Add a throughline the player cares about from character creation: the player is stuck inside too, and every lock broken brings the mall closer to closing time and the way out. State this on the creation screen and in the first desk scene.
- The Info Desk tab keeps a short "Case File" or journal of the scenes and clues found so far, which can be re-read.

## 2. The villain must be a mystery until the final reveal
Brad Sterling is the final boss in GDD zones 9-10, which aren't built yet. Until then, the player must **not** learn his name.
- Remove "Brad" and "Sterling" from all player-facing text: zones, items (the puka shell necklace says "Brad Sterling wears three of these"), monsters (the Thermostat Warden), quests, creation screen, end-of-campaign screen (renderCenter.ts line ~345), log messages.
- Call him something vague instead: "whoever made the wish", "Management", "the Locked Management Office", "the Wisher".
- Seed clues across zones 1-6 that pay off at the reveal without giving it away: frosted-tip hair gel found in the fountain, a puka shell, a top Mortal Kombat II score of 9,999,999 with the initials scratched out, a Surge can, a lost-and-found jacket from a 22-year-old, a security monitor glimpsed upstairs. Each quest turn-in adds one clue to the Case File.
- The end-of-campaign screen (after zone 6) should tease: "Someone upstairs is still making a wish." No name.
- Add a test: scan every player-facing string in `src/content/**` and the UI templates for `/brad|sterling/i` and fail if any appear. (Keep the GDD as it is. It's a design doc.)

## 3. "Leveling up is too discreet. It should feel awesome."
- Add a full-screen level-up moment: a big hand-drawn "LEVEL UP!" stamp or SVG burst in the receipt style, a short animation (confetti of receipt scraps, coins or tickets), and a short WebAudio jingle made in code (no audio files). Add a mute toggle and save it.
- Show the old and new values side by side, for example "Max HP 24 → 31" and "Muscle 6 → 8", plus the new skill unlocked at this level with its full description and a "Try it" hint.
- The hero's paper-doll does a little celebration pose or bounce.
- One tap or a key press closes it. Respect `prefers-reduced-motion` with a calmer version that keeps the panel and drops the motion.
- Add a visible XP bar to the next level in the sidebar (substats so far / needed), so a level-up is anticipated.

## 4. "It's not clear what buffs do. Skills aren't clear. Can I read about them in game?"
- **Buffs:** every active buff shows its effects inline as plain text in the right pane, for example "Mall Pretzel Glow: +2 Muscle, +10% Item Drop (7 Minutes)". Don't rely only on the `title` tooltip, which doesn't work on phones. Tapping a buff opens a short detail popover with its flavor text.
- **Skills:** add a **Skills** tab (or a section in a Character view) listing every skill of the player's class:
  - name and unlock level, with locked skills greyed out and labelled "Unlocks at Level N",
  - MP cost,
  - what it does in plain numbers, using the real formulas from the engine (for example "Deals 1.5 × Muscle + 3 Physical damage and Stuns for 1 round"). Generate this from the same data the engine uses so it can't go stale.
  - a flavor line.
- **In combat:** skill buttons show the MP cost and a one-line effect. Tapping or holding a skill name shows the full description (or add a small ⓘ button for that). Items in combat do the same.
- **Consumables:** before eating, drinking or using an item, the inventory shows the Minutes range, the organ cost and the buff it grants with its effects.

## 5. "Non-combats always seem to happen after the quests in the zone are done or close to done. They don't feel random."
Here is what I found in `src/engine/adventure.ts`:
- each zone has only 2 non-combats,
- the base rate is 15% over a quest of about 15 adventures,
- the key-granting non-combat is only *forced* once quest progress is full (the `missingQuestKeyId` branch),
- so most players meet non-combats right at the end of the quest.

Fix it:
- Raise each zone to **at least 4 non-combats**, with distinct flavor and choices that matter (stat checks, trades, a companion moment, lore or a clue).
- Add a KoL-style **pity counter**: track combats in a row since the last non-combat, per zone, and save it. The threshold scales with the quest: `pityThreshold = clamp(ceil(targetProgress / 3), 2, 6)` (Fountain 2, Food Court 4, Dept Store 4, then 5, 6, 6). Once the counter reaches the threshold, the next adventure is guaranteed to be a non-combat.
- **Ordering in `startAdventure`:** boss spawn first, then the priority non-combat (L5 corridor), then the key fallback, then pity, then the normal roll. Pity never pre-empts a boss spawn or the priority non-combat.
- Boss key items can come from their non-combat **at any point** during the quest, not only after progress is full. Keep the zero-softlock fallback: if progress is full and the key is still missing, it is still guaranteed.
- Don't let the same non-combat come up twice in a row in a zone. If only one non-combat is eligible, it may repeat. If none are eligible (all `oncePerRun` used up), pity is skipped and a normal combat happens.
- State clearly in PROGRESS.md whether a non-combat counts toward quest progress (some choices give +3). Don't change that rule silently.
- Add a simulation test (casual bot, 30 seeds × 3 classes). "First half" means quest progress was below 50% at the start of that adventure. For **every** zone, at least one non-combat must appear in the first half in **at least 75%** of runs. The non-combat share of adventures must be **between 15% and 35%** in every zone.
  - Baseline I measured before this milestone (casual bot, 90 runs). Early-NC runs: Fountain 38%, Food Court 66%, Dept Store 70%, Video Rental 68%, Arcade 100%, Basement 78%. NC share: 14–21%.
  - Print the same numbers after your change and report them.

## 6. "Seeing new enemies should give them a short description."
- Track `seenMonsterIds` in the state (migration v3).
- The first time a monster appears, the combat screen shows a "NEW!" card or banner with its name, its doodle, a 1-2 sentence description (the monster data already has `description`), its element, and one practical hint (weak to X, hits hard, etc.).
- Add a **Mall Directory of Horrors** (bestiary) in the Info Desk tab or the Skills tab. It lists the monsters you've seen with their doodle, description, element and zone; unseen ones show as "???". Also track defeated counts.

## Cross-cutting requirements
- **Overlay queue:** a single boss kill can trigger a level-up, a quest turn-in scene, a NEW-monster card and the end-of-campaign screen together. Run every overlay through **one ordered queue** (NEW monster card at fight start; after a win: level-up, then turn-in, then end-of-campaign), showing one at a time.
- **Modals capture input:** while an overlay or popover is open, keyboard shortcuts must not reach the game. Space or Enter closes the overlay and must **not** also fire Adventure Again.
- **Migration v2 → v3:** fill a default for **every** missing field individually, not only when the version number changes (`seenMonsterIds`, `defeatedCounts`, pity counters, last non-combat per zone, case-file entries, mute flag). It must work for saves taken mid-combat and mid-non-combat. When a v2 save is loaded mid-combat, mark the current enemy as seen. Add a test that loads a real v2 mid-combat save fixture. Here is one taken from the live site, to put in `tests/fixtures`:
  `{"version":2,"name":"Online","playerClass":"security","day":1,"minutes":39,"totalMinutesSpent":1,"quarters":20,"level":1,"maxLevel":6,"substats":{"guts":0,"edge":0,"hustle":0},"hp":28,"mp":11,"organs":{"stomach":0,"liver":0,"jitters":0},"organUpgrades":{"stomach":0,"liver":0,"jitters":0},"organUpgradeChosen":null,"passedOut":false,"beatenUp":false,"equipment":{"hat":null,"weapon":"plastic_flashlight","offhand":null,"shirt":null,"pants":null,"acc1":null,"acc2":null,"acc3":null},"inventory":{"mall_nurse_bandage":2,"lukewarm_nugget_cup":1},"learnedSkillIds":["maglite_bonk"],"buffs":[],"unlockedZoneIds":["wishing_fountain"],"completedNonCombatIds":[],"companions":{},"activeCompanionId":null,"quests":{"clear_the_drain":{"questId":"clear_the_drain","status":"active","progress":0,"bossDefeated":false}},"activeCombat":{"zoneId":"wishing_fountain","round":1,"playerWonInitiative":false,"enemy":{"monsterId":"feral_pigeon_mob","name":"Feral Mall Pigeon","hp":10,"maxHp":10,"baseAttack":4,"baseDefense":2,"initiative":5,"element":"neutral","isBoss":false,"stunTurns":0,"cited":false,"blindTurns":0,"marked":false,"bleed":null,"defShredPct":0,"lootStolen":false,"stolenDropItemIds":[]},"log":["Encountered Feral Mall Pigeon!"]},"activeNonCombat":null,"dailyFreeSkipsUsed":0,"rngState":1239102694,"log":[]}`
- **Dev-only jump:** add a hidden dev helper (only when the URL has `?dev=1`) that loads a prepared late-game save, at Level 6 with zones 1–6 unlocked and the Thermostat Warden about to spawn. It's for testing the bosses, the turn-in scenes and the end screen without replaying.

## Anti-gaming rules (strict)
- Do **not** change quest `targetProgress` values (6/10/12/15/18/20), and do **not** loosen any existing test assertion or threshold.
- Non-combats replace some fights, so XP and drops per day go down a little. **Report** the bot pacing before and after (days to finish, total Minutes, win rate for the optimal and casual bots). If it drifts by more than about 1 in-game day, say so. Don't hide it by quietly retuning other numbers.
- If a requirement can't be met honestly, stop and say so in your summary rather than adjusting the test to pass.

## Order of work: two passes
**Pass A (this run):** state and migration v3, part 5 (non-combats), part 6 (bestiary and NEW cards), part 2 (name scrub and clue items, plus the name-leak test), the overlay queue, modal input capture and the `?dev=1` jump. Commit each part. Then stop and summarize. I'll verify, then send Pass B.
**Pass B (next run):** part 1 (story and the desk NPC), part 3 (level-up), part 4 (buff, skill and item legibility).

## Rules
- Work only in `C:\Projects\anchor-store`. Commit to `main` after each numbered part, with clear messages.
- `npm test` and `npm run build` must pass before each commit. Don't run `npm run dev` in the foreground or start servers that never exit.
- It must work at phone width (375px). Popovers and modals must fit and be dismissable with a tap.
- Keep the deadpan 1997 mall tone in all the new writing. Write real dialogue, not placeholders.
- Update `docs/PROGRESS.md`: list what changed under Milestone 8, plus any decisions you made.
- When you finish, reply with a short summary: the commits, the test count, and anything you couldn't do.
