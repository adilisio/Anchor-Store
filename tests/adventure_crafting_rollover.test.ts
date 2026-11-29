import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  acceptQuest,
  addItem,
  addOrRefreshBuff,
  awardSubstats,
  buyShopItem,
  craftRecipe,
  createNewCharacter,
  deserializeState,
  equipItem,
  getItemCount,
  getNonCombatPityThreshold,
  getNonCombatRate,
  getRecipeStatus,
  performCombatAction,
  performRollover,
  resolveNonCombatChoice,
  serializeState,
  startAdventure,
  unequipItem,
} from '../src/engine/index';
import { createTestContent } from './fixtures';

describe('Adventures, Non-Combats, Quests, Crafting, Equipment, Shops & Rollover', () => {
  const content = createTestContent();

  it('rolls non-combats at ~15% base rate and respects rate modifiers', () => {
    const baseState = createNewCharacter({ name: 'Paul', playerClass: 'security', seed: 99 }, content);
    expect(getNonCombatRate(baseState, 'wishing_fountain', content)).toBe(15);

    addOrRefreshBuff(baseState, {
      id: 'mall_walker',
      name: 'Mall Walker Pace',
      description: '+5% NC',
      durationMinutes: 20,
      modifiers: { nonCombatPct: 5 },
    });
    expect(getNonCombatRate(baseState, 'wishing_fountain', content)).toBe(20);

    // Empirical check over 400 adventures at base 15% rate
    let nonCombats = 0;
    const trials = 400;
    for (let i = 0; i < trials; i++) {
      const s = createNewCharacter({ name: 'Tester', playerClass: 'hustler', seed: i + 1 }, content);
      const res = startAdventure(s, 'wishing_fountain', content);
      expect(res.ok).toBe(true);
      expect(s.minutes).toBe(39);
      if (res.data?.kind === 'noncombat') nonCombats++;
    }
    const rate = nonCombats / trials;
    expect(rate).toBeGreaterThan(0.08);
    expect(rate).toBeLessThan(0.24);
  });

  it('resolves non-combat choices, stat checks, companion unlocks, organ costs, and buff ticks', () => {
    const state = createNewCharacter({ name: 'Vince', playerClass: 'hustler', seed: 1 }, content);
    // Clear the Drain is auto-accepted at character creation
    expect(state.quests.clear_the_drain?.status).toBe('active');

    // Put a 2-minute buff on the player
    addOrRefreshBuff(state, {
      id: 'short_buff',
      name: 'Short Buff',
      description: '+1 Hustle',
      durationMinutes: 2,
      modifiers: { hustle: 1 },
    });

    // Force active non-combat to test resolution directly
    state.activeNonCombat = {
      zoneId: 'wishing_fountain',
      nonCombatId: 'coin_standoff',
    };
    const quartersBefore = state.quarters;
    const res = resolveNonCombatChoice(state, 'grab_quarter', content);
    expect(res.ok).toBe(true);
    expect(res.data?.passedCheck).toBe(true); // Hustler starts with 6+1 Hustle >= 6
    expect(state.quarters).toBe(quartersBefore + 15);
    expect(state.quests.clear_the_drain.progress).toBe(1);
    expect(state.activeNonCombat).toBeNull();
    // Existing buff ticked by 1 minute
    expect(state.buffs.find((b) => b.id === 'short_buff')?.remainingMinutes).toBe(1);

    // Second non-combat: adopt Feral Mall Pigeon
    state.activeNonCombat = {
      zoneId: 'wishing_fountain',
      nonCombatId: 'coin_standoff',
    };
    const adoptRes = resolveNonCombatChoice(state, 'adopt_pigeon', content);
    expect(adoptRes.ok).toBe(true);
    expect(state.companions.feral_mall_pigeon).toBeDefined();
    expect(state.activeCompanionId).toBe('feral_mall_pigeon');
    // Short buff expired on this second adventure
    expect(state.buffs.find((b) => b.id === 'short_buff')).toBeUndefined();

    // Non-combat with organ cost (Food Court Sample Ambush)
    state.activeNonCombat = {
      zoneId: 'food_court',
      nonCombatId: 'sample_ambush',
    };
    state.organs.stomach = 9; // Needs 2 stomach -> blocked
    const blocked = resolveNonCombatChoice(state, 'eat_samples', content);
    expect(blocked.ok).toBe(false);

    state.organs.stomach = 0;
    const minsBefore = state.minutes;
    const okSample = resolveNonCombatChoice(state, 'eat_samples', content);
    expect(okSample.ok).toBe(true);
    expect(state.organs.stomach).toBe(2);
    expect(state.minutes).toBe(minsBefore + 5);
    // Newly granted buff should still have its full 5 minutes
    expect(state.buffs.find((b) => b.id === 'sample_full')?.remainingMinutes).toBe(5);
  });

  it('unlocks Food Court via quest and spawns Sample Cartel Don boss at target progress', () => {
    const state = createNewCharacter(
      { name: 'Paul', playerClass: 'security', seed: 10, autoAcceptQuests: false },
      content,
    );
    // Food Court starts locked
    expect(startAdventure(state, 'food_court', content).ok).toBe(false);

    // Accept & complete Clear the Drain
    expect(acceptQuest(state, 'clear_the_drain', content).ok).toBe(true);
    awardSubstats(state, { guts: 15 }, content); // Level 2

    // Complete 2 progress via non-combat
    for (let i = 0; i < 2; i++) {
      state.activeNonCombat = { zoneId: 'wishing_fountain', nonCombatId: 'coin_standoff' };
      state.substats.hustle = 25;
      resolveNonCombatChoice(state, 'grab_quarter', content);
    }
    expect(state.quests.clear_the_drain.status).toBe('completed');
    expect(state.unlockedZoneIds).toContain('food_court');
    // Completing Clear the Drain at Level 2 auto-activates Break the Sample Cartel
    expect(state.quests.break_sample_cartel?.status).toBe('active');
    state.quests.break_sample_cartel.progress = 2; // Reach boss threshold

    // Next adventure in Food Court MUST spawn the Sample Cartel Don
    const bossAdv = startAdventure(state, 'food_court', content);
    expect(bossAdv.ok).toBe(true);
    expect(bossAdv.data?.kind).toBe('combat');
    expect(state.activeCombat?.enemy.monsterId).toBe('sample_cartel_don');

    // Defeat the boss -> completes quest and unlocks Dept Store
    state.activeCombat!.enemy.hp = 1;
    addItem(state, 'cologne_bomb', 1);
    const kill = performCombatAction(state, { type: 'item', itemId: 'cologne_bomb' }, content);
    expect(kill.data?.outcome).toBe('victory');
    expect(state.quests.break_sample_cartel.status).toBe('completed');
    expect(state.unlockedZoneIds).toContain('dept_store');
  });

  it('gates Tier 2 recipes by Level 2 class crafting skills while allowing Tier 1', () => {
    const sec = createNewCharacter({ name: 'Paul', playerClass: 'security' }, content);
    addItem(sec, 'mini_mint', 2);
    addItem(sec, 'cold_pretzel', 1);
    addItem(sec, 'grease_packet', 1);

    // Tier 1 works at Level 1
    expect(craftRecipe(sec, 'tier1_mint', content).ok).toBe(true);
    expect(getItemCount(sec, 'cold_pretzel')).toBe(2);

    // Tier 2 Food is locked at Level 1
    expect(getRecipeStatus(sec, 'tier2_pretzel', content)?.unlocked).toBe(false);
    expect(craftRecipe(sec, 'tier2_pretzel', content).ok).toBe(false);

    // Level 2 Security unlocks Food Court Clearance -> Tier 2 Food now craftable!
    awardSubstats(sec, { guts: 10 }, content);
    expect(getRecipeStatus(sec, 'tier2_pretzel', content)?.unlocked).toBe(true);
    expect(craftRecipe(sec, 'tier2_pretzel', content).ok).toBe(true);
    expect(getItemCount(sec, 'double_buttered_pretzel')).toBe(1);

    // Security still cannot craft Hustler's Tier 2 Booze
    addItem(sec, 'dumpster_malt', 1);
    addItem(sec, 'lime_syrup', 1);
    expect(craftRecipe(sec, 'tier2_margarita', content).ok).toBe(false);
  });

  it('supports 8 equipment slots (incl. 3 accessories), shops, rollover (no carry-over), and JSON save/load', () => {
    const state = createNewCharacter({ name: 'Vince', playerClass: 'hustler', startingQuarters: 50 }, content);

    // Shop purchase
    expect(buyShopItem(state, 'vending_machine', 'flat_surge', 2, content).ok).toBe(true);
    expect(state.quarters).toBe(30);
    expect(getItemCount(state, 'flat_surge')).toBe(2);
    expect(buyShopItem(state, 'vending_machine', 'flat_surge', 5, content).ok).toBe(false);

    // 3 Accessory slots auto-fill acc1 -> acc2 -> acc3, then swap acc1
    addItem(state, 'pager', 1);
    addItem(state, 'slap_bracelet', 1);
    addItem(state, 'puka_shells', 1);
    addItem(state, 'walkman', 1);
    expect(equipItem(state, 'pager', content).data?.slot).toBe('acc1');
    expect(equipItem(state, 'slap_bracelet', content).data?.slot).toBe('acc2');
    expect(equipItem(state, 'puka_shells', content).data?.slot).toBe('acc3');
    expect(equipItem(state, 'walkman', content).data?.slot).toBe('acc1');
    expect(getItemCount(state, 'pager')).toBe(1); // swapped back to inventory
    expect(unequipItem(state, 'acc1', content).ok).toBe(true);
    expect(state.equipment.acc1).toBeNull();

    // Rollover sets Minutes to 40 (no carry-over!), organs to 0, HP/MP to full
    state.minutes = 55; // Surplus minutes do NOT carry over
    state.hp = 1;
    state.mp = 0;
    state.organs = { stomach: 7, liver: 11, jitters: 6 };
    state.passedOut = true;
    const rollRes = performRollover(state, content);
    expect(rollRes.ok).toBe(true);
    expect(state.day).toBe(2);
    expect(state.minutes).toBe(40);
    expect(state.organs).toEqual({ stomach: 0, liver: 0, jitters: 0 });
    expect(state.passedOut).toBe(false);
    expect(state.hp).toBe(rollRes.data!.hp);
    expect(state.mp).toBe(rollRes.data!.mp);

    // Serialization round-trip
    const json = serializeState(state);
    const loaded = deserializeState(json);
    expect(loaded).toEqual(state);
  });

  it('enforces KoL-style pity thresholds, exact startAdventure ordering, and no back-to-back NC repeats', () => {
    // Exact pity thresholds: clamp(ceil(targetProgress / 3), 2, 6)
    expect(getNonCombatPityThreshold('wishing_fountain', CONTENT)).toBe(2);
    expect(getNonCombatPityThreshold('food_court', CONTENT)).toBe(4);
    expect(getNonCombatPityThreshold('dept_store', CONTENT)).toBe(4);
    expect(getNonCombatPityThreshold('video_rental', CONTENT)).toBe(5);
    expect(getNonCombatPityThreshold('the_arcade', CONTENT)).toBe(6);
    expect(getNonCombatPityThreshold('clearance_basement', CONTENT)).toBe(6);

    // Every non-finale exploration zone (Zones 1-9) has >= 4 non-combats
    for (const zone of Object.values(CONTENT.zones)) {
      if (zone.id === 'management_office') continue;
      expect(zone.nonCombatIds.length, `Zone ${zone.id} should have >= 4 NCs`).toBeGreaterThanOrEqual(4);
    }

    // Pity guarantees NC once combats reach threshold, and resets to 0
    const s = createNewCharacter({ name: 'PityTest', playerClass: 'security', seed: 100 }, CONTENT);
    s.pityCounters.wishing_fountain = 2;
    const pityRes = startAdventure(s, 'wishing_fountain', CONTENT);
    expect(pityRes.ok).toBe(true);
    expect(pityRes.data?.kind).toBe('noncombat');
    expect(s.pityCounters.wishing_fountain).toBe(0);
    const firstNcId = pityRes.data!.nonCombatId!;
    expect(s.lastNonCombatByZone.wishing_fountain).toBe(firstNcId);

    // Anti-repeat: forcing 20 consecutive NCs in a 4-NC zone never picks the same NC twice in a row
    s.activeNonCombat = null;
    let prev = firstNcId;
    for (let i = 0; i < 20; i++) {
      s.minutes = 40;
      s.pityCounters.wishing_fountain = 2;
      const next = startAdventure(s, 'wishing_fountain', CONTENT);
      expect(next.data?.kind).toBe('noncombat');
      expect(next.data!.nonCombatId).not.toBe(prev);
      prev = next.data!.nonCombatId!;
      s.activeNonCombat = null;
    }

    // Ordering: Boss spawn beats pity AND priority NC
    const bossState = createNewCharacter({ name: 'BossFirst', playerClass: 'security', seed: 77 }, CONTENT);
    awardSubstats(bossState, { guts: 160 }, CONTENT); // L5
    bossState.unlockedZoneIds.push('the_arcade');
    bossState.quests.beat_the_high_score = {
      questId: 'beat_the_high_score',
      status: 'active',
      progress: 18,
      bossDefeated: false,
    };
    addItem(bossState, 'vip_arcade_token', 3);
    addItem(bossState, 'frosted_tip_wig', 1);
    equipItem(bossState, 'frosted_tip_wig', CONTENT); // +2 Cringe Res
    bossState.pityCounters.the_arcade = 99;
    const bossSpawn = startAdventure(bossState, 'the_arcade', CONTENT);
    expect(bossSpawn.ok).toBe(true);
    expect(bossSpawn.data?.kind).toBe('combat');
    expect(bossState.activeCombat?.enemy.monsterId).toBe('arcade_high_score_king');

    // If all eligible NCs are exhausted (oncePerRun used up), pity is skipped and combat happens
    const exhaustedContent = createTestContent();
    exhaustedContent.nonCombats.coin_standoff.oncePerRun = true;
    const ex = createNewCharacter({ name: 'Exhausted', playerClass: 'security', seed: 5 }, exhaustedContent);
    ex.completedNonCombatIds.push('coin_standoff');
    ex.pityCounters.wishing_fountain = 10;
    const exRes = startAdventure(ex, 'wishing_fountain', exhaustedContent);
    expect(exRes.ok).toBe(true);
    expect(exRes.data?.kind).toBe('combat');

    // Single eligible NC may repeat when forced by pity
    const singleContent = createTestContent();
    const single = createNewCharacter({ name: 'SingleNC', playerClass: 'security', seed: 5 }, singleContent);
    single.lastNonCombatByZone.wishing_fountain = 'coin_standoff';
    single.pityCounters.wishing_fountain = 10;
    const singleRes = startAdventure(single, 'wishing_fountain', singleContent);
    expect(singleRes.ok).toBe(true);
    expect(singleRes.data?.kind).toBe('noncombat');
    expect(singleRes.data?.nonCombatId).toBe('coin_standoff');
  });
});
