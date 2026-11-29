import { describe, expect, it } from 'vitest';
import {
  addItem,
  applyOrganUpgrade,
  canAdventure,
  canConsumeItem,
  consumeItem,
  createNewCharacter,
  getDisplayedLiver,
  getOrganCaps,
  performRollover,
  startAdventure,
} from '../src/engine/index';
import { createTestContent } from './fixtures';

describe('Organ Rules (10/10/10) & Exact Cap Overdrink / 86d Lockout', () => {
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

  it('blocks overdrinking before cap (e.g. 8/10 + size 3 or 9/10 + size 2), and allows Nightcap ONLY at liver === maxLiver', () => {
    const state = createNewCharacter({ name: 'Vince', playerClass: 'hustler', seed: 3 }, content);
    addItem(state, 'dumpster_malt', 6); // size 2
    addItem(state, 'contraband_margarita', 2); // size 3
    addItem(state, 'tiny_nip', 2); // size 1

    // Fill to 8/10 Liver
    for (let i = 0; i < 4; i++) {
      expect(consumeItem(state, 'dumpster_malt', content).ok).toBe(true);
    }
    expect(state.organs.liver).toBe(8);

    // At 8/10, size-3 Margarita would overshoot cap while NOT at cap -> REJECTED!
    const preCapOvershoot = canConsumeItem(state, content.items.contraband_margarita);
    expect(preCapOvershoot.allowed).toBe(false);
    expect(consumeItem(state, 'contraband_margarita', content).ok).toBe(false);

    // At 9/10, size-2 Malt would overshoot cap while NOT at cap -> REJECTED!
    expect(consumeItem(state, 'tiny_nip', content).ok).toBe(true);
    expect(state.organs.liver).toBe(9);
    expect(canConsumeItem(state, content.items.dumpster_malt).allowed).toBe(false);

    // Reach exact 10/10 cap
    expect(consumeItem(state, 'tiny_nip', content).ok).toBe(true);
    expect(state.organs.liver).toBe(10);
    expect(state.passedOut).toBe(false);
    expect(canAdventure(state, 'wishing_fountain', content).allowed).toBe(true);

    // Now at 10/10 cap, size-3 Nightcap Margarita IS allowed, grants full Minutes, clamps liver to 11 (maxLiver + 1), sets 86'd!
    const minsBefore = state.minutes;
    const over = consumeItem(state, 'contraband_margarita', content);
    expect(over.ok).toBe(true);
    expect(over.data!.overdrunk).toBe(true);
    expect(over.data!.minutesGained).toBeGreaterThanOrEqual(8);
    expect(over.data!.minutesGained).toBeLessThanOrEqual(10);
    expect(state.minutes).toBe(minsBefore + over.data!.minutesGained);
    expect(state.organs.liver).toBe(11);
    expect(getDisplayedLiver(state)).toBe(11);
    expect(state.passedOut).toBe(true);

    // Further drinking is blocked
    expect(consumeItem(state, 'contraband_margarita', content).ok).toBe(false);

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

  it('respects organ cap upgrades including Laminated Fake ID (+3 Liver -> overdrink at 13/13 -> displays 14)', () => {
    const state = createNewCharacter({ name: 'Vince', playerClass: 'hustler', seed: 4 }, content);
    applyOrganUpgrade(state, 'liver', 3);
    expect(getOrganCaps(state)).toEqual({ stomach: 10, liver: 13, jitters: 10 });

    state.organs.liver = 12;
    addItem(state, 'dumpster_malt', 1); // size 2 -> blocked at 12/13
    expect(canConsumeItem(state, content.items.dumpster_malt).allowed).toBe(false);

    state.organs.liver = 13; // exact cap
    const check = canConsumeItem(state, content.items.dumpster_malt);
    expect(check.allowed).toBe(true);
    expect(check.willOverdrink).toBe(true);
    expect(consumeItem(state, 'dumpster_malt', content).ok).toBe(true);
    expect(state.organs.liver).toBe(14);
    expect(getDisplayedLiver(state)).toBe(14);
    expect(state.passedOut).toBe(true);
  });
});
