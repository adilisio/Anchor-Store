/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import type { PlayerClass } from '../src/content/types';
import {
  awardSubstats,
  createNewCharacter,
  distributeTotalSubstats,
  getDerivedStats,
  getLevelXpProgress,
  getPrimeStat,
  substatsRequiredForLevel,
} from '../src/engine/index';
import { playLevelUpJingle } from '../src/ui/audio';
import { escapeHtml } from '../src/ui/helpers';
import { renderOverlayModal } from '../src/ui/overlayQueue';
import { renderLeftSidebar } from '../src/ui/renderSidebar';

const CSS_FILES = import.meta.glob('../src/ui/styles.css', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;
const stylesCssRaw = Object.values(CSS_FILES)[0] ?? '';

describe('Part 3: Level-Up Celebration, Old->New Stats, Audio Mute, Reduced Motion & Sidebar XP Bar', () => {
  it('computes accurate sidebar XP progress for L1, mid-level, and MAX level', () => {
    const state = createNewCharacter({ name: 'Paul', playerClass: 'security', seed: 12 }, CONTENT);
    const p1 = getLevelXpProgress(state);
    expect(p1.prime).toBe('guts');
    expect(p1.intoLevel).toBe(0);
    expect(p1.neededForLevel).toBe(10);
    expect(p1.remaining).toBe(10);
    expect(p1.isMaxLevel).toBe(false);

    awardSubstats(state, { guts: 25 }, CONTENT); // Level 2 (10..40 -> 15/30 = 50%)
    const p2 = getLevelXpProgress(state);
    expect(state.level).toBe(2);
    expect(p2.intoLevel).toBe(15);
    expect(p2.neededForLevel).toBe(30);
    expect(p2.pct).toBe(50);

    awardSubstats(state, { guts: 810 }, CONTENT); // Level 10 MAX
    const pMax = getLevelXpProgress(state);
    expect(pMax.isMaxLevel).toBe(true);
    expect(pMax.pct).toBe(100);
  });

  it('renders Level-Up celebration with SVG burst, hero bounce, old->new stats, unlocked skill + Try it hint, and mute toggle', () => {
    const state = createNewCharacter({ name: 'Paul', playerClass: 'security', seed: 33 }, CONTENT);
    const beforeD = getDerivedStats(state, CONTENT);
    awardSubstats(state, { guts: 10 }, CONTENT); // Level 1 -> Level 2 (unlocks food_court_clearance)
    const afterD = getDerivedStats(state, CONTENT);

    const html = renderOverlayModal(
      {
        kind: 'level_up',
        fromLevel: 1,
        toLevel: 2,
        unlockedSkillIds: ['food_court_clearance'],
        beforeStats: {
          maxHp: beforeD.maxHp,
          maxMp: beforeD.maxMp,
          guts: beforeD.effectiveStats.guts,
          edge: beforeD.effectiveStats.edge,
          hustle: beforeD.effectiveStats.hustle,
        },
        afterStats: {
          maxHp: afterD.maxHp,
          maxMp: afterD.maxMp,
          guts: afterD.effectiveStats.guts,
          edge: afterD.effectiveStats.edge,
          hustle: afterD.effectiveStats.hustle,
        },
      },
      state,
      CONTENT,
      0,
    );

    expect(html).toContain('LEVEL UP!');
    expect(html).toContain('levelup-confetti');
    expect(html).toContain('hero-celebrate');
    expect(html).toContain(`${beforeD.maxHp} &rarr; ${afterD.maxHp}`);
    expect(html).toContain(`${beforeD.effectiveStats.guts} &rarr; ${afterD.effectiveStats.guts}`);
    expect(html).toContain('Food Court Clearance');
    expect(html).toContain('Try it:');
    expect(html).toContain('data-action="toggle-mute"');
  });

  it('handles WebAudio jingle mute flag safely and respects prefers-reduced-motion in CSS', () => {
    expect(playLevelUpJingle(true)).toBe(false);
    // In headless Vitest without AudioContext, unmuted call gracefully returns false without throwing
    expect(() => playLevelUpJingle(false)).not.toThrow();

    expect(stylesCssRaw).toContain('prefers-reduced-motion: reduce');

    const state = createNewCharacter({ name: 'Raven', playerClass: 'goth', seed: 55 }, CONTENT);
    awardSubstats(state, { edge: 4 }, CONTENT);
    const sidebarOn = renderLeftSidebar(state, CONTENT, false);
    expect(sidebarOn).toContain('XP to Lvl 2');
    expect(sidebarOn).toContain('4 / 10');
    expect(sidebarOn).toContain('Sound: ON');

    state.muted = true;
    const sidebarMuted = renderLeftSidebar(state, CONTENT, false);
    expect(sidebarMuted).toContain('Sound: MUTED');
  });

  it('guarantees real whole-level stat gains, full HP/MP restore, and Level 3/5/7/9 Mall Perks for every class across Levels 2-10', () => {
    const classes: PlayerClass[] = ['security', 'goth', 'hustler'];

    for (const playerClass of classes) {
      const state = createNewCharacter(
        { name: `Hero-${playerClass}`, playerClass, seed: 77 },
        CONTENT,
      );
      const prime = getPrimeStat(playerClass);
      const seenLevels: number[] = [];

      // Simulate realistic small fight-by-fight substat drips (including crossing non-squares 39->41, 89->91, ..., 809->811)
      while (state.level < 10) {
        // Damage HP/MP before every fight so we verify level-up restores both to full
        state.hp = 1;
        state.mp = 0;

        const prevLvl = state.level;
        const nextReq = substatsRequiredForLevel(prevLvl + 1);
        const remainingPrime = nextReq - state.substats[prime];
        // Drip small increments so the threshold tick crosses without hitting a perfect square
        const dripTotal = remainingPrime > 2 ? 4 : Math.max(2, remainingPrime * 2);
        const gains = distributeTotalSubstats(dripTotal, playerClass);
        const res = awardSubstats(state, gains, CONTENT);

        if (res.leveledUp) {
          seenLevels.push(res.newLevel);
          expect(res.levelUpSummary, `${playerClass} L${res.newLevel} missing summary`).toBeDefined();
          const summary = res.levelUpSummary!;
          expect(summary.fromLevel).toBe(prevLvl);
          expect(summary.toLevel).toBe(prevLvl + 1);

          // At least one stat (and specifically prime stat) strictly increased across the level
          const statIncreased =
            summary.afterStats.maxHp > summary.beforeStats.maxHp ||
            summary.afterStats.maxMp > summary.beforeStats.maxMp ||
            summary.afterStats.guts > summary.beforeStats.guts ||
            summary.afterStats.edge > summary.beforeStats.edge ||
            summary.afterStats.hustle > summary.beforeStats.hustle;
          expect(
            statIncreased,
            `${playerClass} L${prevLvl}->${res.newLevel} had zero stat gains: ${JSON.stringify(summary)}`,
          ).toBe(true);
          expect(summary.afterStats[prime]).toBeGreaterThan(summary.beforeStats[prime]);

          // Full HP & MP restore on every level-up
          const derived = getDerivedStats(state, CONTENT);
          expect(summary.restoredFullHpMp).toBe(true);
          expect(state.hp).toBe(derived.maxHp);
          expect(state.mp).toBe(derived.maxMp);

          // Levels 3, 5, 7, 9 grant a permanent Mall Perk; Levels 2, 4, 6, 8 unlock a class skill
          if (
            res.newLevel === 3 ||
            res.newLevel === 5 ||
            res.newLevel === 7 ||
            res.newLevel === 9
          ) {
            expect(summary.unlockedSkillIds).toEqual([]);
            expect(summary.grantedPerks.length).toBe(1);
          } else if (res.newLevel === 2 || res.newLevel === 4 || res.newLevel === 6 || res.newLevel === 8) {
            expect(summary.unlockedSkillIds.length).toBeGreaterThanOrEqual(1);
          }

          // Rendered celebration modal includes Full HP & MP Restored, +gain tag, and perk or skill card
          const modalHtml = renderOverlayModal(
            {
              kind: 'level_up',
              fromLevel: summary.fromLevel,
              toLevel: summary.toLevel,
              unlockedSkillIds: summary.unlockedSkillIds,
              grantedPerks: summary.grantedPerks,
              restoredFullHpMp: summary.restoredFullHpMp,
              beforeStats: summary.beforeStats,
              afterStats: summary.afterStats,
            },
            state,
            CONTENT,
            0,
          );
          expect(modalHtml).toContain('Full HP &amp; MP Restored!');
          expect(modalHtml).toContain('levelup-stat-row changed');
          if (summary.grantedPerks.length > 0) {
            expect(modalHtml).toContain('MALL PERK');
            expect(modalHtml).toContain(escapeHtml(summary.grantedPerks[0].name));
          } else if (summary.unlockedSkillIds.length > 0) {
            expect(modalHtml).toContain('NEW SKILL');
          }
        }
      }

      expect(seenLevels).toEqual([2, 3, 4, 5, 6, 7, 8, 9, 10]);
    }
  });
});
