# Anchor Store '97

A comedic, daily-turn browser RPG set inside a cursed suburban shopping mall frozen on **Friday, October 17, 1997** — built with vanilla TypeScript, Vite, Vitest, and procedural hand-drawn wobbly-ink SVG art.

This repository implements the playable **Vertical Slice** described in [docs/GDD.md](docs/GDD.md) and [docs/BRIEF.md](docs/BRIEF.md): 3 playable classes (**Security**, **Goth**, **Hustler**) through Level 4, 3 sequential Mall Directory zones (**The Wishing Fountain**, **The Food Court** + **The Sample Cartel Don** boss, and **Department Store Ground Floor**), full 10/10/10 Stomach/Liver/Jitters turn economy with nightcap overdrink lockout, Tier 1 & Tier 2 crafting, paper-doll SVG hero equipment layers, and hand-drawn SVG monster doodles.

## Quick Start

```bash
npm install
npm run dev
```

Open the local Vite URL printed in your terminal (typically `http://localhost:5173`). Progress auto-saves to `localStorage`, and the right sidebar includes a **`[Dev: Next Day >>]`** button to simulate daily rollover on demand.

## Scripts

- `npm run dev` — Start the local Vite development server.
- `npm test` — Run all Vitest unit, content-integrity, E2E, and 3-class headless simulation tests.
- `npm run build` — Run strict TypeScript type-checking (`tsc --noEmit`) and build the production bundle into `dist/`.
- `npm run preview` — Preview the production build locally.

## Controls

Every action can be clicked/tapped or driven from the keyboard:

- `1` — Basic Attack
- `2` / `3` — Class Combat Skills (Levels 1 and 4)
- `4` — Toggle Combat Item tray
- `5` — Run Away
- `Space` — Adventure Again in the current zone (guarded when Beaten Up / critically low HP)

## Project Structure

```text
src/
  engine/     Pure, DOM-free deterministic RPG core (seeded RNG, stats/leveling,
              organs + overdrink/86'd lockout, 5-element combat math, crafting,
              adventures/non-combats, daytime rest, daily rollover)
  content/    Typed Vertical Slice data registries (items, skills, monsters,
              non-combats, zones, recipes, companions, quests, shops, starter kits)
  ui/         Vanilla TS 3-pane receipt-paper UI, mobile sticky status strip,
              keyboard shortcuts, localStorage persistence, and inline SVG art
tests/        Vitest suites covering formulas, organ rules, content integrity,
              SVG art, E2E slice flows, L1 win-rate balance, and 3-class simulations
docs/         GDD.md, BRIEF.md, and PROGRESS.md
```
