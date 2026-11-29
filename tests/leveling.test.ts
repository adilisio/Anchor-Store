import { describe, expect, it } from 'vitest';
import {
  awardSubstats,
  calcBaseMaxHp,
  calcBaseMaxMp,
  createNewCharacter,
  getDerivedStats,
  getPrimeStat,
  levelFromMainSubstats,
  substatsRequiredForLevel,
  addItem,
  equipItem,
  addOrRefreshBuff,
} from '../src/engine/index';
import { createTestContent } from './fixtures';

describe('Stats, HP/MP formulas, and Leveling', () => {
  const content = createTestContent();

  it('maps each class to its GDD prime stat', () => {
    expect(getPrimeStat('security')).toBe('guts');
    expect(getPrimeStat('goth')).toBe('edge');
    expect(getPrimeStat('hustler')).toBe('hustle');
  });

  it('implements exact (L - 1)^2 * 10 leveling thresholds and Level 4 slice cap', () => {
    expect(substatsRequiredForLevel(1)).toBe(0);
    expect(substatsRequiredForLevel(2)).toBe(10);
    expect(substatsRequiredForLevel(3)).toBe(40);
    expect(substatsRequiredForLevel(4)).toBe(90);
    expect(substatsRequiredForLevel(5)).toBe(160);
    expect(substatsRequiredForLevel(10)).toBe(810);

    expect(levelFromMainSubstats(0)).toBe(1);
    expect(levelFromMainSubstats(9)).toBe(1);
    expect(levelFromMainSubstats(10)).toBe(2);
    expect(levelFromMainSubstats(39)).toBe(2);
    expect(levelFromMainSubstats(40)).toBe(3);
    expect(levelFromMainSubstats(89)).toBe(3);
    expect(levelFromMainSubstats(90)).toBe(4);
    // Slice cap defaults to Level 4
    expect(levelFromMainSubstats(250)).toBe(4);
    // Higher cap works when passed explicitly
    expect(levelFromMainSubstats(810, 10)).toBe(10);
  });

  it('computes exact GDD Max HP and Max MP formulas with +50% class multipliers', () => {
    // Base Max HP = floor(Guts * 1.5) + 10; Security +50%
    expect(calcBaseMaxHp(6, 'goth')).toBe(Math.floor(6 * 1.5) + 10); // 19
    expect(calcBaseMaxHp(6, 'hustler')).toBe(19);
    expect(calcBaseMaxHp(6, 'security')).toBe(Math.floor(19 * 1.5)); // 28

    // Base Max MP = floor(Edge * 1.5) + 5; Goth +50%
    expect(calcBaseMaxMp(6, 'security')).toBe(Math.floor(6 * 1.5) + 5); // 14
    expect(calcBaseMaxMp(6, 'hustler')).toBe(14);
    expect(calcBaseMaxMp(6, 'goth')).toBe(Math.floor(14 * 1.5)); // 21
  });

  it('unlocks class skills at Levels 1, 2, and 4 and caps at Level 4', () => {
    const sec = createNewCharacter({ name: 'Paul', playerClass: 'security' }, content);
    expect(sec.level).toBe(1);
    expect(sec.learnedSkillIds).toEqual(['maglite_bonk']);

    // Reach Level 2 (10 Guts substats)
    const r2 = awardSubstats(sec, { guts: 10 }, content);
    expect(r2.leveledUp).toBe(true);
    expect(r2.newLevel).toBe(2);
    expect(sec.learnedSkillIds).toContain('food_court_clearance');

    // Reach Level 3 (40 Guts substats) - no new skill at Level 3
    const r3 = awardSubstats(sec, { guts: 30 }, content);
    expect(r3.newLevel).toBe(3);
    expect(r3.unlockedSkillNames).toEqual([]);

    // Reach Level 4 (90 Guts substats)
    const r4 = awardSubstats(sec, { guts: 50 }, content);
    expect(r4.newLevel).toBe(4);
    expect(sec.learnedSkillIds).toContain('write_a_citation');

    // Substats beyond 160 remain capped at Level 4
    const rCap = awardSubstats(sec, { guts: 200 }, content);
    expect(rCap.leveledUp).toBe(false);
    expect(sec.level).toBe(4);
  });

  it('applies equipment and active buff modifiers to derived stats', () => {
    const state = createNewCharacter({ name: 'Raven', playerClass: 'goth' }, content);
    const baseDerived = getDerivedStats(state, content);

    addItem(state, 'visor', 1);
    equipItem(state, 'visor', content);
    addOrRefreshBuff(state, {
      id: 'test_buff',
      name: 'Test Buff',
      description: '+3 Guts, +25% Spell Dmg',
      durationMinutes: 5,
      modifiers: { guts: 3, spellDamagePct: 25 },
    });

    const buffed = getDerivedStats(state, content);
    expect(buffed.effectiveStats.guts).toBe(baseDerived.effectiveStats.guts + 3);
    expect(buffed.effectiveStats.hustle).toBe(baseDerived.effectiveStats.hustle + 1);
    expect(buffed.armor).toBe(2);
    expect(buffed.resistances.perfume).toBe(2);
    expect(buffed.spellDamagePct).toBe(25);
  });
});
