import { describe, expect, it } from 'vitest';
import type { MallElement } from '../src/content/types';
import {
  ELEMENT_WEAKNESSES,
  addItem,
  applyElementalDamage,
  awardSubstats,
  calcElementalResistanceMultiplier,
  calcElementalResistedDamage,
  calcInitiativeChance,
  calcMonsterHitChance,
  calcPhysicalBaseDamage,
  calcPhysicalHitChance,
  createNewCharacter,
  equipItem,
  getDerivedStats,
  getEffectiveMonsterAttack,
  getEffectiveMonsterDefense,
  performCombatAction,
  startCombat,
  unlockCompanion,
  awardCompanionXp,
} from '../src/engine/index';
import { createTestContent } from './fixtures';

describe('Combat Math, 5 Elements, Status Effects & 9 Slice Skills', () => {
  const content = createTestContent();

  it('implements exact 5-element weakness (2x) and same-element (1 dmg) wheel', () => {
    const elements: MallElement[] = ['grease', 'ac', 'static', 'perfume', 'cringe'];

    for (const defender of elements) {
      // Same element always deals 1 damage
      const same = applyElementalDamage(50, defender, defender);
      expect(same).toEqual({ damage: 1, relation: 'same' });

      // Weaknesses deal 2x damage
      for (const weakTo of ELEMENT_WEAKNESSES[defender]) {
        const weak = applyElementalDamage(10, weakTo, defender);
        expect(weak).toEqual({ damage: 20, relation: 'weak' });
      }
    }

    // Specific GDD table spot-checks
    expect(applyElementalDamage(10, 'ac', 'grease').damage).toBe(20);
    expect(applyElementalDamage(10, 'perfume', 'grease').damage).toBe(20);
    expect(applyElementalDamage(10, 'grease', 'ac').damage).toBe(20);
    expect(applyElementalDamage(10, 'static', 'ac').damage).toBe(20);
    expect(applyElementalDamage(10, 'grease', 'static').damage).toBe(20);
    expect(applyElementalDamage(10, 'cringe', 'static').damage).toBe(20);
    expect(applyElementalDamage(10, 'ac', 'perfume').damage).toBe(20);
    expect(applyElementalDamage(10, 'cringe', 'perfume').damage).toBe(20);
    expect(applyElementalDamage(10, 'static', 'cringe').damage).toBe(20);
    expect(applyElementalDamage(10, 'perfume', 'cringe').damage).toBe(20);

    // Non-weak, non-same deals 1x
    expect(applyElementalDamage(10, 'static', 'grease')).toEqual({
      damage: 10,
      relation: 'normal',
    });
    expect(applyElementalDamage(10, 'neutral', 'grease')).toEqual({
      damage: 10,
      relation: 'normal',
    });
  });

  it('implements exact GDD Section 5 linear combat formulas', () => {
    // Initiative: clamp(50 + (Hustle - Monster Init) * 2 + Init Bonus, 5, 95)
    expect(calcInitiativeChance(10, 10, 0)).toBe(50);
    expect(calcInitiativeChance(15, 10, 10)).toBe(70);
    expect(calcInitiativeChance(100, 1, 0)).toBe(95);
    expect(calcInitiativeChance(1, 100, 0)).toBe(5);

    // Physical Hit %: clamp(50 + (Atk - Def) * 5, 10, 95)
    expect(calcPhysicalHitChance(10, 10)).toBe(50);
    expect(calcPhysicalHitChance(14, 10)).toBe(70);
    expect(calcPhysicalHitChance(50, 1)).toBe(95);
    expect(calcPhysicalHitChance(1, 50)).toBe(10);

    // Physical Base Damage: max(1, Atk - Def) + WeaponPower * Roll + FlatBonus
    expect(calcPhysicalBaseDamage(12, 8, 20, 0.2, 3)).toBe(4 + 4 + 3);
    expect(calcPhysicalBaseDamage(3, 10, 20, 0.15, 0)).toBe(1 + 3);

    // Elemental Resistance: Incoming * max(0.1, 1 - R / (R + 5))
    expect(calcElementalResistanceMultiplier(0)).toBe(1);
    expect(calcElementalResistanceMultiplier(5)).toBeCloseTo(0.5);
    expect(calcElementalResistedDamage(20, 5)).toBeCloseTo(10);
    expect(calcElementalResistanceMultiplier(100)).toBeCloseTo(0.1);
    expect(calcElementalResistedDamage(50, 100)).toBeCloseTo(5);

    // Blind reduces monster hit chance by 20%
    expect(calcMonsterHitChance(10, 10, 0, false)).toBe(50);
    expect(calcMonsterHitChance(10, 10, 0, true)).toBe(30);
  });

  it('resolves Security skills: Maglite Bonk (Stun) and Write a Citation (Cited -25% Atk/Def)', () => {
    const state = createNewCharacter({ name: 'Paul', playerClass: 'security', seed: 10 }, content);
    awardSubstats(state, { guts: 90 }, content); // Level 4 -> unlocks Write a Citation
    addItem(state, 'maglite', 1);
    equipItem(state, 'maglite', content);

    startCombat(state, 'food_court', 'sample_cartel_don', content);
    expect(state.activeCombat).not.toBeNull();

    // Write a Citation reduces monster Atk & Def by 25%
    const citeRes = performCombatAction(
      state,
      { type: 'skill', skillId: 'write_a_citation' },
      content,
    );
    expect(citeRes.ok).toBe(true);
    expect(state.activeCombat!.enemy.cited).toBe(true);
    expect(getEffectiveMonsterAttack(state.activeCombat!.enemy)).toBe(
      Math.round(10 * 0.75),
    );
    expect(getEffectiveMonsterDefense(state.activeCombat!.enemy)).toBe(
      Math.round(8 * 0.75),
    );

    // Verify Maglite Bonk can trigger Stun and skip enemy retaliation
    let observedStun = false;
    for (let seed = 1; seed <= 40; seed++) {
      const s = createNewCharacter({ name: 'Paul', playerClass: 'security', seed }, content);
      s.mp = 50;
      s.hp = 100;
      startCombat(s, 'food_court', 'sample_cartel_don', content);
      const hpBefore = s.hp;
      const res = performCombatAction(
        s,
        { type: 'skill', skillId: 'maglite_bonk' },
        content,
      );
      if (res.messages.some((m) => m.includes('Stunned and misses its turn'))) {
        observedStun = true;
        expect(s.hp).toBe(hpBefore);
        break;
      }
    }
    expect(observedStun).toBe(true);
  });

  it('resolves Goth skills: Sarcastic Sigh (guaranteed Static) and Wallet Chain Lash (Cringe + 3-round Bleed)', () => {
    const state = createNewCharacter({ name: 'Raven', playerClass: 'goth', seed: 7 }, content);
    awardSubstats(state, { edge: 90 }, content); // Level 4 -> Wallet Chain Lash
    state.mp = 50;

    startCombat(state, 'food_court', 'sample_cartel_don', content);
    const enemy = state.activeCombat!.enemy;
    enemy.hp = 120;
    enemy.maxHp = 120;
    const hpStart = enemy.hp;

    // Sarcastic Sigh: guaranteed Static spell
    const sighRes = performCombatAction(
      state,
      { type: 'skill', skillId: 'sarcastic_sigh' },
      content,
    );
    expect(sighRes.ok).toBe(true);
    expect(enemy.hp).toBeLessThan(hpStart);

    // Wallet Chain Lash: Cringe dmg + 3-round Bleed (ticks at end of each round)
    const lashRes = performCombatAction(
      state,
      { type: 'skill', skillId: 'wallet_chain_lash' },
      content,
    );
    expect(lashRes.ok).toBe(true);
    expect(lashRes.messages.some((m) => m.includes('Bleeding'))).toBe(true);
    expect(lashRes.messages.some((m) => m.includes('Bleed damage'))).toBe(true);
    expect(enemy.bleed?.turnsRemaining).toBe(2);

    // Two more rounds exhaust the 3-round Bleed DoT
    state.hp = 100;
    const tick2 = performCombatAction(state, { type: 'attack' }, content);
    expect(tick2.messages.some((m) => m.includes('Bleed damage'))).toBe(true);
    expect(enemy.bleed?.turnsRemaining).toBe(1);

    const tick3 = performCombatAction(state, { type: 'attack' }, content);
    expect(tick3.messages.some((m) => m.includes('Bleed damage'))).toBe(true);
    expect(enemy.bleed).toBeNull();
  });

  it('resolves Hustler skills: Laser Pointer (Blind + Marked +50%) and Spritz & Swipe (Perfume 2x vs Grease, -15% Def, steals loot)', () => {
    const state = createNewCharacter({ name: 'Vince', playerClass: 'hustler', seed: 12 }, content);
    awardSubstats(state, { hustle: 90 }, content); // Level 4 -> Spritz & Swipe
    addItem(state, 'laser_pointer_weapon', 1);
    equipItem(state, 'laser_pointer_weapon', content);
    state.mp = 50;

    startCombat(state, 'food_court', 'sample_cartel_don', content); // Grease boss -> weak to Perfume!
    const enemy = state.activeCombat!.enemy;

    // Laser Pointer applies Blind and Marked
    const lpRes = performCombatAction(
      state,
      { type: 'skill', skillId: 'laser_pointer' },
      content,
    );
    expect(lpRes.ok).toBe(true);
    expect(enemy.marked).toBe(true);
    expect(enemy.blindTurns).toBeGreaterThan(0);

    const quartersBefore = state.quarters;
    const invBefore = { ...state.inventory };

    // Spritz & Swipe consumes Marked (+50%), hits Grease for 2x Perfume weakness, shreds 15% Def, steals loot!
    const ssRes = performCombatAction(
      state,
      { type: 'skill', skillId: 'spritz_and_swipe' },
      content,
    );
    expect(ssRes.ok).toBe(true);
    expect(ssRes.messages.some((m) => m.includes('MARKED +50%'))).toBe(true);
    expect(ssRes.messages.some((m) => m.includes('2x WEAKNESS!'))).toBe(true);
    expect(enemy.marked).toBe(false);
    expect(enemy.defShredPct).toBe(15);
    expect(enemy.lootStolen).toBe(true);

    const stoleQuarters = state.quarters > quartersBefore;
    const stoleItem =
      JSON.stringify(state.inventory) !== JSON.stringify(invBefore);
    expect(stoleQuarters || stoleItem).toBe(true);
  });

  it('supports combat items (2x Perfume vs Grease), Run Away, and Defeat (Beaten Up, HP=1)', () => {
    const state = createNewCharacter({ name: 'Vince', playerClass: 'hustler', seed: 5 }, content);
    addItem(state, 'cologne_bomb', 1);

    startCombat(state, 'food_court', 'oil_slime', content); // 24 HP, Grease
    const itemRes = performCombatAction(
      state,
      { type: 'item', itemId: 'cologne_bomb' },
      content,
    );
    // 15 Perfume * 2x weakness = 30 damage -> instant kill on 24 HP Oil Slime!
    expect(itemRes.ok).toBe(true);
    expect(itemRes.data?.outcome).toBe('victory');
    expect(state.activeCombat).toBeNull();

    // Run Away works
    startCombat(state, 'food_court', 'sample_cartel_don', content);
    const runRes = performCombatAction(state, { type: 'run' }, content);
    expect(runRes.ok).toBe(true);
    expect(runRes.data?.outcome).toBe('ran');
    expect(state.activeCombat).toBeNull();

    // Defeat sets HP to 1, marks beatenUp, exits combat
    state.hp = 5;
    const startRes = startCombat(state, 'wishing_fountain', 'bruiser_dummy', content);
    if (startRes.data?.outcome === 'ongoing') {
      const loseRes = performCombatAction(state, { type: 'attack' }, content);
      expect(loseRes.data?.outcome).toBe('defeat');
    } else {
      expect(startRes.data?.outcome).toBe('defeat');
    }
    expect(state.hp).toBe(1);
    expect(state.beatenUp).toBe(true);
    expect(state.activeCombat).toBeNull();
  });

  it('scales Feral Mall Pigeon weight (1 to 20 lbs) and applies +floor(W * 2.5)% item drop bonus', () => {
    const state = createNewCharacter({ name: 'Paul', playerClass: 'security' }, content);
    unlockCompanion(state, 'feral_mall_pigeon', content);

    // At 1 lb: floor(1 * 2.5) = 2%
    expect(getDerivedStats(state, content).itemDropPct).toBe(2);

    // Grow weight to 20 lbs max
    awardCompanionXp(state, 100, content);
    expect(state.companions.feral_mall_pigeon.weight).toBe(20);
    // At 20 lbs: floor(20 * 2.5) = 50%
    expect(getDerivedStats(state, content).itemDropPct).toBe(50);
  });
});
