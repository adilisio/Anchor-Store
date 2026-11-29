import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  CAMPAIGN_MAX_LEVEL,
  SAVE_VERSION,
  awardSubstats,
  calcBaseMaxHp,
  calcBaseMaxMp,
  createNewCharacter,
  deserializeState,
  getDerivedStats,
  getPrimeStat,
  getUnlockedMallPerks,
  levelFromMainSubstats,
  serializeState,
  substatsRequiredForLevel,
  syncMigratedState,
  addItem,
  equipItem,
  addOrRefreshBuff,
} from '../src/engine/index';
import { createTestContent } from './fixtures';

describe('Stats, HP/MP formulas, Level 6 Cap, L6 Passives & Save Migration', () => {
  const content = createTestContent();

  it('maps each class to its GDD prime stat', () => {
    expect(getPrimeStat('security')).toBe('guts');
    expect(getPrimeStat('goth')).toBe('edge');
    expect(getPrimeStat('hustler')).toBe('hustle');
  });

  it('implements exact (L - 1)^2 * 10 leveling thresholds and Level 10 campaign cap', () => {
    expect(CAMPAIGN_MAX_LEVEL).toBe(10);
    expect(substatsRequiredForLevel(1)).toBe(0);
    expect(substatsRequiredForLevel(2)).toBe(10);
    expect(substatsRequiredForLevel(3)).toBe(40);
    expect(substatsRequiredForLevel(4)).toBe(90);
    expect(substatsRequiredForLevel(5)).toBe(160);
    expect(substatsRequiredForLevel(6)).toBe(250);
    expect(substatsRequiredForLevel(7)).toBe(360);
    expect(substatsRequiredForLevel(8)).toBe(490);
    expect(substatsRequiredForLevel(9)).toBe(640);
    expect(substatsRequiredForLevel(10)).toBe(810);

    expect(levelFromMainSubstats(0)).toBe(1);
    expect(levelFromMainSubstats(9)).toBe(1);
    expect(levelFromMainSubstats(10)).toBe(2);
    expect(levelFromMainSubstats(39)).toBe(2);
    expect(levelFromMainSubstats(40)).toBe(3);
    expect(levelFromMainSubstats(89)).toBe(3);
    expect(levelFromMainSubstats(90)).toBe(4);
    expect(levelFromMainSubstats(159)).toBe(4);
    expect(levelFromMainSubstats(160)).toBe(5);
    expect(levelFromMainSubstats(249)).toBe(5);
    expect(levelFromMainSubstats(250)).toBe(6);
    expect(levelFromMainSubstats(360)).toBe(7);
    expect(levelFromMainSubstats(490)).toBe(8);
    expect(levelFromMainSubstats(640)).toBe(9);
    expect(levelFromMainSubstats(810)).toBe(10);
    // Campaign cap defaults to Level 10
    expect(levelFromMainSubstats(1200)).toBe(10);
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

  it('unlocks class skills at Levels 1, 2, 4, 6, and 8 and caps at Level 10', () => {
    const sec = createNewCharacter({ name: 'Paul', playerClass: 'security' }, CONTENT);
    expect(sec.level).toBe(1);
    expect(sec.learnedSkillIds).toEqual(['maglite_bonk']);

    // Level 2 (10 Guts substats)
    const r2 = awardSubstats(sec, { guts: 10 }, CONTENT);
    expect(r2.leveledUp).toBe(true);
    expect(r2.newLevel).toBe(2);
    expect(sec.learnedSkillIds).toContain('food_court_clearance');

    // Level 3 (40) - no new skill, grants L3 Mall Perk
    const r3 = awardSubstats(sec, { guts: 30 }, CONTENT);
    expect(r3.newLevel).toBe(3);
    expect(r3.unlockedSkillNames).toEqual([]);
    expect(r3.grantedPerks.length).toBe(1);

    // Level 4 (90)
    const r4 = awardSubstats(sec, { guts: 50 }, CONTENT);
    expect(r4.newLevel).toBe(4);
    expect(sec.learnedSkillIds).toContain('write_a_citation');

    // Level 6 (250) -> Polyester Uniform
    const r6 = awardSubstats(sec, { guts: 160 }, CONTENT);
    expect(r6.newLevel).toBe(6);
    expect(sec.learnedSkillIds).toContain('polyester_uniform');

    // Level 8 (490) -> Mall Walker Pace
    const r8 = awardSubstats(sec, { guts: 240 }, CONTENT);
    expect(r8.newLevel).toBe(8);
    expect(sec.learnedSkillIds).toContain('mall_walker_pace');

    // Level 10 (810) and cap beyond 810
    const r10 = awardSubstats(sec, { guts: 320 }, CONTENT);
    expect(r10.newLevel).toBe(10);

    const rCap = awardSubstats(sec, { guts: 400 }, CONTENT);
    expect(rCap.leveledUp).toBe(false);
    expect(sec.level).toBe(10);
  });

  it('applies all three Level 6 passive skills cleanly in derived stats', () => {
    // 1. Security L6: Polyester Uniform (+25% Max HP, +2 Grease & A/C res)
    const sec = createNewCharacter({ name: 'Paul', playerClass: 'security' }, CONTENT);
    awardSubstats(sec, { guts: 249 }, CONTENT); // L5 right before L6
    const secBefore = getDerivedStats(sec, CONTENT);
    awardSubstats(sec, { guts: 1 }, CONTENT); // Hits L6 (250)
    expect(sec.learnedSkillIds).toContain('polyester_uniform');
    const secAfter = getDerivedStats(sec, CONTENT);
    const secPerkFlatHp = getUnlockedMallPerks('security', 6, CONTENT).reduce(
      (sum, p) => sum + (p.modifiers.maxHp ?? 0),
      0,
    );
    const expectedBaseHp = calcBaseMaxHp(secAfter.effectiveStats.guts, 'security');
    expect(secAfter.maxHp).toBe(Math.floor(expectedBaseHp * 1.25) + secPerkFlatHp);
    expect(secAfter.maxHp).toBeGreaterThan(secBefore.maxHp);
    expect(secAfter.resistances.grease).toBe(secBefore.resistances.grease + 2);
    expect(secAfter.resistances.ac).toBe(secBefore.resistances.ac + 2);

    // 2. Goth L6: Dead Inside (+25% Max MP, +2 Static & Cringe res)
    const goth = createNewCharacter({ name: 'Raven', playerClass: 'goth' }, CONTENT);
    awardSubstats(goth, { edge: 249 }, CONTENT);
    const gothBefore = getDerivedStats(goth, CONTENT);
    awardSubstats(goth, { edge: 1 }, CONTENT);
    expect(goth.learnedSkillIds).toContain('dead_inside');
    const gothAfter = getDerivedStats(goth, CONTENT);
    const gothPerkFlatMp = getUnlockedMallPerks('goth', 6, CONTENT).reduce(
      (sum, p) => sum + (p.modifiers.maxMp ?? 0),
      0,
    );
    const expectedBaseMp = calcBaseMaxMp(gothAfter.effectiveStats.edge, 'goth');
    expect(gothAfter.maxMp).toBe(Math.floor(expectedBaseMp * 1.25) + gothPerkFlatMp);
    expect(gothAfter.maxMp).toBeGreaterThan(gothBefore.maxMp);
    expect(gothAfter.resistances.static).toBe(gothBefore.resistances.static + 2);
    expect(gothAfter.resistances.cringe).toBe(gothBefore.resistances.cringe + 2);

    // 3. Hustler L6: Smooth Talker (+15% Crit, +15% Dodge, +20% Quarters, +15% Item Drops)
    const hus = createNewCharacter({ name: 'Vince', playerClass: 'hustler' }, CONTENT);
    awardSubstats(hus, { hustle: 249 }, CONTENT);
    const husBefore = getDerivedStats(hus, CONTENT);
    awardSubstats(hus, { hustle: 1 }, CONTENT);
    expect(hus.learnedSkillIds).toContain('smooth_talker');
    const husAfter = getDerivedStats(hus, CONTENT);
    expect(husAfter.critChance).toBe(husBefore.critChance + 15);
    expect(husAfter.dodgeChance).toBe(husBefore.dodgeChance + 15);
    expect(husAfter.quartersPct).toBe(husBefore.quartersPct + 20);
    expect(husAfter.itemDropPct).toBe(husBefore.itemDropPct + 15);
  });

  it('migrates v1 saves (maxLevel=4) to v2 (maxLevel=6) while preserving all progress', () => {
    const legacy = createNewCharacter({ name: 'OldSave', playerClass: 'goth' }, CONTENT);
    // Simulate a v1 save capped at level 4 with 260 banked Edge substats and Spritzer Gauntlet done
    legacy.version = 1;
    legacy.maxLevel = 4;
    legacy.level = 4;
    legacy.substats.edge = 260;
    legacy.quarters = 123;
    legacy.unlockedZoneIds = ['wishing_fountain', 'food_court', 'dept_store'];
    legacy.quests = {
      clear_the_drain: { questId: 'clear_the_drain', status: 'completed', progress: 4, bossDefeated: false },
      break_sample_cartel: { questId: 'break_sample_cartel', status: 'completed', progress: 5, bossDefeated: true },
      spritzer_gauntlet: { questId: 'spritzer_gauntlet', status: 'completed', progress: 6, bossDefeated: false },
    };
    // Remove v2-only field to mimic raw v1 JSON
    const rawObj = JSON.parse(serializeState(legacy)) as Record<string, unknown>;
    delete rawObj.organUpgradeChosen;

    const loaded = deserializeState(JSON.stringify(rawObj));
    expect(loaded.version).toBe(SAVE_VERSION);
    expect(loaded.maxLevel).toBe(10);
    expect(loaded.level).toBe(6);
    expect(loaded.quarters).toBe(123);
    expect(loaded.organUpgradeChosen).toBeNull();
    expect(loaded.unlockedZoneIds).toContain('video_rental');

    syncMigratedState(loaded, CONTENT);
    expect(loaded.learnedSkillIds).toContain('dead_inside');
    expect(loaded.quests.rewind_cursed_tape?.status).toBe('active');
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
