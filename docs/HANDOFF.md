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

## Open work: final-boss tuning (M9 finish)
The problem, found in a browser play-through:
- At Level 10, Goth killed the boss in **2 rounds**: Backroom Void did 187 damage to a 372-HP boss, and phase 3 (the Surge heal) was skipped.
- The fix brief: phases can't be skipped; the fight lasts **8–16 rounds for every class**, measured from real bot Level 10 states; rebalance the L10 skills (Backroom Void, Citizen's Arrest, Liquidation Sale); make the dev Office-jump state match a real snapshot; restore `expect(safetyRounds).toBeLessThan(45)` in `tests/simulation.test.ts`.
- Targets:
  - first-attempt win rate 60–90% for the optimal bot and under 50% for the casual bot;
  - the casual bot still finishes in 7–11 days by winning on retries;
  - optimal finishes in 5–7 days;
  - zones 7–9 normal-fight win rate 85–97% (optimal) and 70–92% (casual).
- `c5d740d`, the phase-threshold damage clamp, is committed. The rest was left **uncommitted in the tree** (11 files) when Gemini's quota ran out.

  At that point the build failed with TS6133 (an unused `createDevOfficeDoorState` import in `tests/simulation.test.ts`), and the casual Goth bot got stuck at the boss.
- At `c5d740d`, build passes and 100/101 tests pass. The one failure is the boss first-attempt rate: the optimal Goth bot is too low after the clamp.
- **Not pushed yet.** The live site is still M8.

Whether this is finished is recorded in the "Session end state" section below.

## Verification checklist for any milestone
1. Run `npm test` and `npm run build`.
2. Run `grep -rli "brad\|sterling" src`. It must return only `src/content/reveal.ts`.
3. Check `git diff` on the tests: no assertion loosened, and `targetProgress` for zones 1–6 still 6/10/12/15/18/20.
4. Browser check at `?dev=1`: use "Jump to Office (L10)", enter, sit through the 4 reveal scenes, then fight. Log the rounds and phases, and confirm phase 3's Surge heal fires.
   - The browser pane often doesn't draw, so drive it with `javascript_tool`: click `[data-action]` buttons and `.modal-card` overlays, and read the localStorage state.
5. Push, then `gh run watch --repo adilisio/Anchor-Store`, then load the live URL.

## Open questions for the owner (never answered)
1. The note "King Brad should be a must until the end reveal" was read as: **keep him a mystery**. Is that right?
2. The story was invented: Marlene, the people you help, and how Marlene knows him (he was fired after 11 days and still owes $4.50 for a locker key). Does the owner want changes?

## Ideas after M9
- Rewind Booth: ascension / New Game+ (teased in-game as "coming soon").
- Make the other 4 GDD companions playable (right now they exist only as data).
- A second playtest pass on the late-game feel.
