import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import type { PlayerClass } from '../src/content/types';
import {
  buyShopItem,
  canAdventure,
  canConsumeItem,
  canRestAtFountain,
  consumeItem,
  craftRecipe,
  createNewCharacter,
  deserializeState,
  equipItem,
  getDerivedStats,
  getItemCount,
  getPrimeStat,
  listRecipesWithStatus,
  performCombatAction,
  performRollover,
  resolveNonCombatChoice,
  restAtFountain,
  serializeState,
  startAdventure,
  startCombat,
  type GameState,
} from '../src/engine/index';

const CLASS_SHOPPING_LIST: Record<PlayerClass, string[]> = {
  security: [
    'd_cell_maglite',
    'laminated_clipboard',
    'security_polo',
    'pleated_khakis',
    'clearance_visor',
    'neon_slap_bracelet',
  ],
  goth: [
    'spiked_wallet_chain',
    'cursed_vhs_tape',
    'oversized_band_tee',
    'velour_bucket_hat',
    'pleated_khakis',
    'translucent_pager',
  ],
  hustler: [
    'keychain_laser_pointer',
    'shiny_kiosk_vest',
    'tear_away_track_pants',
    'clearance_visor',
    'translucent_pager',
    'price_gun_repeater',
  ],
};

function equipBestOwnedGear(state: GameState): void {
  const prime = getPrimeStat(state.playerClass);
  const ownedIds = Object.keys(state.inventory).filter(
    (id) => (state.inventory[id] ?? 0) > 0 && CONTENT.items[id]?.category === 'equipment',
  );

  const scoreItem = (itemId: string | null): number => {
    if (!itemId) return -1;
    const eq = CONTENT.items[itemId]?.equipment;
    if (!eq) return -1;
    const m = eq.modifiers;
    let score =
      (m[prime] ?? 0) * 5 +
      (m.guts ?? 0) * 2 +
      (m.edge ?? 0) * 2 +
      (m.hustle ?? 0) * 2 +
      (m.armor ?? 0) * 4 +
      (m.maxHp ?? 0) +
      (m.maxMp ?? 0) * (state.playerClass === 'goth' ? 2 : 0.5) +
      (m.spellDamage ?? 0) * (state.playerClass === 'goth' ? 3 : 0) +
      (m.resistances?.perfume ?? 0) * 2 +
      (m.resistances?.grease ?? 0) * 2 +
      (eq.weaponPower ?? 0);
    // Keep ranged weapon preference for Hustler, melee/Cringe/A/C for Security/Goth
    if (eq.slot === 'weapon') {
      if (state.playerClass === 'hustler' && eq.weaponKind === 'ranged') score += 15;
      if (state.playerClass === 'goth' && eq.weaponElement === 'cringe') score += 10;
      if (state.playerClass === 'security' && eq.weaponElement === 'ac') score += 10;
    }
    return score;
  };

  for (const itemId of ownedIds) {
    const eq = CONTENT.items[itemId].equipment!;
    if (eq.slot === 'accessory') {
      const emptyAcc = (['acc1', 'acc2', 'acc3'] as const).find(
        (s) => state.equipment[s] === null,
      );
      if (emptyAcc) {
        equipItem(state, itemId, CONTENT, emptyAcc);
      } else {
        const worst = (['acc1', 'acc2', 'acc3'] as const).reduce((a, b) =>
          scoreItem(state.equipment[a]) <= scoreItem(state.equipment[b]) ? a : b,
        );
        if (scoreItem(itemId) > scoreItem(state.equipment[worst])) {
          equipItem(state, itemId, CONTENT, worst);
        }
      }
    } else {
      if (scoreItem(itemId) > scoreItem(state.equipment[eq.slot])) {
        equipItem(state, itemId, CONTENT);
      }
    }
  }
}

function doShoppingAndCrafting(state: GameState): void {
  // Craft any available Tier 2 or Tier 1 consumables/combat items
  for (const status of listRecipesWithStatus(state, CONTENT)) {
    if (status.canCraft) {
      craftRecipe(state, status.recipe.id, CONTENT);
    }
  }

  // Buy class equipment progression when affordable
  const shop = CONTENT.shops.concourse_kiosk;
  for (const itemId of CLASS_SHOPPING_LIST[state.playerClass]) {
    const alreadyEquipped = Object.values(state.equipment).includes(itemId);
    const alreadyOwned = getItemCount(state, itemId) > 0;
    if (alreadyEquipped || alreadyOwned) continue;
    const entry = shop.items.find((e) => e.itemId === itemId);
    if (entry && state.quarters >= entry.price) {
      buyShopItem(state, 'concourse_kiosk', itemId, 1, CONTENT);
    }
  }

  // Keep a couple of Band-Aids stocked
  if (getItemCount(state, 'mall_nurse_bandage') < 2 && state.quarters >= 8) {
    buyShopItem(state, 'concourse_kiosk', 'mall_nurse_bandage', 1, CONTENT);
  }
  // Stock an ICEE Slush Bomb before Food Court boss / Dept Store
  if (
    state.unlockedZoneIds.includes('food_court') &&
    getItemCount(state, 'icee_slush_bomb') < 1 &&
    state.quarters >= 16
  ) {
    buyShopItem(state, 'concourse_kiosk', 'icee_slush_bomb', 1, CONTENT);
  }

  equipBestOwnedGear(state);
}

function consumeAvailableFoodAndBuzz(state: GameState): void {
  const derived = getDerivedStats(state, CONTENT);
  const ownedConsumables = Object.keys(state.inventory).filter(
    (id) => (state.inventory[id] ?? 0) > 0 && CONTENT.items[id]?.consumable,
  );

  for (const itemId of ownedConsumables) {
    const item = CONTENT.items[itemId];
    if (!item.consumable) continue;
    // Eat food when low on HP or Minutes; drink buzz when low on MP or Minutes
    if (
      item.consumable.track === 'stomach' &&
      (state.hp < derived.maxHp * 0.7 || state.minutes < 10)
    ) {
      if (canConsumeItem(state, item).allowed) {
        consumeItem(state, itemId, CONTENT);
      }
    } else if (
      item.consumable.track === 'jitters' &&
      (state.mp < derived.maxMp * 0.5 || state.minutes < 10)
    ) {
      if (canConsumeItem(state, item).allowed) {
        consumeItem(state, itemId, CONTENT);
      }
    } else if (
      item.consumable.track === 'liver' &&
      state.minutes < 10 &&
      !canConsumeItem(state, item).willOverdrink
    ) {
      if (canConsumeItem(state, item).allowed) {
        consumeItem(state, itemId, CONTENT);
      }
    }
  }
}

function chooseNonCombat(state: GameState): void {
  const active = state.activeNonCombat;
  if (!active) return;
  const nc = CONTENT.nonCombats[active.nonCombatId];

  // Prioritize adopting Feral Mall Pigeon if not yet unlocked
  if (nc.id === 'coin_fountain_standoff' && !state.companions.feral_mall_pigeon) {
    resolveNonCombatChoice(state, 'adopt_pigeon', CONTENT);
    return;
  }

  // Prefer choices that advance the active quest in this zone
  const preferredOrder = [...nc.choices].sort((a, b) => {
    const aQ = a.success.questProgress ? 1 : 0;
    const bQ = b.success.questProgress ? 1 : 0;
    return bQ - aQ;
  });

  for (const choice of preferredOrder) {
    const res = resolveNonCombatChoice(state, choice.id, CONTENT);
    if (res.ok) return;
  }
}

function fightToCompletion(state: GameState): void {
  let safetyRounds = 0;
  while (state.activeCombat && safetyRounds < 40) {
    safetyRounds++;
    const enemy = state.activeCombat.enemy;
    const derived = getDerivedStats(state, CONTENT);

    // Emergency heal in combat
    if (state.hp <= Math.max(6, derived.maxHp * 0.35) && getItemCount(state, 'mall_nurse_bandage') > 0) {
      performCombatAction(state, { type: 'item', itemId: 'mall_nurse_bandage' }, CONTENT);
      continue;
    }

    // Use ICEE Slush Bomb (A/C -> 2x vs Grease & Perfume) on bosses or tough Dept Store enemies
    if (
      (enemy.isBoss || enemy.element === 'perfume') &&
      getItemCount(state, 'icee_slush_bomb') > 0 &&
      enemy.hp > 14
    ) {
      performCombatAction(state, { type: 'item', itemId: 'icee_slush_bomb' }, CONTENT);
      continue;
    }

    // Use Cologne Bomb (Perfume -> 2x vs Grease) on Grease bosses/mobs
    if (
      enemy.element === 'grease' &&
      getItemCount(state, 'cologne_bomb') > 0 &&
      enemy.hp > 14
    ) {
      performCombatAction(state, { type: 'item', itemId: 'cologne_bomb' }, CONTENT);
      continue;
    }

    // Class-specific combat tactics
    if (state.playerClass === 'security') {
      if (
        !enemy.cited &&
        state.learnedSkillIds.includes('write_a_citation') &&
        state.mp >= CONTENT.skills.write_a_citation.mpCost &&
        enemy.hp >= 18
      ) {
        performCombatAction(state, { type: 'skill', skillId: 'write_a_citation' }, CONTENT);
      } else if (
        state.learnedSkillIds.includes('maglite_bonk') &&
        state.mp >= CONTENT.skills.maglite_bonk.mpCost
      ) {
        performCombatAction(state, { type: 'skill', skillId: 'maglite_bonk' }, CONTENT);
      } else {
        performCombatAction(state, { type: 'attack' }, CONTENT);
      }
    } else if (state.playerClass === 'goth') {
      if (
        !enemy.bleed &&
        state.learnedSkillIds.includes('wallet_chain_lash') &&
        state.mp >= CONTENT.skills.wallet_chain_lash.mpCost &&
        enemy.element !== 'cringe'
      ) {
        performCombatAction(state, { type: 'skill', skillId: 'wallet_chain_lash' }, CONTENT);
      } else if (
        state.learnedSkillIds.includes('sarcastic_sigh') &&
        state.mp >= CONTENT.skills.sarcastic_sigh.mpCost
      ) {
        performCombatAction(state, { type: 'skill', skillId: 'sarcastic_sigh' }, CONTENT);
      } else {
        performCombatAction(state, { type: 'attack' }, CONTENT);
      }
    } else {
      // Hustler
      if (
        !enemy.marked &&
        state.learnedSkillIds.includes('laser_pointer') &&
        state.mp >= CONTENT.skills.laser_pointer.mpCost
      ) {
        performCombatAction(state, { type: 'skill', skillId: 'laser_pointer' }, CONTENT);
      } else if (
        state.learnedSkillIds.includes('spritz_and_swipe') &&
        state.mp >= CONTENT.skills.spritz_and_swipe.mpCost &&
        enemy.element !== 'perfume'
      ) {
        performCombatAction(state, { type: 'skill', skillId: 'spritz_and_swipe' }, CONTENT);
      } else {
        performCombatAction(state, { type: 'attack' }, CONTENT);
      }
    }
  }
  expect(safetyRounds).toBeLessThan(40);
}

function chooseTargetZone(state: GameState): string {
  // Quests auto-activate as prerequisites & levels are met
  if (state.quests.spritzer_gauntlet?.status === 'active') {
    return 'dept_store';
  }
  if (state.quests.break_sample_cartel?.status === 'active') {
    return 'food_court';
  }
  if (
    state.quests.clear_the_drain?.status === 'completed' &&
    state.level < 2
  ) {
    return 'wishing_fountain';
  }
  if (
    state.quests.break_sample_cartel?.status === 'completed' &&
    state.level < 3
  ) {
    return 'food_court';
  }
  return 'wishing_fountain';
}

function simulateClassRun(playerClass: PlayerClass, seed: number): GameState {
  const state = createNewCharacter(
    { name: `Sim-${playerClass}`, playerClass, seed },
    CONTENT,
  );

  // Verify class starter kit & auto-accepted starter quest
  expect(state.equipment.weapon).toBe(CONTENT.starterKits![playerClass].weaponId);
  expect(getItemCount(state, 'mall_nurse_bandage')).toBeGreaterThanOrEqual(2);
  expect(state.quests.clear_the_drain?.status).toBe('active');

  let totalSteps = 0;
  const maxDays = 8;

  while (
    state.quests.spritzer_gauntlet?.status !== 'completed' &&
    state.day <= maxDays &&
    totalSteps < 400
  ) {
    totalSteps++;
    doShoppingAndCrafting(state);
    consumeAvailableFoodAndBuzz(state);

    const targetZone = chooseTargetZone(state);
    const derived = getDerivedStats(state, CONTENT);

    // Use daytime Fountain Rim rest when low on HP/MP and Minutes remain
    if (
      (state.beatenUp || state.hp < derived.maxHp * 0.5) &&
      state.minutes >= 2 &&
      canRestAtFountain(state, CONTENT).allowed
    ) {
      restAtFountain(state, CONTENT);
      continue;
    }

    // Rollover when out of Minutes, passed out, or after finishing Food Court on Day 1
    const needsRollover =
      state.minutes < 1 ||
      state.passedOut ||
      (state.day === 1 && state.quests.break_sample_cartel?.status === 'completed');

    if (needsRollover) {
      const boozeId = Object.keys(state.inventory).find(
        (id) =>
          (state.inventory[id] ?? 0) > 0 &&
          CONTENT.items[id]?.consumable?.track === 'liver',
      );
      if (boozeId && canConsumeItem(state, CONTENT.items[boozeId]).allowed) {
        consumeItem(state, boozeId, CONTENT);
      }
      performRollover(state, CONTENT);
      continue;
    }

    if (!canAdventure(state, targetZone, CONTENT).allowed) {
      performRollover(state, CONTENT);
      continue;
    }

    const adv = startAdventure(state, targetZone, CONTENT);
    expect(adv.ok, adv.error).toBe(true);

    if (state.activeNonCombat) {
      chooseNonCombat(state);
    } else if (state.activeCombat) {
      fightToCompletion(state);
    }

    // Sanity check invariants every turn
    expect(Number.isNaN(state.hp)).toBe(false);
    expect(Number.isNaN(state.mp)).toBe(false);
    expect(Number.isNaN(state.quarters)).toBe(false);
    expect(state.hp).toBeGreaterThanOrEqual(1);
    expect(state.mp).toBeGreaterThanOrEqual(0);
  }

  return state;
}

describe('Fresh Level 1 Wishing Fountain Win Rate (>= 70% per class)', () => {
  const classes: PlayerClass[] = ['security', 'goth', 'hustler'];
  const fountainMonsters = CONTENT.zones.wishing_fountain.monsterIds;

  for (const playerClass of classes) {
    it(`fresh Level 1 ${playerClass} wins at least 70% of Wishing Fountain fights with starter kit only`, () => {
      const trials = 30;
      let wins = 0;

      for (let i = 0; i < trials; i++) {
        const state = createNewCharacter(
          { name: `Fresh-${playerClass}`, playerClass, seed: 5000 + i * 17 },
          CONTENT,
        );
        const monsterId = fountainMonsters[i % fountainMonsters.length];
        const startRes = startCombat(state, 'wishing_fountain', monsterId, CONTENT);

        let outcome = startRes.data?.outcome ?? 'ongoing';
        let guard = 0;
        while (state.activeCombat && guard < 25) {
          guard++;
          const enemy = state.activeCombat.enemy;
          let step;
          if (playerClass === 'security' && state.mp >= CONTENT.skills.maglite_bonk.mpCost) {
            step = performCombatAction(state, { type: 'skill', skillId: 'maglite_bonk' }, CONTENT);
          } else if (playerClass === 'goth' && state.mp >= CONTENT.skills.sarcastic_sigh.mpCost) {
            step = performCombatAction(state, { type: 'skill', skillId: 'sarcastic_sigh' }, CONTENT);
          } else if (
            playerClass === 'hustler' &&
            !enemy.marked &&
            state.mp >= CONTENT.skills.laser_pointer.mpCost
          ) {
            step = performCombatAction(state, { type: 'skill', skillId: 'laser_pointer' }, CONTENT);
          } else {
            step = performCombatAction(state, { type: 'attack' }, CONTENT);
          }
          outcome = step.data?.outcome ?? outcome;
        }
        if (outcome === 'victory') wins++;
      }

      const winRate = wins / trials;
      expect(winRate, `${playerClass} L1 win rate was ${(winRate * 100).toFixed(1)}%`).toBeGreaterThanOrEqual(0.7);
    });
  }
});

describe('Headless Multi-Day Vertical Slice Simulation (All 3 Classes)', () => {
  const cases: Array<{ playerClass: PlayerClass; seeds: number[] }> = [
    { playerClass: 'security', seeds: [199701, 199711, 199721] },
    { playerClass: 'goth', seeds: [199702, 199712, 199722] },
    { playerClass: 'hustler', seeds: [199703, 199713, 199723] },
  ];

  for (const { playerClass, seeds } of cases) {
    it(`plays ${playerClass} from Level 1 through Survive the Spritzer Gauntlet across multiple days (3 seeds)`, () => {
      for (const seed of seeds) {
        const finalState = simulateClassRun(playerClass, seed);

        expect(finalState.day).toBeGreaterThanOrEqual(2);
        expect(finalState.day).toBeLessThanOrEqual(6);
        expect(finalState.level).toBeGreaterThanOrEqual(3);
        expect(finalState.totalMinutesSpent).toBeGreaterThanOrEqual(15);
        expect(finalState.totalMinutesSpent).toBeLessThanOrEqual(160);
        expect(finalState.quests.clear_the_drain?.status).toBe('completed');
        expect(finalState.quests.break_sample_cartel?.status).toBe('completed');
        expect(finalState.quests.break_sample_cartel?.bossDefeated).toBe(true);
        expect(finalState.quests.spritzer_gauntlet?.status).toBe('completed');
        expect(finalState.companions.feral_mall_pigeon).toBeDefined();
        expect(finalState.companions.feral_mall_pigeon.weight).toBeGreaterThan(1);
        expect(finalState.unlockedZoneIds).toContain('wishing_fountain');
        expect(finalState.unlockedZoneIds).toContain('food_court');
        expect(finalState.unlockedZoneIds).toContain('dept_store');

        // Serialization round-trip holds on end-of-run state
        const roundTripped = deserializeState(serializeState(finalState));
        expect(roundTripped).toEqual(finalState);
      }
    });
  }
});
