# Milestone 9: Zones 7–10 and the Reveal Fight

The owner asked for the rest of the campaign: zones 7–9 from GDD section 7, plus the final reveal fight against the villain. Read GDD sections 2, 4 (skills at Levels 8 and 10), 5 and 7 again. This finishes the story that Milestone 8 started: Marlene, the people you help, and the six clues.

## Scope
| Zone | Lvl | Element | Quest | Monsters (GDD) |
| :--- | :---: | :--- | :--- | :--- |
| The Back-Corner Novelty Wing | 7 | Cringe | Banish the Lava Lamp Cult | Sentient JNCO Jeans, Bumper-Sticker Zealot, Incense Elemental, plus a cult boss |
| Service Corridors & Loading Dock | 8 | Grease / Perfume | Crack the Contraband Ring | Dumpster Raccoon, Rogue Forklift, Off-Brand Cologne Smuggler, plus a ring boss |
| The Escalator Tower | 9 | All 5 | Climb the Tower | Security Shutter Checks: 5 shutters, one per element, as gear or resistance puzzles, plus tower monsters of mixed elements |
| The Locked Management Office | 10 | All 5 | Dethrone the Wisher | The final boss: the reveal |

- **Level cap 10.** Raise `CAMPAIGN_MAX_LEVEL` to 10. Add the GDD's Level 8 and Level 10 skills for all 3 classes, with the exact effects from the GDD table: Mall Walker Pace, Citizen's Arrest, Blast Bad Muzak, Backroom Void, Flash a Fake Badge and Liquidation Sale. Add Mall Perks at Levels 7 and 9 in the same style as the L3/L5 perks. Every level-up must still show visible gains (the existing test should cover 2–10).
- Each new zone gets: 3+ monsters with SVG doodles, element, stats, drops and NEW-card hints; **at least 4 non-combats** (the pity system applies); new gear for the visible slots and late-game consumables in the shops; a Marlene quest with a named person you help, offer and turn-in scenes, and a clue that adds to the Case File (zones 7–8 give clues #7 and #8; the tower gives the last one, which all but confirms who it is).
- **Escalator Tower:** the 5 Security Shutters are puzzle non-combats. Each one needs a resistance threshold, a piece of gear, or an item crafted from earlier zones (give hints in the Case File and from Marlene). Opening all 5 unlocks the Management Office. There's no softlock: whatever a shutter requires must always be obtainable from an unlocked zone or a shop, and a test must prove it.

## The reveal (most important)
- Until the player enters the Management Office, the villain stays unnamed. Everywhere he's "the Wisher", "Management" or "someone upstairs".
- The reveal is a **staged scene** in the overlay queue when the player first enters the Office:
  - the CRT monitors flicker on, showing the player's own adventures on the security cameras;
  - a 22-year-old in frosted tips, a puka shell necklace and an untucked flannel turns his chair around: **Brad Sterling**, with the full backstory from GDD section 2 in his own smug voice (the silver dollar, the wish, the MK II win streak, why he never wants 1998);
  - each of the clues the player collected gets called back in a line ("So *you* found my hair gel.");
  - Marlene gets a short beat too. Decide how she knows him; it should land, but keep it short.
  
  Give him a big bespoke SVG portrait and battle art.
- **The fight:** multi-phase, and the hardest fight in the game. Suggestion:
  - Phase 1 "Peaked in '97": he shifts elements each round. Phase 2 "MK II Combo": telegraphed big hits the player can prepare for with Stun, Cited or Run is disabled. Phase 3 "This Night Never Ends": he drinks a Surge to heal once.
  - Every class needs a real plan: L10 skills, resistances, buffs, consumables.
  - Losing costs the Minute and sets you Beaten Up as usual, and you can retry. A loss shows a short taunt and a hint.
- **Ending:** the silver dollar shatters. The PA crackles: *"Attention shoppers, the mall is now closing."* Then a short epilogue montage: one line each for Toby, Denise and every person you helped. The final stats screen shows days, total Minutes, level, class and clues found. A "Rewind Booth (coming soon)" teaser, plus a working "Start a New Run" button that resets with a confirmation. (Ascension and perming are out of scope for this milestone.)

## Name-leak rule changes
- Put **all** villain-name text in one module (for example `src/content/reveal.ts`, exported as `CONTENT.reveal`). Update `tests/name_leak.test.ts`:
  - every CONTENT string **outside** `CONTENT.reveal`, and every `src/**` file other than that module, must still not contain `/brad|sterling/i`;
  - add a spoiler test that renders the UI for a state just before the Office (at Level 9 with every shutter open but the Office not yet entered) and asserts the name doesn't appear in the HTML;
  - the name appears only after the reveal scene is triggered.

## Balance and pacing
- **The fights must stop being trivial.** Right now the bots win almost 100% in zones 1–6. For zones 7–10:
  - optimal bot win rate in normal fights: 85–97%;
  - casual bot: 70–92%;
  - final boss: optimal bot (with prep) first-attempt win rate 60–90%; casual bot below 50% on the first attempt, but it finishes within its day limit.
  
  Keep zones 1–6 unchanged, except that the casual bot may drop slightly.
- **Full-campaign pacing** (zones 1–10): optimal bot finishes in 5–7 in-game days, casual in 7–11. Update the simulation to run the whole campaign to the final boss, with day limits to match. Report the numbers before and after.
- Non-combat test: extend the early-NC and NC-share checks to zones 7–9.
- The anti-gaming rules from M8 still apply: don't change the zone 1–6 quest targets, don't loosen existing assertions, report honestly.

## Saves
- Save version 4, with a per-field migration. **Important:** players who already reached the zone-6 "To be continued" checkpoint must continue into zone 7. Raise `maxLevel`, unlock the Novelty Wing quest, and don't lose any progress. Add a test with a v3 save at the zone-6 checkpoint.
- Update the `?dev=1` helper with two jumps: (a) Level 6 at the start of zone 7; (b) Level 10 with all shutters open, just outside the Management Office.

## Order of work: two passes
**Pass A (this run):** level cap 10, the L7–L9 perks and L8 skills, zones 7 and 8 (content, art, quests, story, non-combats, gear), the v4 migration plus the checkpoint test, and the dev jump (a). Commit per part. Then stop and summarize.
**Pass B (next run):** the L10 skills, the Escalator Tower and shutters, the Management Office, the reveal scene, the 3-phase boss, the ending and epilogue, the name-leak test changes, full-campaign balance and pacing, and dev jump (b).

## Rules
Same as before: work only in `C:\Projects\anchor-store`, commit to main per part, `npm test` and `npm run build` must pass, no long-running servers, it must work at 375px wide, keep the deadpan 1997 mall tone with real writing (no placeholders), update `docs/PROGRESS.md`, and reply with a short summary: commits, test count, the before and after numbers, and anything not done.
