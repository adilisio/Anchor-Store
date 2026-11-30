# Anchor Store: Handoff

Last updated: 2026-11-29 (end of the Milestone 9 session).

## What this is
Anchor Store is a daily-turn browser RPG in the style of Kingdom of Loathing, set in a 1997 mall.
- **Stack:** TypeScript, Vite (vanilla DOM) and Vitest.
- **Design:** `docs/GDD.md` (design), `docs/BRIEF*.md` (one brief per milestone), and `docs/PROGRESS.md` (the builder's change log and design decisions).
- **Live:** https://adilisio.github.io/Anchor-Store/. Any push to `main` deploys it (`.github/workflows/deploy.yml` runs test, build, then Pages).
- **Repo:** https://github.com/adilisio/Anchor-Store (public). Work goes straight onto `main`.

## Who builds it
The owner wants **Gemini Neon to be the builder**. Claude writes the briefs and prompts, verifies the result (tests, build, a browser play-through), and sends failures back to Gemini. Claude doesn't write game code.

Headless invocation, in Bash:
```
cd /c/Projects/anchor-store && timeout 50m "$LOCALAPPDATA/agy/bin/agy.exe" --model gemini-4-neon-high \
  --output-format json --print-timeout 45m --conversation d0fe01ec-adec-44df-93f8-0387e11ed97e -p "$(cat prompt.txt)"
```
- The quota runs out (429 RESOURCE_EXHAUSTED) after about one long pass. The error message gives the reset time. To resume, use the same `--conversation` id; uncommitted work stays in the tree.
- Ask Gemini to commit in small pieces, because the print timeout can cut a run off.

## Code map
- `src/engine/`: pure game logic with no DOM (combat, adventure/NC pity, leveling, state and migrations).
- `src/content/`: typed registries (zones, monsters, items, skills, quests).
  - `reveal.ts` is the **only** file allowed to contain the villain's name. This is enforced by `tests/name_leak.test.ts` and a pre-Office render test.
- `src/ui/`: rendering, `overlayQueue.ts` (one ordered modal queue), `audio.ts` (WebAudio jingle) and SVG art.
- Saves are stored in localStorage under `anchor_store_97_save_v1`, at **save version 4**. Missing fields are migrated one by one, and v1–v3 saves, including the zone-6 checkpoint, still load.
- `?dev=1` adds jump buttons:
  - Zone 7 at Level 6;
  - Office door at Level 10;
  - Level 6 at the Warden;
  - Next Day.
- Run it locally with `npm i`, then `npx vite`, then `npm test` and `npm run build`.

## Status by milestone
- **M1–M7:** zones 1–6, classes, organs, shops, companions (pigeon) and the GitHub Pages deploy. Done and live.
- **M8 (playtest feedback):**
  - Marlene Novak, the Info Desk NPC, with a named person to help in every quest;
  - the villain kept unnamed, with clues and a Case File;
  - a level-up celebration;
  - a Skills tab and buff/item info;
  - NC pity, giving 100% early NCs and a 23–34% share;
  - a NEW-monster card and bestiary.
  
  Done and live.
- **M9 (zones 7–10 + reveal):**
  - Novelty Wing, Service Corridors and Escalator Tower (5 shutter puzzles);
  - the Management Office reveal scene;
  - a 3-phase final boss;
  - the closing-time ending, epilogue and New Run;
  - level cap 10.
  
  **All built and committed through `c5d740d`; see "Open work" for what remains.**

## Final boss: how it was tuned (M9 finish, done)
- **Problem:** in the first build, a Goth player at Level 10 killed the boss in 2 rounds, and phase 3 (his Surge heal) never happened.
- **Fixes, made by Gemini:**
  - `c5d740d`: damage is clamped at each phase threshold, so no phase can be skipped.
  - `178a295`: the Level 10 skills were rebalanced and now scale with Max MP. Retries got easier: each loss leaves Brad "Rattled", and Marlene hands over First-Aid Kits and a Blacklight Tube. The dev jump to the Office now matches a real Level 10 state from the simulation.
  - `7228e13`: a 30-seed test per class, using real full-campaign states at the Office door. `safetyRounds < 45` is still asserted.
  - `bbf36c9`: docs.
- **Measured** (first attempt, 30 seeds per class):

| Class | Optimal win rate | Optimal rounds (median) | Casual win rate |
| :--- | :---: | :---: | :---: |
| Security | 80% | 15 | 40% |
| Goth | 87% | 8 | 7% |
| Hustler | 83% | 10 | 10% |

  Every phase 2 and phase 3 happened in every optimal win.
- **Campaign length:** optimal 6 days for every class; casual 7–9 days, with a worst seed of 11. Zones 7–9 normal-fight win rates: optimal 91–97%, casual 70–91%.
- **Browser check** (dev jump to the Office, playing Goth):
  - With no buff, the player loses after 18 rounds. All 3 phases and the heal happen, and the loss shows a taunt, a hint and Marlene's care package.
  - After casting Blast Bad Muzak first, the player wins in 8 rounds, and the turn-in and the closing-time ending follow. Preparing for the fight matters, which was the design goal.
- **Known rough edge:** a big skill like Backroom Void (85 MP) can be mostly wasted when it lands on a phase threshold. That is the side effect of the clamp: in one test, the third cast did only 13 damage. One option is to refund the unused part or warn when a phase is about to change. It isn't fixed yet; it's a candidate for the next playtest.
- **The test for the Hustler's Liquidation Sale was changed** (+20Q → +15Q per hit, and the damage-difference bound lowered from 45 to 30). This follows the planned L10 nerf; no other test was loosened.

## Session end state (2026-11-29)
- M9 is **complete and live**. `main` is at `bbf36c9` plus this doc, and deploy run 46323957823 succeeded. The live site serves the same bundle as the local build (`index-D82fZIfL.js`).
- `npm test` passes (21 files, 101 tests) and `npm run build` is clean. Only `src/content/reveal.ts` contains the villain's name.
- Nothing is uncommitted, and no Gemini run is queued.

## Visual pass (2026-11-29, after M9, uncommitted at time of writing)
- **Who built it:** the owner approved **Claude editing `src/ui` directly** for this one pass, as an exception to the Gemini-builds rule above. No engine, content or balance changes.
- **What changed:** 10 visual fixes plus 2 found along the way. The details are in `docs/PROGRESS.md` under "Visual Pass".
  - The sticky combat dock needed `overflow-x: clip` on html/body. That also fixed the mobile status strip, which was never actually sticky.
  - A combat-log color helper and a new `src/ui/art/itemIcons.ts`.
- **Tests:** the new `tests/visual_pass.test.ts` brings the suite to 22 files and 108 tests.
- **Trade-off to revisit in playtest:** on phones the combat dock hides each skill's one-line formula (the ⓘ button still shows it) so the whole fight fits on one screen.

## Verification checklist for any milestone
1. Run `npm test` and `npm run build`.
2. Run `grep -rli "brad\|sterling" src`. It must return only `src/content/reveal.ts`.
3. Check `git diff` on the tests: no assertion loosened, and `targetProgress` for zones 1–6 still 6/10/12/15/18/20.
4. Browser check at `?dev=1`: use "Jump to Office (L10)", enter, sit through the 4 reveal scenes, then fight. Log the rounds and phases, and confirm phase 3's Surge heal fires.
   - The browser pane often doesn't draw, so drive it with `javascript_tool`: click `[data-action]` buttons and `.modal-card` overlays, and read the localStorage state.
5. Push, then `gh run watch --repo adilisio/Anchor-Store`, then load the live URL.

## Owner decisions (confirmed 2026-11-29)
1. "King Brad should be a must until the end reveal" means **keep him a mystery** until the reveal. Confirmed.
2. The invented story is approved as written: Marlene, the people you help, and how Marlene knows him (he was fired after 11 days and still owes $4.50 for a locker key).

## Ideas after M9
- Rewind Booth: ascension / New Game+ (teased in-game as "coming soon").
- Make the other 4 GDD companions playable (right now they exist only as data).
- A second playtest pass on the late-game feel.
