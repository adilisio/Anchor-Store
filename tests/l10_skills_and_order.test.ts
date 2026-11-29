import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  awardSubstats,
  createDevZone7State,
  createNewCharacter,
  describeSkillFormula,
  getDerivedStats,
  getSkillMpCost,
  performCombatAction,
  startCombat,
} from '../src/engine/index';

describe("Level 10 Skills (Citizen's Arrest, Backroom Void, Liquidation Sale) & Quest-Offer Ordering", () => {
  it("Security L10 Citizen's Arrest deals 2x damage against Cited or Stunned enemies", () => {
    const baseSec = createNewCharacter({ name: 'PaulA', playerClass: 'security', seed: 1001 }, CONTENT);
    awardSubstats(baseSec, { guts: 810, edge: 405, hustle: 405 }, CONTENT);
    expect(baseSec.level).toBe(10);
    expect(baseSec.learnedSkillIds).toContain('citizens_arrest');
    expect(describeSkillFormula(CONTENT.skills.citizens_arrest)).toContain('2× damage vs Stunned or Cited');

    startCombat(baseSec, 'novelty_wing', 'lava_lamp_hierophant', CONTENT);
    baseSec.activeCombat!.enemy.hp = 500;
    baseSec.activeCombat!.enemy.maxHp = 500;
    const hpBeforeNormal = baseSec.activeCombat!.enemy.hp;
    performCombatAction(baseSec, { type: 'skill', skillId: 'citizens_arrest' }, CONTENT);
    const dmgNormal = hpBeforeNormal - baseSec.activeCombat!.enemy.hp;

    // Identical seed & setup, but enemy is Stunned (not Cited so Defense is identical!)
    const stunSec = createNewCharacter({ name: 'PaulB', playerClass: 'security', seed: 1001 }, CONTENT);
    awardSubstats(stunSec, { guts: 810, edge: 405, hustle: 405 }, CONTENT);
    startCombat(stunSec, 'novelty_wing', 'lava_lamp_hierophant', CONTENT);
    stunSec.activeCombat!.enemy.hp = 500;
    stunSec.activeCombat!.enemy.maxHp = 500;
    stunSec.activeCombat!.enemy.stunTurns = 1;
    const hpBeforeStun = stunSec.activeCombat!.enemy.hp;
    const resStun = performCombatAction(stunSec, { type: 'skill', skillId: 'citizens_arrest' }, CONTENT);
    const dmgStun = hpBeforeStun - stunSec.activeCombat!.enemy.hp;

    expect(resStun.messages.join(' ')).toContain('2x STUN/CITED FINISHER!');
    expect(dmgStun).toBeGreaterThanOrEqual(dmgNormal * 1.9);
  });

  it('Goth L10 Backroom Void deals Static+Perfume dual-element nuke and refunds 50% MP on overkill', () => {
    const goth = createNewCharacter({ name: 'Raven', playerClass: 'goth', seed: 1002 }, CONTENT);
    awardSubstats(goth, { guts: 405, edge: 810, hustle: 405 }, CONTENT);
    expect(goth.level).toBe(10);
    expect(goth.learnedSkillIds).toContain('backroom_void');
    expect(describeSkillFormula(CONTENT.skills.backroom_void)).toContain('Static + Perfume');
    expect(describeSkillFormula(CONTENT.skills.backroom_void)).toContain('Refunds 50% of MP cost on overkill');

    startCombat(goth, 'wishing_fountain', 'feral_pigeon_mob', CONTENT);
    goth.activeCombat!.enemy.hp = 5;
    const derived = getDerivedStats(goth, CONTENT);
    const fullCost = getSkillMpCost(CONTENT.skills.backroom_void, derived.maxMp);
    expect(fullCost).toBeGreaterThan(CONTENT.skills.backroom_void.mpCost);
    const mpBefore = goth.mp;
    const res = performCombatAction(goth, { type: 'skill', skillId: 'backroom_void' }, CONTENT);
    expect(res.ok, res.error).toBe(true);
    expect(res.data?.outcome).toBe('victory');
    expect(res.messages.join(' ')).toContain('Overkill!');
    // Refunds 50% of the Max-MP-scaled cost on overkill
    const expectedRefund = Math.floor((fullCost * 50) / 100);
    expect(goth.mp).toBe(mpBefore - fullCost + expectedRefund);
  });

  it('Hustler L10 Liquidation Sale fires a 3-hit guaranteed-crit barrage scaling with Quarters without spending Quarters', () => {
    const poor = createNewCharacter({ name: 'VinceA', playerClass: 'hustler', seed: 1003 }, CONTENT);
    awardSubstats(poor, { guts: 405, edge: 405, hustle: 810 }, CONTENT);
    poor.quarters = 0;
    expect(poor.level).toBe(10);
    expect(poor.learnedSkillIds).toContain('liquidation_sale');

    startCombat(poor, 'novelty_wing', 'lava_lamp_hierophant', CONTENT);
    poor.activeCombat!.enemy.hp = 800;
    poor.activeCombat!.enemy.maxHp = 800;
    const poorRes = performCombatAction(poor, { type: 'skill', skillId: 'liquidation_sale' }, CONTENT);
    const poorDmg = 800 - poor.activeCombat!.enemy.hp;
    expect(poorRes.messages.join(' ')).toContain('3 HITS:');
    expect(poorRes.messages.join(' ')).toContain('CRIT!');

    const rich = createNewCharacter({ name: 'VinceB', playerClass: 'hustler', seed: 1003 }, CONTENT);
    awardSubstats(rich, { guts: 405, edge: 405, hustle: 810 }, CONTENT);
    rich.quarters = 400;
    startCombat(rich, 'novelty_wing', 'lava_lamp_hierophant', CONTENT);
    rich.activeCombat!.enemy.hp = 800;
    rich.activeCombat!.enemy.maxHp = 800;
    const richRes = performCombatAction(rich, { type: 'skill', skillId: 'liquidation_sale' }, CONTENT);
    const richDmg = 800 - rich.activeCombat!.enemy.hp;

    expect(richRes.messages.join(' ')).toContain('+15Q BONUS/HIT');
    expect(richDmg).toBeGreaterThan(poorDmg + 30);
    // Quarters are NOT consumed
    expect(rich.quarters).toBe(400);
  });

  it('Dev Jump (a) leaves Quest 7 offer unseen so Marlene offer always precedes first Novelty Wing encounter', () => {
    const z7 = createDevZone7State(CONTENT, 'goth');
    expect(z7.quests.banish_lava_lamp_cult?.status).toBe('active');
    expect(z7.seenQuestOfferIds).toContain('thaw_the_thermostat');
    expect(z7.seenQuestOfferIds).not.toContain('banish_lava_lamp_cult');
  });
});
