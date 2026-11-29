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
  getOrganCaps,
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

const CLASS_SHOPPING_LIST: Record<PlayerClass, Array<{ shopId: string; itemId: string }>> = {
  security: [
    { shopId: 'concourse_kiosk', itemId: 'd_cell_maglite' },
    { shopId: 'concourse_kiosk', itemId: 'laminated_clipboard' },
    { shopId: 'concourse_kiosk', itemId: 'security_polo' },
    { shopId: 'concourse_kiosk', itemId: 'pleated_khakis' },
    { shopId: 'concourse_kiosk', itemId: 'clearance_visor' },
    { shopId: 'concourse_kiosk', itemId: 'neon_slap_bracelet' },
    { shopId: 'electronics_counter', itemId: 'fryer_skimmer_mace' },
    { shopId: 'electronics_counter', itemId: 'radioshack_headset' },
    { shopId: 'electronics_counter', itemId: 'crt_glass_buckler' },
    { shopId: 'electronics_counter', itemId: 'arcade_strategy_guide' },
    { shopId: 'electronics_counter', itemId: 'neon_arcade_windbreaker' },
    { shopId: 'electronics_counter', itemId: 'clearance_down_parka' },
    { shopId: 'electronics_counter', itemId: 'basement_thermal_pants' },
    { shopId: 'electronics_counter', itemId: 'clearance_fleece_beanie' },
  ],
  goth: [
    { shopId: 'concourse_kiosk', itemId: 'spiked_wallet_chain' },
    { shopId: 'concourse_kiosk', itemId: 'cursed_vhs_tape' },
    { shopId: 'concourse_kiosk', itemId: 'oversized_band_tee' },
    { shopId: 'concourse_kiosk', itemId: 'velour_bucket_hat' },
    { shopId: 'concourse_kiosk', itemId: 'pleated_khakis' },
    { shopId: 'concourse_kiosk', itemId: 'translucent_pager' },
    { shopId: 'electronics_counter', itemId: 'crt_degaussing_wand' },
    { shopId: 'electronics_counter', itemId: 'radioshack_headset' },
    { shopId: 'electronics_counter', itemId: 'arcade_strategy_guide' },
    { shopId: 'electronics_counter', itemId: 'mega_bass_walkman' },
    { shopId: 'electronics_counter', itemId: 'basement_thermal_pants' },
    { shopId: 'electronics_counter', itemId: 'clearance_fleece_beanie' },
    { shopId: 'electronics_counter', itemId: 'clearance_down_parka' },
  ],
  hustler: [
    { shopId: 'concourse_kiosk', itemId: 'keychain_laser_pointer' },
    { shopId: 'concourse_kiosk', itemId: 'shiny_kiosk_vest' },
    { shopId: 'concourse_kiosk', itemId: 'tear_away_track_pants' },
    { shopId: 'concourse_kiosk', itemId: 'clearance_visor' },
    { shopId: 'concourse_kiosk', itemId: 'translucent_pager' },
    { shopId: 'concourse_kiosk', itemId: 'price_gun_repeater' },
    { shopId: 'electronics_counter', itemId: 'radioshack_headset' },
    { shopId: 'electronics_counter', itemId: 'overclocked_laser_phaser' },
    { shopId: 'electronics_counter', itemId: 'arcade_strategy_guide' },
    { shopId: 'electronics_counter', itemId: 'neon_arcade_windbreaker' },
    { shopId: 'electronics_counter', itemId: 'ripstop_cargo_pants' },
    { shopId: 'electronics_counter', itemId: 'gold_clip_pager' },
    { shopId: 'electronics_counter', itemId: 'space_heater_cannon' },
    { shopId: 'electronics_counter', itemId: 'clearance_fleece_beanie' },
    { shopId: 'electronics_counter', itemId: 'clearance_down_parka' },
  ],
};

function equipBestOwnedGear(state: GameState, targetZone: string): void {
  const prime = getPrimeStat(state.playerClass);
  const targetElement = CONTENT.zones[targetZone]?.dominantElement ?? 'neutral';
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
      (m.maxHp ?? 0) * 1.2 +
      (m.maxMp ?? 0) * (state.playerClass === 'goth' ? 2 : 0.4) +
      (m.spellDamage ?? 0) * (state.playerClass === 'goth' ? 3 : 0) +
      (m.flatDamage ?? 0) * 2 +
      (eq.weaponPower ?? 0) * 1.4;

    if (targetElement !== 'neutral' && m.resistances?.[targetElement]) {
      score += (m.resistances[targetElement] ?? 0) * 14;
    }

    if (eq.slot === 'weapon') {
      if (state.playerClass === 'hustler' && eq.weaponKind === 'ranged') score += 20;
      if (state.playerClass === 'security' && eq.weaponKind === 'melee') score += 10;
      // Avoid matching the zone's dominant element (1 dmg self-resist!)
      if (eq.weaponElement && eq.weaponElement !== 'neutral') {
        if (eq.weaponElement === targetElement) score -= 40;
        // Prefer 2x weaknesses for Zones 4-6
        if (targetElement === 'static' && (eq.weaponElement === 'grease' || eq.weaponElement === 'cringe')) score += 25;
        if (targetElement === 'cringe' && (eq.weaponElement === 'static' || eq.weaponElement === 'perfume')) score += 20;
        if (targetElement === 'ac' && (eq.weaponElement === 'grease' || eq.weaponElement === 'static')) score += 25;
      }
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

function doShoppingAndCrafting(state: GameState, targetZone: string): void {
  // Craft any available Tier 1, Tier 2, or Tier 3 recipes
  for (const status of listRecipesWithStatus(state, CONTENT)) {
    if (status.canCraft) {
      craftRecipe(state, status.recipe.id, CONTENT);
    }
  }

  // Buy class equipment progression from unlocked shops
  for (const { shopId, itemId } of CLASS_SHOPPING_LIST[state.playerClass]) {
    const shop = CONTENT.shops[shopId];
    if (!shop) continue;
    if (shop.unlockZoneId && !state.unlockedZoneIds.includes(shop.unlockZoneId)) {
      continue;
    }
    const alreadyEquipped = Object.values(state.equipment).includes(itemId);
    const alreadyOwned = getItemCount(state, itemId) > 0;
    if (alreadyEquipped || alreadyOwned) continue;
    const entry = shop.items.find((e) => e.itemId === itemId);
    if (entry && state.quarters >= entry.price) {
      buyShopItem(state, shopId, itemId, 1, CONTENT);
    }
  }

  // Stock healing & elemental combat items
  const elecOpen = state.unlockedZoneIds.includes('video_rental');
  if (elecOpen) {
    if (getItemCount(state, 'security_trauma_kit') < 2 && state.quarters >= 20) {
      buyShopItem(state, 'electronics_counter', 'security_trauma_kit', 1, CONTENT);
    }
    if (getItemCount(state, 'grease_grenade') < 2 && state.quarters >= 22) {
      buyShopItem(state, 'electronics_counter', 'grease_grenade', 1, CONTENT);
    }
    if (getItemCount(state, 'static_capacitor') < 2 && state.quarters >= 22) {
      buyShopItem(state, 'electronics_counter', 'static_capacitor', 1, CONTENT);
    }
  } else {
    if (getItemCount(state, 'mall_nurse_bandage') < 2 && state.quarters >= 8) {
      buyShopItem(state, 'concourse_kiosk', 'mall_nurse_bandage', 1, CONTENT);
    }
    if (
      state.unlockedZoneIds.includes('food_court') &&
      getItemCount(state, 'icee_slush_bomb') < 1 &&
      state.quarters >= 16
    ) {
      buyShopItem(state, 'concourse_kiosk', 'icee_slush_bomb', 1, CONTENT);
    }
  }

  // Buy affordable consumables to fuel extra daily Minutes when flush with Quarters
  if (state.minutes < 10 && state.quarters >= 45) {
    const caps = getOrganCaps(state);
    if (state.organs.stomach + 2 <= caps.stomach && getItemCount(state, 'microwave_burrito') === 0 && elecOpen) {
      buyShopItem(state, 'electronics_counter', 'microwave_burrito', 1, CONTENT);
    }
    if (state.organs.jitters + 2 <= caps.jitters && getItemCount(state, 'jolt_cola_tallboy') === 0 && elecOpen) {
      buyShopItem(state, 'electronics_counter', 'jolt_cola_tallboy', 1, CONTENT);
    }
    if (state.organs.liver + 2 <= caps.liver && getItemCount(state, 'arcade_slush_cooler') === 0 && elecOpen) {
      buyShopItem(state, 'electronics_counter', 'arcade_slush_cooler', 1, CONTENT);
    }
  }

  equipBestOwnedGear(state, targetZone);
}

function consumeAvailableFoodAndBuzz(state: GameState): void {
  const derived = getDerivedStats(state, CONTENT);
  const ownedConsumables = Object.keys(state.inventory).filter(
    (id) => (state.inventory[id] ?? 0) > 0 && CONTENT.items[id]?.consumable,
  );

  for (const itemId of ownedConsumables) {
    const item = CONTENT.items[itemId];
    if (!item.consumable) continue;
    const check = canConsumeItem(state, item);
    if (!check.allowed || check.willOverdrink) continue;

    if (
      item.consumable.track === 'stomach' &&
      (state.hp < derived.maxHp * 0.7 || state.minutes < 12)
    ) {
      consumeItem(state, itemId, CONTENT);
    } else if (
      item.consumable.track === 'jitters' &&
      (state.mp < derived.maxMp * 0.5 || state.minutes < 12)
    ) {
      consumeItem(state, itemId, CONTENT);
    } else if (
      item.consumable.track === 'liver' &&
      state.minutes < 12
    ) {
      consumeItem(state, itemId, CONTENT);
    }
  }
}

function chooseNonCombat(state: GameState): void {
  const active = state.activeNonCombat;
  if (!active) return;
  const nc = CONTENT.nonCombats[active.nonCombatId];

  // Level 5 Organ Upgrade: pick class-matching organ expansion
  if (nc.id === 'propped_service_door') {
    const choiceId =
      state.playerClass === 'security'
        ? 'take_stretch_khakis'
        : state.playerClass === 'hustler'
          ? 'take_fake_id'
          : 'take_surge_cooler';
    resolveNonCombatChoice(state, choiceId, CONTENT);
    return;
  }

  if (nc.id === 'coin_fountain_standoff' && !state.companions.feral_mall_pigeon) {
    resolveNonCombatChoice(state, 'adopt_pigeon', CONTENT);
    return;
  }

  const zoneQuest = CONTENT.zones[active.zoneId]?.questId;
  const neededKey = zoneQuest
    ? CONTENT.quests[zoneQuest]?.bossRequirement?.requiredItemId
    : undefined;
  const missingKey = Boolean(neededKey && getItemCount(state, neededKey) < 1);

  const preferredOrder = [...nc.choices].sort((a, b) => {
    if (missingKey && neededKey) {
      const aKey = a.success.items?.some((it) => it.itemId === neededKey) ? 1 : 0;
      const bKey = b.success.items?.some((it) => it.itemId === neededKey) ? 1 : 0;
      if (aKey !== bKey) return bKey - aKey;
    }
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
  while (state.activeCombat && safetyRounds < 45) {
    safetyRounds++;
    const enemy = state.activeCombat.enemy;
    const derived = getDerivedStats(state, CONTENT);

    // Emergency heal in combat
    if (state.hp <= Math.max(8, derived.maxHp * 0.38)) {
      if (getItemCount(state, 'security_trauma_kit') > 0) {
        performCombatAction(state, { type: 'item', itemId: 'security_trauma_kit' }, CONTENT);
        continue;
      }
      if (getItemCount(state, 'mall_nurse_bandage') > 0) {
        performCombatAction(state, { type: 'item', itemId: 'mall_nurse_bandage' }, CONTENT);
        continue;
      }
    }

    // Use 2x elemental combat items on bosses or tough Zone 4-6 enemies
    if (
      (enemy.element === 'static' || enemy.element === 'ac') &&
      (enemy.isBoss || enemy.hp >= 36) &&
      getItemCount(state, 'grease_grenade') > 0
    ) {
      performCombatAction(state, { type: 'item', itemId: 'grease_grenade' }, CONTENT);
      continue;
    }
    if (
      (enemy.element === 'cringe' || enemy.element === 'ac') &&
      (enemy.isBoss || enemy.hp >= 36) &&
      getItemCount(state, 'static_capacitor') > 0
    ) {
      performCombatAction(state, { type: 'item', itemId: 'static_capacitor' }, CONTENT);
      continue;
    }
    if (
      (enemy.isBoss || enemy.element === 'perfume') &&
      enemy.element !== 'ac' &&
      getItemCount(state, 'icee_slush_bomb') > 0 &&
      enemy.hp > 14
    ) {
      performCombatAction(state, { type: 'item', itemId: 'icee_slush_bomb' }, CONTENT);
      continue;
    }
    if (
      enemy.element === 'grease' &&
      getItemCount(state, 'cologne_bomb') > 0 &&
      enemy.hp > 14
    ) {
      performCombatAction(state, { type: 'item', itemId: 'cologne_bomb' }, CONTENT);
      continue;
    }

    // Class-specific element-aware tactics
    if (state.playerClass === 'security') {
      if (
        !enemy.cited &&
        state.learnedSkillIds.includes('write_a_citation') &&
        state.mp >= CONTENT.skills.write_a_citation.mpCost &&
        enemy.hp >= 22
      ) {
        performCombatAction(state, { type: 'skill', skillId: 'write_a_citation' }, CONTENT);
      } else if (
        derived.weaponElement === 'grease' &&
        (enemy.element === 'static' || enemy.element === 'ac')
      ) {
        // Basic attack with Grease Fryer Skimmer hits Static/A/C for 2x!
        performCombatAction(state, { type: 'attack' }, CONTENT);
      } else if (
        state.learnedSkillIds.includes('maglite_bonk') &&
        state.mp >= CONTENT.skills.maglite_bonk.mpCost
      ) {
        performCombatAction(state, { type: 'skill', skillId: 'maglite_bonk' }, CONTENT);
      } else {
        performCombatAction(state, { type: 'attack' }, CONTENT);
      }
    } else if (state.playerClass === 'goth') {
      // Wallet Chain Lash (Cringe -> 2x vs Perfume & Static!)
      if (
        state.learnedSkillIds.includes('wallet_chain_lash') &&
        state.mp >= CONTENT.skills.wallet_chain_lash.mpCost &&
        (enemy.element === 'static' || enemy.element === 'perfume' || (!enemy.bleed && enemy.element !== 'cringe'))
      ) {
        performCombatAction(state, { type: 'skill', skillId: 'wallet_chain_lash' }, CONTENT);
      } else if (
        state.learnedSkillIds.includes('sarcastic_sigh') &&
        state.mp >= CONTENT.skills.sarcastic_sigh.mpCost &&
        enemy.element !== 'static'
      ) {
        // Sarcastic Sigh (Static -> 2x vs Cringe & A/C!)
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
        (enemy.element === 'grease' || enemy.element === 'cringe')
      ) {
        performCombatAction(state, { type: 'skill', skillId: 'spritz_and_swipe' }, CONTENT);
      } else {
        performCombatAction(state, { type: 'attack' }, CONTENT);
      }
    }
  }
  expect(safetyRounds).toBeLessThan(45);
}

function chooseTargetZone(state: GameState): string {
  if (state.quests.thaw_the_thermostat?.status === 'active') return 'clearance_basement';
  if (state.quests.beat_the_high_score?.status === 'active') return 'the_arcade';
  if (state.quests.rewind_cursed_tape?.status === 'active') return 'video_rental';
  if (state.quests.spritzer_gauntlet?.status === 'active') return 'dept_store';
  if (state.quests.break_sample_cartel?.status === 'active') return 'food_court';

  // Level-gating farm when previous quest completed before reaching next level
  if (state.quests.beat_the_high_score?.status === 'completed' && state.level < 6) return 'the_arcade';
  if (state.quests.rewind_cursed_tape?.status === 'completed' && state.level < 5) return 'video_rental';
  if (state.quests.spritzer_gauntlet?.status === 'completed' && state.level < 4) return 'dept_store';
  if (state.quests.break_sample_cartel?.status === 'completed' && state.level < 3) return 'food_court';
  return 'wishing_fountain';
}

function simulateCampaignRun(playerClass: PlayerClass, seed: number): GameState {
  const state = createNewCharacter(
    { name: `Sim-${playerClass}`, playerClass, seed },
    CONTENT,
  );

  // Verify class starter kit & auto-accepted starter quest
  expect(state.equipment.weapon).toBe(CONTENT.starterKits![playerClass].weaponId);
  expect(getItemCount(state, 'mall_nurse_bandage')).toBeGreaterThanOrEqual(2);
  expect(state.quests.clear_the_drain?.status).toBe('active');

  let totalSteps = 0;
  const maxDays = 14;

  while (
    state.quests.thaw_the_thermostat?.status !== 'completed' &&
    state.day <= maxDays &&
    totalSteps < 900
  ) {
    totalSteps++;
    const targetZone = chooseTargetZone(state);
    doShoppingAndCrafting(state, targetZone);
    consumeAvailableFoodAndBuzz(state);

    const derived = getDerivedStats(state, CONTENT);

    // Use daytime Fountain Rim rest when low on HP or Goth MP and Minutes remain
    if (
      (state.beatenUp ||
        state.hp < derived.maxHp * 0.55 ||
        (state.playerClass === 'goth' && state.mp < 10)) &&
      state.minutes >= 2 &&
      canRestAtFountain(state, CONTENT).allowed
    ) {
      restAtFountain(state, CONTENT);
      continue;
    }

    if (state.minutes < 1 || state.passedOut || !canAdventure(state, targetZone, CONTENT).allowed) {
      // Optional Nightcap at exact maxLiver before rollover
      const caps = getOrganCaps(state);
      if (state.organs.liver === caps.liver) {
        const boozeId = Object.keys(state.inventory).find(
          (id) =>
            (state.inventory[id] ?? 0) > 0 &&
            CONTENT.items[id]?.consumable?.track === 'liver',
        );
        if (boozeId && canConsumeItem(state, CONTENT.items[boozeId]).allowed) {
          consumeItem(state, boozeId, CONTENT);
        }
      }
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

    expect(Number.isNaN(state.hp)).toBe(false);
    expect(Number.isNaN(state.mp)).toBe(false);
    expect(Number.isNaN(state.quarters)).toBe(false);
    expect(state.hp).toBeGreaterThanOrEqual(1);
    expect(state.mp).toBeGreaterThanOrEqual(0);
  }

  return state;
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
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
      expect(
        winRate,
        `${playerClass} L1 win rate was ${(winRate * 100).toFixed(1)}%`,
      ).toBeGreaterThanOrEqual(0.7);
    });
  }
});

describe('Headless Multi-Day Zones 1-6 Campaign Simulation (All 3 Classes)', () => {
  const cases: Array<{ playerClass: PlayerClass; seeds: number[]; l6Skill: string }> = [
    {
      playerClass: 'security',
      seeds: [199701, 199711, 199721, 199731, 199741],
      l6Skill: 'polyester_uniform',
    },
    {
      playerClass: 'goth',
      seeds: [199702, 199712, 199722, 199732, 199742],
      l6Skill: 'dead_inside',
    },
    {
      playerClass: 'hustler',
      seeds: [199703, 199713, 199723, 199733, 199743],
      l6Skill: 'smooth_talker',
    },
  ];

  for (const { playerClass, seeds, l6Skill } of cases) {
    it(`plays ${playerClass} from Level 1 through Thaw the Thermostat (Zones 1-6, 5 seeds)`, () => {
      const daysPerRun: number[] = [];
      const minsPerRun: number[] = [];

      for (const seed of seeds) {
        const finalState = simulateCampaignRun(playerClass, seed);
        daysPerRun.push(finalState.day);
        minsPerRun.push(finalState.totalMinutesSpent);

        expect(finalState.day).toBeGreaterThanOrEqual(3);
        expect(finalState.day).toBeLessThanOrEqual(5);
        expect(finalState.level).toBe(6);
        expect(finalState.learnedSkillIds).toContain(l6Skill);
        expect(finalState.organUpgradeChosen).not.toBeNull();
        expect(
          finalState.organUpgrades.stomach +
            finalState.organUpgrades.liver +
            finalState.organUpgrades.jitters,
        ).toBe(3);

        // All 6 quests completed and all 4 bosses defeated
        expect(finalState.quests.clear_the_drain?.status).toBe('completed');
        expect(finalState.quests.break_sample_cartel?.status).toBe('completed');
        expect(finalState.quests.break_sample_cartel?.bossDefeated).toBe(true);
        expect(finalState.quests.spritzer_gauntlet?.status).toBe('completed');
        expect(finalState.quests.rewind_cursed_tape?.status).toBe('completed');
        expect(finalState.quests.rewind_cursed_tape?.bossDefeated).toBe(true);
        expect(finalState.quests.beat_the_high_score?.status).toBe('completed');
        expect(finalState.quests.beat_the_high_score?.bossDefeated).toBe(true);
        expect(finalState.quests.thaw_the_thermostat?.status).toBe('completed');
        expect(finalState.quests.thaw_the_thermostat?.bossDefeated).toBe(true);

        expect(finalState.companions.feral_mall_pigeon).toBeDefined();
        expect(finalState.unlockedZoneIds).toEqual(
          expect.arrayContaining([
            'wishing_fountain',
            'food_court',
            'dept_store',
            'video_rental',
            'the_arcade',
            'clearance_basement',
          ]),
        );

        const roundTripped = deserializeState(serializeState(finalState));
        expect(roundTripped).toEqual(finalState);
      }

      console.log(
        `[Sim ${playerClass}] days=${JSON.stringify(daysPerRun)} medianDays=${median(daysPerRun)} mins=${JSON.stringify(minsPerRun)} medianMins=${median(minsPerRun)}`,
      );
    });
  }
});
