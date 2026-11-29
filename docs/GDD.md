# Anchor Store — Game Design Document

**Working Title:** Anchor Store  
**Genre:** Daily-Turn Browser RPG (Classic *Kingdom of Loathing*-Style)  
**Target Platform:** Web Browser (Desktop & Mobile-Friendly)  
**Visual Style:** Hand-drawn SVG stick-figure art on 1997 receipt-paper aesthetics  
**Multiplayer Model:** Solo Campaign with Competitive Speedrun Leaderboards (Normal & Hardcore)

---

## 1. High Concept & Core Pillars

***Anchor Store*** is a comedic, text-driven daily-turn RPG set inside a cursed suburban shopping mall frozen on an eternal Friday night in **October 1997**. Players choose one of three distinct mall archetypes, manage a tight daily turn economy across Food, Booze, and Buzz, battle absurd retail horrors in snappy menu combat, and climb the locked Escalator Tower to overthrow the guy refusing to let the 1990s end.

### Design Pillars
1. **Tight, Replayable Daily Loop:** Every Minute counts. Strategic routing across combat, non-combat adventures, and turn-generation crafting drives multi-day runs designed for replayability.
2. **Deadpan 1997 Absurdity:** Solid, transparent RPG math paired with sharp, unhinged late-90s suburban mall humor.
3. **Minimalist Hand-Drawn Charm:** Procedural wobbly-ink SVG stick figures with paper-doll equipment visuals—fast to load, instant to read, and brimming with personality.
4. **High-Contrast Class Identity:** Three lean, distinct classes (**Security**, **Goth**, **Hustler**) that each own a primary stat, a combat playstyle, and a turn-generation economy, fueling cross-class synergy through Ascension skill perming.

---

## 2. Setting, Premise & The Big Bad

### The Setting: Eternal October 17, 1997
The security gates are welded shut. The overhead PA loops smooth-jazz covers of mid-90s pop hits forever. The fluorescent tubes buzz at a frequency that slowly mutates retail merchandise into hostile entities. Every wing of the indoor mall has fractured into territorial zones ruled by cursed clerks, sentient clearance racks, and feral food-court fauna.

### The Antagonist: Brad Sterling ("The Peaked-in-'97 King")
On Friday, October 17, 1997, **Brad Sterling**—22 years old, sporting immaculate frosted tips, a puka shell necklace, and an undefeated *Mortal Kombat II* win streak—tossed a cursed silver dollar into the central Wishing Fountain and wished that *this night would never end*.

The fountain obliged. Brad now rules from the **Locked Management Office** atop the Escalator Tower, surrounded by humming CRT security monitors and towers of Surge cases, keeping the mall anchored in 1997 so 1998—along with adulthood, dial-up obsolescence, and his receding hairline—can never arrive.

### The Hub: The Information Desk
The bored, mildly omniscient staff at the central **Information Desk** act as the player's quest council, handing out level-gated assignments to break the mechanical and occult locks sealing the Escalator Tower.

---

## 3. Core Gameplay Loop & Daily Turn Economy

### Daily Resources
* **Minutes (Turns):** Players receive **40 base Minutes** at each daily rollover. Spending 1 Minute triggers an adventure (Combat or Non-Combat) in an unlocked mall zone.
* **Quarters (Currency):** Dropped by monsters, fished from fountains, and pickpocketed mid-fight. Spent at kiosks, vending machines, and skill trainers.

### The Tightened Turn Economy (10 / 10 / 10)
To keep crafting tables lean and strategic, daily consumption is capped at **10 units** across three distinct organ tracks:

| Organ Track | Consumable Type | Base Daily Cap | Primary Role & Rules |
| :--- | :--- | :---: | :--- |
| **Stomach** | **Food** | **10** | Reliable daily Minutes + long-duration stat and elemental resistance buffs. |
| **Liver** | **Booze** | **10** (+1 Overdrink) | Highest Minutes-per-unit yield. Exceeding 10 Liver causes **86'd / Passed Out in the Ball Pit**, locking out further adventuring until rollover. Optimal play saves a high-yield **Nightcap** drink at 10/10 Liver as the final action of the day. |
| **Jitters** | **Buzz** | **10** | Replaces classic Spleen. Grants Minutes, MP restoration, and potent short-term combat buffs (Initiative, Crit, Spell Damage). Hard cap at 10 before the player vibrates off the screen. |

### Mid-Run Organ Upgrade Quest (Level 5)
To preserve leaderboard parity across all three classes while introducing meaningful mid-run routing decisions, a Level 5 side quest in the **Service Corridors** lets the player select **one** temporary-for-the-run organ expansion:
* **Stretch-Waist Khakis:** $+3$ Max Stomach
* **Laminated Fake ID:** $+3$ Max Liver
* **Cracked Surge Cooler:** $+3$ Max Jitters

---

## 4. Character System: Stats, Classes & Skill Trees

### The Stat Trinity
Every character scales three core attributes (leveling up via substats earned from combat, non-combats, and consumables):
* **Guts (Physical / Tank):** Determines Max HP, melee hit/damage, and physical resilience.
* **Edge (Arcane / Weird):** Determines Max MP, spell damage, DoT potency, and occult interactions.
* **Hustle (Ranged / Finesse):** Determines Dodge chance, ranged hit/damage, Initiative, Critical Hit rate, and bonus Quarters/Loot.

### Stat-to-Derived Formulas
* **Base Max HP:** $\text{HP}_{\max} = \lfloor \text{Guts} \times 1.5 \rfloor + 10$ *(Security gains an additional $+50\%$ base multiplier)*
* **Base Max MP:** $\text{MP}_{\max} = \lfloor \text{Edge} \times 1.5 \rfloor + 5$ *(Goth gains an additional $+50\%$ base multiplier)*
* **Level Progression:** Reaching Level $L$ requires $(L - 1)^2 \times 10$ mainstat points (tuned for a tight Levels 1–10 campaign arc).

### Class Overview

| Class | Prime Stat | Combat Archetype | Economy Mastery | Signature Fantasy |
| :--- | :--- | :--- | :--- | :--- |
| **Security** | **Guts** | Tank, Stun & Delevel Bruiser | **Food (Stomach)** | Overworked mall cop swinging Maglites, handing out citations, and scavenging breakroom feasts. |
| **Goth** | **Edge** | Glass-Cannon Caster & DoT/Curse Specialist | **Buzz (Jitters)** | Hot Topic occultist channeling CRT static, weaponized sarcasm, and hyper-caffeinated concoctions. |
| **Hustler** | **Hustle** | Lethal Tempo Rogue (Crit, Dodge & Loot) | **Booze (Liver)** | Mid-aisle schemer combining laser-pointer marks, cologne blasts, pickpocketing, and contraband cocktails. |

### The 18-Skill Matrix (6 Skills per Class)
Skills unlock at Levels **1, 2, 4, 6, 8, and 10** via each class's mall guild trainer. Players can make **1 skill permanent** per Ascension.

#### Security *(Guts / Food)*
| Level | Skill Name | Type | Effect |
| :---: | :--- | :--- | :--- |
| **1** | **Maglite Bonk** | Combat | Heavy Guts melee strike with a $35\%$ chance to Stun the enemy for 1 round. |
| **2** | **Food Court Clearance** | Passive / Craft | Unlocks Tier 2 and Tier 3 Food crafting recipes. |
| **4** | **Write a Citation** | Combat | Inflicts **Cited**, reducing enemy Attack and Defense by $25\%$ for the rest of combat. |
| **6** | **Polyester Uniform** | Passive | $+25\%$ Max HP and $+2$ Resistance to **Grease** and **A/C**. |
| **8** | **Mall Walker Pace** | Buff (MP) | Increases **Non-Combat** encounter frequency ($+5\%$) and Combat Initiative ($+25\%$). |
| **10** | **Citizen's Arrest** | Combat | Massive Guts finisher; deals $2\times$ damage against Stunned or Cited enemies. |

#### Goth *(Edge / Buzz)*
| Level | Skill Name | Type | Effect |
| :---: | :--- | :--- | :--- |
| **1** | **Sarcastic Sigh** | Combat | Low-cost Edge spell dealing guaranteed **Static** damage. |
| **2** | **Caffeinated Alchemy** | Passive / Craft | Unlocks Tier 2 and Tier 3 Buzz (Jitters) crafting recipes. |
| **4** | **Wallet Chain Lash** | Combat | Scaling Edge attack dealing **Cringe** damage and applying a 3-round **Bleed** DoT. |
| **6** | **Dead Inside** | Passive | $+25\%$ Max MP and $+2$ Resistance to **Static** and **Cringe**. |
| **8** | **Blast Bad Muzak** | Buff (MP) | Increases **Combat** encounter frequency ($+5\%$) and Spell Damage ($+20\%$). |
| **10** | **Backroom Void** | Combat | High-damage **Static + Perfume** elemental nuke; refunds $50\%$ of its MP cost on overkill. |

#### Hustler *(Hustle / Booze)*
| Level | Skill Name | Type | Effect |
| :---: | :--- | :--- | :--- |
| **1** | **Laser Pointer** | Combat | Hustle ranged strike that Blinds the foe ($-20\%$ hit chance) and applies **Marked** (your next attack deals $+50\%$ damage). |
| **2** | **Dumpster Mixology** | Passive / Craft | Unlocks Tier 2 and Tier 3 Booze crafting recipes. |
| **4** | **Spritz & Swipe** | Combat | Deals **Perfume/Cologne** damage, reduces enemy Defense by $15\%$, and steals bonus Quarters or an unrolled item drop on hit. |
| **6** | **Smooth Talker** | Passive | $+15\%$ Crit Chance, $+15\%$ Dodge, $+20\%$ Quarters, and $+15\%$ Item Drops. |
| **8** | **Flash a Fake Badge** | Combat | **Dual-Use:** Up to 3 free combat skips per day against normal monsters (costs 0 Minutes), *or* staggers a Boss (1-round Stun + applies **Marked**). |
| **10** | **Liquidation Sale** | Combat | 3-hit guaranteed-crit Hustle barrage that gains flat bonus damage scaling with current Quarters held (Quarters are *not* consumed). |

---

## 5. Elemental Wheel, Combat Math & Non-Combats

### The 5 Mall Elements
| Element | Classic Parallel | Thematic Sources | Weak To / Resisted By |
| :--- | :--- | :--- | :--- |
| **Grease** | Hot | Sbarro oil, fryer splatter, pretzel butter | Weak to **A/C** & **Perfume** |
| **A/C** | Cold | Blasting vents, ICEE brain-freeze, walk-in freezers | Weak to **Grease** & **Static** |
| **Static** | Spooky | CRT snow, escalator shocks, unrewound VHS curses | Weak to **Grease** & **Cringe** |
| **Perfume/Cologne** | Stench | Drakkar Noir fog, Cucumber Melon mist, kiosk spritzers | Weak to **A/C** & **Cringe** |
| **Cringe** | Sleaze | Frosted tips, awkward mall Santas, aggressive small talk | Weak to **Static** & **Perfume** |

*Note: Elemental weaknesses deal $2\times$ damage; attacking an enemy with its own element deals $1$ damage.*

### Transparent Linear Combat Math
Combat follows classic *KoL* principles: crisp, snappy single-click turns where pre-fight buffs, gear loadouts, and combat items decide efficiency.

1. **Initiative:**
   $$\text{Win Init \%} = \text{clamp}\!\left(50 + (\text{Hustle} - \text{Monster Init}) \times 2 + \text{Init Bonus},\; 5,\; 95\right)$$
2. **Physical Hit Chance (Melee uses Guts; Ranged uses Hustle):**
   $$\text{Hit \%} = \text{clamp}\!\left(50 + (\text{Player Attack Stat} - \text{Monster Def}) \times 5,\; 10,\; 95\right)$$
   *(Critical hits always land; spells always hit unless explicitly resisted.)*
3. **Physical Base Damage:**
   $$\text{Base Dmg} = \max\!\left(1,\; \text{Player Attack Stat} - \text{Monster Def}\right) + \text{Weapon Power} \times \text{Roll}(0.15\text{ to }0.25) + \text{Flat Bonus Dmg}$$
4. **Elemental Resistance Reduction:**
   Each point of Elemental Resistance $R$ reduces incoming damage of that element by:
   $$\text{Dmg Taken} = \text{Incoming Dmg} \times \max\!\left(0.1,\; 1 - \frac{R}{R + 5}\right)$$
5. **Combat Controls:** Keyboard-first (`1` Attack, `2`–`3` Skills, `4` Use Combat Item, `5` Run Away; `Space` to Adventure Again in the current zone).

### Non-Combat Adventures
Every directory wing features **1–2 signature Non-Combat encounters** (base $15\%$ trigger rate, modifiable by skills like *Mall Walker Pace* and *Blast Bad Muzak*). Non-Combats present 2–3 humorous multiple-choice branches that let players:
* Accelerate Information Desk quest objectives (e.g., sneaking past the Sample Cartel).
* Acquire zone-exclusive crafting ingredients or equipment.
* Pass stat checks for substat bursts or temporary buffs.

---

## 6. Equipment Loadout & Companion System

### 8-Slot Equipment Loadout
Gear swaps happen freely between combats and immediately update the player's SVG paper-doll sprite where visible:
1. **Hat** *(Visor, Bucket Hat, Frosted-Tip Wig)* — *Visible on SVG*
2. **Weapon** *(Maglite, Spiked Wallet Chain, Laser Pointer)* — *Visible on SVG*
3. **Off-Hand** *(Clipboard, Cursed VHS Tape, Cologne Tester)* — *Visible on SVG*
4. **Shirt** *(Security Polo, Oversized Band Tee, Shiny Kiosk Vest)* — *Visible on SVG*
5. **Pants** *(Pleated Khakis, JNCO Jeans, Tear-Away Track Pants)* — *Visible on SVG*
6. **Accessory 1–3** *(Pager, Slap Bracelet, Puka Shells, Walkman, Mall Keyring)*

### The Companion Roster (5 Core Archetypes)
Companions are small hand-drawn stick-figure buddies that fight alongside the player, scaling from **1 lb to 20 lbs** through combat experience (plus gear/buff weight bonuses). Players unlock their starter companion during the Level 1 Wishing Fountain quest; the remaining four are earned via rare drops or side quests and remain permanently unlocked in the **Pet Store Terrarium** across Ascensions.

| Companion | Utility Role | Scaling Effect (Weight $W$) | Flavor Text |
| :--- | :--- | :--- | :--- |
| **Feral Mall Pigeon** | **Item Drops** | $+\lfloor W \times 2.5 \rfloor\%$ Item Drops | Swoops down post-fight to peck clearance tags and loot into your bag. |
| **Rogue Floor Buffer** | **Quarters** | $+\lfloor W \times 3.5 \rfloor\%$ Quarters | Spins wildly across the tile, shaking loose change from enemy pockets. |
| **Bootleg Tamagotchi** | **Stat Gains** | $+\lfloor W \times 0.35 \rfloor$ bonus substats per fight | Beeps relentlessly on your belt clip until you gain XP to make it stop. |
| **Haunted Furby** | **Combat Dmg / Stun** | $35\%$ chance/round to deal $W$ **Static** dmg; $15\%$ Stun | Stares with unblinking plastic eyes and mutters cursed 1997 prophecies. |
| **Sentient Wet-Floor Sign** | **HP / MP Restore** | Restores $\lfloor W \times 0.6 \rfloor$ HP & MP after combat | Trips enemies mid-swing and funnels their lost dignity into recovery. |

---

## 7. World Progression: "You Are Here" Mall Directory

The campaign spans **9 distinct zones** arranged on an interactive **"You Are Here" Mall Directory** map. Players progress from Level 1 to Level 10 by completing sequential **Information Desk Quests**.

| Lvl | Directory Wing | Dominant Element | Info Desk Quest | Signature Monsters |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **The Wishing Fountain** | Neutral | **Clear the Drain** (+ Starter Companion) | Feral Mall Pigeon, Coin-Fishing Toddler, Soggy Penny Elemental |
| **2** | **The Food Court** | **Grease** | **Break the Sample Cartel** | Toothpick Ambusher, Sbarro Oil Slime, Rogue Pretzel Roller, *Boss: The Sample Cartel Don* |
| **3** | **Department Store Ground Floor** | **Perfume/Cologne** | **Survive the Spritzer Gauntlet** | Drakkar Noir Phantom, Mannequin Mimic, Aggressive Fragrance Clerk |
| **4** | **Video Rental & Electronics** | **Static** | **Rewind the Cursed Tape** | Unrewound VHS Wraith, CRT Snow Golem, RadioShack Battery Hoarder |
| **5** | **The Arcade & Neon Carpet** | **Static / Cringe** | **Beat the High Score** | Sticky-Joystick Lurker, Token Goblin, Laser-Tag Tryhard |
| **6** | **Anchor Store Clearance Basement** | **A/C** | **Thaw the Thermostat** | Blasting Vent Specter, Animatronic Mall Santa, Frostbitten Stock Clerk |
| **7** | **The Back-Corner Novelty Wing** | **Cringe** | **Banish the Lava Lamp Cult** | Sentient JNCO Jeans, Bumper-Sticker Zealot, Incense Elemental |
| **8** | **Service Corridors & Loading Dock** | **Grease / Perfume** | **Crack the Contraband Ring** *(+ Lvl 5 Organ Quest)* | Dumpster Raccoon, Rogue Forklift, Off-Brand Cologne Smuggler |
| **9–10** | **Escalator Tower & Management Office** | **All 5** | **Dethrone Brad Sterling** | Security Shutter Checks (elemental/gear puzzles) $\rightarrow$ **Boss: Brad Sterling** |

---

## 8. Meta-Progression: "Be Kind, Rewind" & Leaderboards

### Ascension Loop ("Be Kind, Rewind")
Defeating **Brad Sterling** shatters the cursed silver dollar. The overhead PA crackles: *"Attention shoppers, the mall is now closing."* Players enter the **Rewind Booth** to start a fresh Level 1 run in any class:
* **Skill Perming:** Choose **1 learned skill** from the completed run to keep permanently across all future Ascensions (Normal runs grant standard perm; Hardcore runs grant Hardcore-usable perm).
* **Persistent Unlocks:** Companions in the Pet Store Terrarium, Ascension trophies, and Mall Locker storage persist.
* **Target Run Pacing:** 3–7 real-world days for optimized speedrunners; 10–14 days for casual players.

### Competitive Solo Leaderboards
Leaderboards track completed Ascensions, ranked primarily by **Fewest Days**, with **Fewest Total Minutes** as the tiebreaker.

| Mode | Storage Pulls | Companions & Skills | Target Audience |
| :--- | :--- | :--- | :--- |
| **Normal** | Up to **5 item pulls/day** from your Mall Locker storage | All unlocked Companions + all permed skills | Flexible theorycrafting and fast economy routing |
| **Hardcore** | **0 pulls** (strictly self-found) | Unlocked Companions + Hardcore-permed skills only | Pure speedrun discipline and leaderboard prestige |

### Future Challenge Paths (Post-Launch)
* **Black Friday Mode:** All monsters have $+25\%$ Attack/Defense and drop extra Quarters.
* **No Food Court:** Stomach capacity is $0$; players rely solely on Liver and Jitters.
* **Y2K Countdown:** Hard 5-day run limit before the mall resets.

---

## 9. Art Direction & UI/UX Specification

### Hand-Drawn SVG Stick-Figure Pipeline
Every character, monster, companion, and map icon is rendered via lightweight inline SVG styled to resemble black felt-tip notebook doodles:
* **Wobbly-Ink Filter:** A shared global `<filter id="wobbly-ink">` using `<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" />` and `<feDisplacementMap scale="2.2" />` gives crisp vector paths organic hand-drawn line wobble.
* **Stroke Standards:** `stroke-linecap="round"`, `stroke-linejoin="round"`, variable stroke widths between `2.5px` and `3.5px`.
* **Paper-Doll Rig:** The player avatar SVG composes modular layers (`#layer-body`, `#layer-pants`, `#layer-shirt`, `#layer-hat`, `#layer-weapon`, `#layer-offhand`) so equipping gear visibly updates the stick figure in both the status sidebar and combat viewport.

### 1997 Mall Color Palette
* **Ink Black:** `#1a1a1a` (Primary lines and typography)
* **Receipt Paper Off-White:** `#fdfbf7` (Main canvas background)
* **Jazz-Cup Teal:** `#00bfa5` (Primary accents, links, Buffs/Buzz)
* **Neon Carpet Magenta:** `#ff2e93` (Combat highlights, Cringe/Static, crits)
* **Clearance Sticker Yellow:** `#ffd600` (Quarters, quest markers, warnings)

### Classic 3-Pane UI Wireframe
Zero page reloads; instant state transitions with full keyboard accessibility.

```text
+--------------------+---------------------------------------------+----------------------+
|  ANCHOR STORE '97  | [Directory] [Inventory] [Craft] [Info Desk] |   MALL PA & LOG      |
+--------------------+---------------------------------------------+----------------------+
|  [SVG STICK HERO]  |                                             |  ACTIVE QUEST:       |
|  (updates live w/  |     THE FOOD COURT  (Grease Zone - Lvl 2)   |  Break the Sample    |
|   hat & weapon!)   |                                             |  Cartel (2/4 cleared)|
|                    |   [YOU SVG]         vs        [MONSTER SVG] |                      |
|  Lvl 2 Hustler     |                                             |  RECENT DROPS:       |
|  Minutes: 27       |  You spritz the Rogue Pretzel Roller with   |  + Cold Pretzel      |
|  Quarters: 48      |  bootleg Drakkar Noir for 19 Perfume dmg!   |  + 6 Quarters        |
|                    |  You swipe 4 Quarters while it coughs.      |  + Plastic Spork     |
|  HP: 34/40         |                                             |                      |
|  MP: 18/22         |  [1: Attack] [2: Laser Pointer (4 MP)]      |  ACTIVE BUFFS:       |
|                    |  [3: Spritz & Swipe (7 MP)] [4: Item]       |  - Surge Buzz (8m)   |
|  Guts:   6         |  [5: Run Away]                              |  - Sample Full (5m)  |
|  Edge:   7         |                                             |                      |
|  Hustle: 12        |                                             |  [Dev: Next Day >>]  |
|                    |                                             |                      |
|  Stomach: 3/10     |                                             |                      |
|  Liver:   4/10     |                                             |                      |
|  Jitters: 2/10     |                                             |                      |
|                    |                                             |                      |
|  [Pigeon - 4 lbs]  |                                             |                      |
+--------------------+---------------------------------------------+----------------------+
```

---

## 10. Technical Architecture & Vertical Slice Plan

### Architecture Overview
* **Frontend:** **TypeScript + Vite** (single-page reactive UI with zero iframe reloads).
* **Data-Driven Content Registries:** Pure typed JSON/TS registries (`zones.ts`, `monsters.ts`, `items.ts`, `skills.ts`, `noncombats.ts`, `recipes.ts`) decoupled from game rules so content scales cleanly without touching combat code.
* **Deterministic Engine Core (`src/engine/`):** Pure, UI-agnostic modules handling turn resolution, combat formulas, organ limits, and seeded RNG.
  * *Vertical Slice Persistence:* Serialized directly to `localStorage` with a manual **Simulate Rollover** control for rapid testing.
  * *Live Leaderboard Transition:* The identical `src/engine/` package deploys to a server-authoritative API (Node/TypeScript + SQLite/Postgres) to enforce real daily rollovers and tamper-proof Normal/Hardcore leaderboards.

### Vertical Slice Scope (Playable Milestone 1)
Proves the end-to-end daily loop in a compact, shippable build:
* **Classes:** Security, Goth, and Hustler playable through **Level 4** (Levels 1, 2, and 4 skills active).
* **Zones (3):**
  1. **The Wishing Fountain** *(Lvl 1 — Clear the Drain + Starter Companion unlock)*
  2. **The Food Court** *(Lvl 2 — Break the Sample Cartel + Sample Cartel Don boss)*
  3. **Department Store Ground Floor** *(Lvl 3 — Survive the Spritzer Gauntlet)*
* **Systems:** Full 40-Minute daily turn cycle, 10/10/10 Stomach/Liver/Jitters consumption + nightcap lockout, Tier 1 & Tier 2 crafting, paper-doll SVG hero + hand-drawn monster SVGs, and 1–2 Non-Combats per zone.

### Vertical Slice Starter Content Samples

#### Sample Crafting Recipes (Tier 1 Base & Tier 2 Class Unlocks)
| Track | Item Name | Size | Minutes | Bonus Effect | Recipe / Source |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Food** | Cold Soft Pretzel | 2 | 3–4 | None | Food Court drop |
| **Food** | **Double-Buttered Auntie-Matter Pretzel** *(Security Lvl 2)* | 3 | 7–9 | $+3$ Guts (10m), $+1$ Grease Res | Cold Soft Pretzel + Grease Packet |
| **Booze** | Warm Dumpster Malt | 2 | 4–5 | None | Wishing Fountain / Kiosk |
| **Booze** | **Contraband Food-Court Margarita** *(Hustler Lvl 2)* | 3 | 8–10 | $+15\%$ Quarters (10m) | Warm Dumpster Malt + Lime Syrup |
| **Buzz** | Flat Can of Surge | 2 | 3–4 | $+10$ MP | Vending Machine / Drop |
| **Buzz** | **Pixy-Infused Surge Reduction** *(Goth Lvl 2)* | 3 | 7–8 | $+20$ MP, $+25\%$ Spell Dmg (10m) | Flat Can of Surge + Crushed Pixy Dust |

#### Sample Vertical Slice Non-Combats
1. **Wishing Fountain — "The Coin-Fountain Standoff":** A toddler with a plastic grabber claw eyes a glowing quarter near the drain.
   * *Grab the quarter first (Hustle check):* Gain 15 Quarters + quest progress.
   * *Give the toddler a stern lecture (Security / Guts):* Quest progress + $+10$ Guts substats.
   * *Adopt the pigeon watching from the rim:* Unlocks the **Feral Mall Pigeon** companion.
2. **Food Court — "The Free Sample Ambush":** Three aproned workers corner you with toothpicks of lukewarm bourbon chicken.
   * *Eat all three without breaking eye contact:* $+2$ Stomach, $+5$ Minutes, **Sample Full** buff ($+3$ Guts for 5m).
   * *Swipe the whole tray and bolt:* Gain 2x Mystery Meat Samples (crafting ingredient) + Cartel quest progress.
   * *Walk briskly past pretending to check your pager:* Skip safely, $+10$ Hustle substats.
3. **Department Store — "The Drakkar Noir Fogbank":** A wall of weaponized cologne blocks the escalator landing.
   * *Hold your breath and sprint (Guts check):* Advance Spritzer Gauntlet quest + find a **Clearance Visor**.
   * *Bottle the mist in an empty spritzer:* Gain **Cologne Bomb** (combat item dealing heavy Perfume damage).
   * *Compliment the clerk's vest:* Gain **Free Cologne Sample** (+15% Hustle for 8m) and advance quest.