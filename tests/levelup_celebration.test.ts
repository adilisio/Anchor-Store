/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  awardSubstats,
  createNewCharacter,
  getDerivedStats,
  getLevelXpProgress,
} from '../src/engine/index';
import { playLevelUpJingle } from '../src/ui/audio';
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

    awardSubstats(state, { guts: 300 }, CONTENT); // Level 6 MAX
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
});
