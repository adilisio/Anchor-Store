# Anchor Store '97

A comedic, daily-turn browser RPG set inside a cursed suburban shopping mall frozen on **Friday, October 17, 1997** — built with vanilla TypeScript, Vite, Vitest, and procedural hand-drawn wobbly-ink SVG art.

This build covers **Zones 1–6 through Level 6** from [docs/GDD.md](docs/GDD.md): 3 playable classes (**Security**, **Goth**, **Hustler**) with Levels 1, 2, 4, and 6 skills; 6 sequential Mall Directory wings (**The Wishing Fountain**, **The Food Court**, **Department Store Ground Floor**, **Video Rental & Electronics**, **The Arcade & Neon Carpet**, and **Anchor Store Clearance Basement**) with 4 bosses and elemental prep gates; the Level 5 Service Corridor Organ Upgrade; full 10/10/10 Stomach/Liver/Jitters turn economy with cap-only nightcap overdrink lockout; Tier 1, Tier 2, and Tier 3 crafting; 2 shops; live paper-doll SVG hero equipment layers; and bespoke hand-drawn wobbly-ink SVG doodles for all 22 monsters and 6 wings.

**Play online:** https://adilisio.github.io/Anchor-Store/ (auto-deploys from `main` via GitHub Actions)

## Quick Start

```bash
npm install
npm run dev
```

Open the local Vite URL printed in your terminal (typically `http://localhost:5173`). Progress auto-saves to `localStorage` (with automatic `v1 → v2` save migration), and the right sidebar includes a **`[Dev: Next Day >>]`** button to simulate daily rollover on demand.

## Scripts

- `npm run dev` — Start the local Vite development server.
- `npm test` — Run all Vitest unit, content-integrity, SVG art, E2E, L1 balance, and 3-class multi-day simulation tests.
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
              v1->v2 save migration, organs + cap-only overdrink/86'd lockout,
              5-element combat math, boss prep gates, Tier 1-3 crafting,
              adventures/non-combats, daytime fountain rest, daily rollover)
  content/    Typed Zones 1-6 data registries (items, skills, monsters, bosses,
              non-combats, zones, recipes, companions, quests, shops, starter kits)
  ui/         Vanilla TS 3-pane receipt-paper UI, mobile sticky status strip,
              keyboard shortcuts, localStorage persistence, and inline SVG art
tests/        Vitest suites covering formulas, organ rules, L6 passives, save
              migration, boss gates, SVG art, E2E flows, L1 win-rate, and
              3-class multi-day Zones 1-6 campaign simulations
docs/         GDD.md, BRIEF.md, and PROGRESS.md
```
