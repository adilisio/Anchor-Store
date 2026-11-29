import { describe, expect, it } from 'vitest';
import {
  addItem,
  applyOrganUpgrade,
  canAdventure,
  canConsumeItem,
  consumeItem,
  createNewCharacter,
  getOrganCaps,
  performRollover,
  startAdventure,
} from '../src/engine/index';
import { createTestContent } from './fixtures';

describe('Organ Rules (10/10/10) & Overdrink / 86d Lockout', () => {
  const content = createTestContent();

  it('enforces hard cap of 10 on Food (Stomach)', () => {
    const state = createNewCharacter({ name: 'Paul', playerClass: 'security', seed: 1 }, content);
    addItem(state, 'cold_pretzel', 6); // size 2 each
    addItem(state, 'mini_mint', 2); // size 1 each

    // Eat 5 pretzels -> 10/10 stomach
    for (let i = 0; i < 5; i++) {
      const res = consumeItem(state, 'cold_pretzel', content);
      expect(res.ok).toBe(true);
      expect(res.data!.minutesGained).toBeGreaterThanOrEqual(3);
      expect(res.data!.minutesGained).toBeLessThanOrEqual(4);
    }
    expect(state.organs.stomach).toBe(10);

    // 6th pretzel or even size-1 mint is hard blocked
    const blocked = consumeItem(state, 'mini_mint', content);
    expect(blocked.ok).toBe(false);
    expect(state.organs.stomach).toBe(10);

    // Also blocks eating a size-2 item at 9/10 stomach
    state.organs.stomach = 9;
    expect(canConsumeItem(state, content.items.cold_pretzel).allowed).toBe(false);
  });

  it('enforces hard cap of 10 on Buzz (Jitters) and restores MP + grants buffs', () => {
    const state = createNewCharacter({ name: 'Raven', playerClass: 'goth', seed: 2 }, content);
    state.mp = 0;
    addItem(state, 'pixy_surge', 4); // size 3 each, +20 MP, +25% Spell Dmg
    addItem(state, 'flat_surge', 2); // size 2 each, +10 MP

    // 3x size 3 = 9 Jitters
    for (let i = 0; i < 3; i++) {
      const res = consumeItem(state, 'pixy_surge', content);
      expect(res.ok).toBe(true);
    }
    expect(state.organs.jitters).toBe(9);
    expect(state.mp).toBeGreaterThan(0);
    expect(state.buffs.find((b) => b.id === 'surge_buzz')?.remainingMinutes).toBe(30);

    // Size-2 Buzz at 9/10 is blocked (hard cap)
    const blocked = consumeItem(state, 'flat_surge', content);
    expect(blocked.ok).toBe(false);
    expect(state.organs.jitters).toBe(9);
  });

  it('allows one Booze overdrink to 11 (or nightcap), grants Minutes, and locks adventuring until rollover', () => {
    const state = createNewCharacter({ name: 'Vince', playerClass: 'hustler', seed: 3 }, content);
    addItem(state, 'dumpster_malt', 5); // size 2 -> 10/10
    addItem(state, 'tiny_nip', 2); // size 1 -> 11/10 overdrink

    for (let i = 0; i < 5; i++) {
      const res = consumeItem(state, 'dumpster_malt', content);
      expect(res.ok).toBe(true);
      expect(res.data!.overdrunk).toBe(false);
    }
    expect(state.organs.liver).toBe(10);
    expect(state.passedOut).toBe(false);
    expect(canAdventure(state, 'wishing_fountain', content).allowed).toBe(true);

    const minsBeforeOverdrink = state.minutes;

    // Overdrink to 11: succeeds, grants Minutes, sets passedOut = true
    const over = consumeItem(state, 'tiny_nip', content);
    expect(over.ok).toBe(true);
    expect(over.data!.overdrunk).toBe(true);
    expect(over.data!.minutesGained).toBe(2);
    expect(state.minutes).toBe(minsBeforeOverdrink + 2);
    expect(state.organs.liver).toBe(11);
    expect(state.passedOut).toBe(true);

    // Further drinking is blocked
    const secondOver = consumeItem(state, 'tiny_nip', content);
    expect(secondOver.ok).toBe(false);
    expect(state.organs.liver).toBe(11);

    // Adventuring is locked until rollover
    const advBlocked = startAdventure(state, 'wishing_fountain', content);
    expect(advBlocked.ok).toBe(false);
    expect(advBlocked.error).toContain("86'd");

    // Rollover clears 86'd lockout and organs
    performRollover(state, content);
    expect(state.passedOut).toBe(false);
    expect(state.organs.liver).toBe(0);
    expect(canAdventure(state, 'wishing_fountain', content).allowed).toBe(true);
  });

  it('supports high-yield Nightcap drink at 10/10 Liver', () => {
    const state = createNewCharacter({ name: 'Vince', playerClass: 'hustler', seed: 4 }, content);
    state.organs.liver = 10;
    addItem(state, 'contraband_margarita', 1); // size 3, 8-10 Minutes

    const minsBefore = state.minutes;
    const res = consumeItem(state, 'contraband_margarita', content);
    expect(res.ok).toBe(true);
    expect(res.data!.overdrunk).toBe(true);
    expect(res.data!.minutesGained).toBeGreaterThanOrEqual(8);
    expect(res.data!.minutesGained).toBeLessThanOrEqual(10);
    expect(state.minutes).toBe(minsBefore + res.data!.minutesGained);
    expect(state.organs.liver).toBe(13);
    expect(state.passedOut).toBe(true);
  });

  it('respects organ cap upgrades', () => {
    const state = createNewCharacter({ name: 'Paul', playerClass: 'security' }, content);
    applyOrganUpgrade(state, 'stomach', 3);
    expect(getOrganCaps(state)).toEqual({ stomach: 13, liver: 10, jitters: 10 });
  });
});
