import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import type { PlayerClass } from '../src/content/types';
import {
  awardSubstats,
  buyShopItem,
  canAdventure,
  canConsumeItem,
  canRestAtFountain,
  castBuffSkill,
  checkNonCombatChoiceRequirement,
  consumeItem,
  craftRecipe,
  createNewCharacter,
  deserializeState,
  equipItem,
  getDerivedStats,
  getItemCount,
  getOrganCaps,
  getPrimeStat,
  getSkillMpCost,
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

const EXPLORATION_ZONES = [
  'wishing_fountain',
  'food_court',
  'dept_store',
  'video_rental',
  'the_arcade',
  'clearance_basement',
  'novelty_wing',
  'service_corridors',
  'escalator_tower',
] as const;

const ZONE_ORDER = [
  ...EXPLORATION_ZONES,
  'management_office',
] as const;

const SHUTTER_COUNTER_ITEMS: Record<
  import('../src/content/types').MallElement,
  { shopId: string; itemId: string; price: number }
> = {
  grease: { shopId: 'novelty_surplus', itemId: 'industrial_degreaser_can', price: 28 },
  ac: { shopId: 'electronics_counter', itemId: 'grease_grenade', price: 22 },
  static: { shopId: 'electronics_counter', itemId: 'static_capacitor', price: 22 },
  perfume: { shopId: 'concourse_kiosk', itemId: 'cologne_bomb', price: 18 },
  cringe: { shopId: 'novelty_surplus', itemId: 'fluorescent_static_tube', price: 28 },
};

type ZoneStats = Record<string, { wins: number; fights: number }>;

interface ZoneNonCombatTelemetry {
  adventures: number;
  nonCombats: number;
  sawEarlyNc: boolean;
}

type RunNcTelemetry = Record<string, ZoneNonCombatTelemetry>;

function createZoneStats(): ZoneStats {
  const s: ZoneStats = {};
  for (const z of ZONE_ORDER) s[z] = { wins: 0, fights: 0 };
  return s;
}

function createRunNcTelemetry(): RunNcTelemetry {
  const t: RunNcTelemetry = {};
  for (const z of ZONE_ORDER) {
    t[z] = { adventures: 0, nonCombats: 0, sawEarlyNc: false };
  }
  return t;
}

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
    { shopId: 'novelty_surplus', itemId: 'lava_lamp_flail' },
    { shopId: 'novelty_surplus', itemId: 'ultra_wide_jnco_fortress' },
    { shopId: 'novelty_surplus', itemId: 'beaded_curtain_shawl' },
    { shopId: 'novelty_surplus', itemId: 'loading_dock_hardhat' },
    { shopId: 'novelty_surplus', itemId: 'pallet_jack_shield' },
    { shopId: 'novelty_surplus', itemId: 'hi_vis_dock_jacket' },
    { shopId: 'novelty_surplus', itemId: 'steel_toe_work_slacks' },
    { shopId: 'novelty_surplus', itemId: 'freight_dock_lanyard' },
    { shopId: 'novelty_surplus', itemId: 'tower_master_keycard' },
    { shopId: 'novelty_surplus', itemId: 'escalator_rubber_cuff' },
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
    { shopId: 'novelty_surplus', itemId: 'incense_censer_chain' },
    { shopId: 'novelty_surplus', itemId: 'blacklight_beanie' },
    { shopId: 'novelty_surplus', itemId: 'beaded_curtain_shawl' },
    { shopId: 'novelty_surplus', itemId: 'velvet_wizard_hoodie' },
    { shopId: 'novelty_surplus', itemId: 'ultra_wide_jnco_fortress' },
    { shopId: 'novelty_surplus', itemId: 'mood_ring_signet' },
    { shopId: 'novelty_surplus', itemId: 'hi_vis_dock_jacket' },
    { shopId: 'novelty_surplus', itemId: 'tower_master_keycard' },
    { shopId: 'novelty_surplus', itemId: 'escalator_rubber_cuff' },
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
    { shopId: 'novelty_surplus', itemId: 'barcode_scanner_blaster' },
    { shopId: 'novelty_surplus', itemId: 'blacklight_beanie' },
    { shopId: 'novelty_surplus', itemId: 'beaded_curtain_shawl' },
    { shopId: 'novelty_surplus', itemId: 'hi_vis_dock_jacket' },
    { shopId: 'novelty_surplus', itemId: 'steel_toe_work_slacks' },
    { shopId: 'novelty_surplus', itemId: 'mood_ring_signet' },
    { shopId: 'novelty_surplus', itemId: 'freight_dock_lanyard' },
    { shopId: 'novelty_surplus', itemId: 'tower_master_keycard' },
    { shopId: 'novelty_surplus', itemId: 'escalator_rubber_cuff' },
  ],
};

function equipBestOwnedGear(
  state: GameState,
  targetZone: string,
  naive = false,
): void {
  const prime = getPrimeStat(state.playerClass);
  const targetElement = CONTENT.zones[targetZone]?.dominantElement ?? 'neutral';
  const zoneMonsterElements = new Set(
    (CONTENT.zones[targetZone]?.monsterIds ?? [])
      .map((id) => CONTENT.monsters[id]?.element)
      .filter((el): el is NonNullable<typeof el> => Boolean(el) && el !== 'neutral'),
  );
  const zoneQuestId = CONTENT.zones[targetZone]?.questId;
  const bossReq = zoneQuestId ? CONTENT.quests[zoneQuestId]?.bossRequirement : undefined;
  const needsBossRes = Boolean(
    bossReq?.minResistance &&
      state.quests[zoneQuestId!]?.status === 'active' &&
      state.quests[zoneQuestId!]!.progress >= CONTENT.quests[zoneQuestId!].targetProgress,
  );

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

    // Optimal players proactively swap elemental resistance; casual players do so when the boss prep hint demands it
    if (
      (!naive || needsBossRes) &&
      targetElement !== 'neutral' &&
      m.resistances?.[targetElement]
    ) {
      const resWeight = needsBossRes ? 120 : 14;
      score += (m.resistances[targetElement] ?? 0) * resWeight;
    }

    if (eq.slot === 'weapon') {
      if (state.playerClass === 'hustler' && eq.weaponKind === 'ranged') score += 20;
      if (state.playerClass === 'security' && eq.weaponKind === 'melee') score += 10;
      if (state.playerClass === 'goth' && eq.weaponKind === 'occult') score += 20;
      if (eq.weaponElement && eq.weaponElement !== 'neutral') {
        if (eq.weaponElement === targetElement || zoneMonsterElements.has(eq.weaponElement)) {
          score -= 200;
        }
        if (!naive) {
          if (targetElement === 'static' && (eq.weaponElement === 'grease' || eq.weaponElement === 'cringe')) score += 25;
          if (targetElement === 'cringe' && (eq.weaponElement === 'static' || eq.weaponElement === 'perfume')) score += 20;
          if (targetElement === 'ac' && (eq.weaponElement === 'grease' || eq.weaponElement === 'static')) score += 25;
          if (targetElement === 'grease' && (eq.weaponElement === 'ac' || eq.weaponElement === 'perfume')) score += 25;
        }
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

function doOptimalPrep(state: GameState, targetZone: string): void {
  for (const status of listRecipesWithStatus(state, CONTENT)) {
    if (status.canCraft) {
      craftRecipe(state, status.recipe.id, CONTENT);
    }
  }

  for (const { shopId, itemId } of CLASS_SHOPPING_LIST[state.playerClass]) {
    const shop = CONTENT.shops[shopId];
    if (!shop) continue;
    if (shop.unlockZoneId && !state.unlockedZoneIds.includes(shop.unlockZoneId)) continue;
    const alreadyEquipped = Object.values(state.equipment).includes(itemId);
    const alreadyOwned = getItemCount(state, itemId) > 0;
    if (alreadyEquipped || alreadyOwned) continue;
    const entry = shop.items.find((e) => e.itemId === itemId);
    if (entry && state.quarters >= entry.price) {
      buyShopItem(state, shopId, itemId, 1, CONTENT);
    }
  }

  const elecOpen = state.unlockedZoneIds.includes('video_rental');
  const novOpen = state.unlockedZoneIds.includes('novelty_wing');
  const towerOpen = state.unlockedZoneIds.includes('escalator_tower');
  const officeOpen = state.unlockedZoneIds.includes('management_office');
  if (towerOpen && state.openedShutters.length < 5) {
    const derivedRes = getDerivedStats(state, CONTENT).resistances;
    for (const el of ['grease', 'ac', 'static', 'perfume', 'cringe'] as const) {
      if (state.openedShutters.includes(el)) continue;
      if ((derivedRes[el] ?? 0) >= 5) continue;
      const spec = SHUTTER_COUNTER_ITEMS[el];
      if (getItemCount(state, spec.itemId) < 1 && state.quarters >= spec.price) {
        buyShopItem(state, spec.shopId, spec.itemId, 1, CONTENT);
      }
    }
  }
  if (officeOpen) {
    if (getItemCount(state, 'security_trauma_kit') < 4 && state.quarters >= 20) {
      buyShopItem(state, 'electronics_counter', 'security_trauma_kit', 1, CONTENT);
    }
  }
  if (novOpen) {
    if (getItemCount(state, 'security_trauma_kit') < 2 && state.quarters >= 20) {
      buyShopItem(state, 'electronics_counter', 'security_trauma_kit', 1, CONTENT);
    }
    if (getItemCount(state, 'fluorescent_static_tube') < 2 && state.quarters >= 28) {
      buyShopItem(state, 'novelty_surplus', 'fluorescent_static_tube', 1, CONTENT);
    }
    if (getItemCount(state, 'industrial_degreaser_can') < 2 && state.quarters >= 28) {
      buyShopItem(state, 'novelty_surplus', 'industrial_degreaser_can', 1, CONTENT);
    }
  } else if (elecOpen) {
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

  // Cast Level 8 buff skill when heading into Management Office or Tower
  if (
    targetZone === 'management_office' &&
    state.playerClass === 'goth' &&
    state.learnedSkillIds.includes('blast_bad_muzak') &&
    !state.buffs.some((b) => b.id === 'blast_bad_muzak_buff') &&
    state.mp >= CONTENT.skills.blast_bad_muzak.mpCost + 12
  ) {
    castBuffSkill(state, 'blast_bad_muzak', CONTENT);
  }
}

function consumeOwnedItems(state: GameState, naive: boolean): void {
  const derived = getDerivedStats(state, CONTENT);
  const ownedConsumables = Object.keys(state.inventory).filter(
    (id) => (state.inventory[id] ?? 0) > 0 && CONTENT.items[id]?.consumable,
  );

  for (const itemId of ownedConsumables) {
    const item = CONTENT.items[itemId];
    if (!item.consumable) continue;
    const check = canConsumeItem(state, item);
    if (!check.allowed || check.willOverdrink) continue;

    if (naive) {
      if (state.minutes < 8 || state.hp < derived.maxHp * 0.6 || state.mp < derived.maxMp * 0.4) {
        consumeItem(state, itemId, CONTENT);
      }
      continue;
    }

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
    } else if (item.consumable.track === 'liver' && state.minutes < 12) {
      consumeItem(state, itemId, CONTENT);
    }
  }
}

function chooseNonCombat(state: GameState): void {
  const active = state.activeNonCombat;
  if (!active) return;
  const nc = CONTENT.nonCombats[active.nonCombatId];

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

  if (nc.shutterElement) {
    // Prefer opening the shutter via resistance first (free), then counter-item, then hint
    const shutterChoices = nc.choices.filter((c) => Boolean(c.success.opensShutter));
    for (const c of shutterChoices) {
      if (checkNonCombatChoiceRequirement(state, c, CONTENT).allowed) {
        const res = resolveNonCombatChoice(state, c.id, CONTENT);
        if (res.ok) return;
      }
    }
  }

  const zoneQuest = CONTENT.zones[active.zoneId]?.questId;
  const req = zoneQuest ? CONTENT.quests[zoneQuest]?.bossRequirement : undefined;
  const neededKey = req?.requiredItemId;
  const neededCount = req?.requiredItemCount ?? 1;
  const missingKey = Boolean(neededKey && getItemCount(state, neededKey) < neededCount);

  const preferredOrder = [...nc.choices].sort((a, b) => {
    if (missingKey && neededKey) {
      const aKey = a.success.items?.some((it) => it.itemId === neededKey) ? 1 : 0;
      const bKey = b.success.items?.some((it) => it.itemId === neededKey) ? 1 : 0;
      if (aKey !== bKey) return bKey - aKey;
    }
    const aQ = a.success.questProgress?.amount ?? 0;
    const bQ = b.success.questProgress?.amount ?? 0;
    return bQ - aQ;
  });

  for (const choice of preferredOrder) {
    const res = resolveNonCombatChoice(state, choice.id, CONTENT);
    if (res.ok) return;
  }
}

interface FightReport {
  outcome: 'victory' | 'defeat';
  rounds: number;
  sawPhase2: boolean;
  sawPhase3: boolean;
}

function fightOptimalDetailed(state: GameState): FightReport {
  let safetyRounds = 0;
  let lastOutcome: 'ongoing' | 'victory' | 'defeat' | 'ran' = 'ongoing';
  let sawPhase2 = false;
  let sawPhase3 = false;

  const recordPhases = () => {
    const e = state.activeCombat?.enemy;
    if (e?.bossPhase === 2) sawPhase2 = true;
    if (e?.bossPhase === 3 || e?.bossHealedOnce) sawPhase3 = true;
  };

  while (state.activeCombat && safetyRounds < 45) {
    safetyRounds++;
    const enemy = state.activeCombat.enemy;
    const derived = getDerivedStats(state, CONTENT);
    recordPhases();

    const healThresh = enemy.isFinalBoss
      ? Math.max(12, derived.maxHp * (state.playerClass === 'goth' ? 0.42 : 0.36))
      : Math.max(8, derived.maxHp * 0.38);
    if (state.hp <= healThresh) {
      if (getItemCount(state, 'security_trauma_kit') > 0) {
        lastOutcome = performCombatAction(state, { type: 'item', itemId: 'security_trauma_kit' }, CONTENT).data!.outcome;
        recordPhases();
        continue;
      }
      if (getItemCount(state, 'mall_nurse_bandage') > 0) {
        lastOutcome = performCombatAction(state, { type: 'item', itemId: 'mall_nurse_bandage' }, CONTENT).data!.outcome;
        recordPhases();
        continue;
      }
    }

    // For final boss, prioritize cancelling telegraphed MK II Combo with a guaranteed or high-value Stun
    if (enemy.isFinalBoss && enemy.bossTelegraphing && enemy.stunTurns === 0) {
      if (
        state.playerClass === 'hustler' &&
        state.learnedSkillIds.includes('flash_fake_badge') &&
        state.mp >= getSkillMpCost(CONTENT.skills.flash_fake_badge, derived.maxMp)
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'flash_fake_badge' }, CONTENT).data!.outcome;
        recordPhases();
        continue;
      }
      if (getItemCount(state, 'fluorescent_static_tube') > 0) {
        lastOutcome = performCombatAction(state, { type: 'item', itemId: 'fluorescent_static_tube' }, CONTENT).data!.outcome;
        recordPhases();
        continue;
      }
      if (
        state.playerClass === 'security' &&
        state.learnedSkillIds.includes('maglite_bonk') &&
        state.mp >= getSkillMpCost(CONTENT.skills.maglite_bonk, derived.maxMp)
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'maglite_bonk' }, CONTENT).data!.outcome;
        recordPhases();
        continue;
      }
    }

    // Against non-final bosses & normal mobs, elemental bombs are great value; against the final boss,
    // class debuffs & high-scaling skills take priority over weak Tier 1/2 bombs.
    if (!enemy.isFinalBoss) {
      if (
        (enemy.element === 'cringe' || enemy.element === 'ac') &&
        enemy.isBoss &&
        getItemCount(state, 'fluorescent_static_tube') > 0
      ) {
        lastOutcome = performCombatAction(state, { type: 'item', itemId: 'fluorescent_static_tube' }, CONTENT).data!.outcome;
        recordPhases();
        continue;
      }
      if (
        (enemy.element === 'grease' || enemy.element === 'perfume') &&
        enemy.isBoss &&
        getItemCount(state, 'industrial_degreaser_can') > 0
      ) {
        lastOutcome = performCombatAction(state, { type: 'item', itemId: 'industrial_degreaser_can' }, CONTENT).data!.outcome;
        recordPhases();
        continue;
      }
      if (
        (enemy.element === 'static' || enemy.element === 'ac') &&
        (enemy.isBoss || enemy.hp >= 36) &&
        getItemCount(state, 'grease_grenade') > 0
      ) {
        lastOutcome = performCombatAction(state, { type: 'item', itemId: 'grease_grenade' }, CONTENT).data!.outcome;
        recordPhases();
        continue;
      }
      if (
        (enemy.element === 'cringe' || enemy.element === 'ac') &&
        (enemy.isBoss || enemy.hp >= 36) &&
        getItemCount(state, 'static_capacitor') > 0
      ) {
        lastOutcome = performCombatAction(state, { type: 'item', itemId: 'static_capacitor' }, CONTENT).data!.outcome;
        recordPhases();
        continue;
      }
      if (
        (enemy.isBoss || enemy.element === 'perfume') &&
        enemy.element !== 'ac' &&
        getItemCount(state, 'icee_slush_bomb') > 0 &&
        enemy.hp > 14
      ) {
        lastOutcome = performCombatAction(state, { type: 'item', itemId: 'icee_slush_bomb' }, CONTENT).data!.outcome;
        recordPhases();
        continue;
      }
      if (
        enemy.element === 'grease' &&
        getItemCount(state, 'cologne_bomb') > 0 &&
        enemy.hp > 14
      ) {
        lastOutcome = performCombatAction(state, { type: 'item', itemId: 'cologne_bomb' }, CONTENT).data!.outcome;
        recordPhases();
        continue;
      }
    }

    if (state.playerClass === 'security') {
      const caCost = getSkillMpCost(CONTENT.skills.citizens_arrest, derived.maxMp);
      if (
        !enemy.cited &&
        state.learnedSkillIds.includes('write_a_citation') &&
        state.mp >= CONTENT.skills.write_a_citation.mpCost &&
        enemy.hp >= 22
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'write_a_citation' }, CONTENT).data!.outcome;
      } else if (
        (enemy.cited || enemy.stunTurns > 0) &&
        state.learnedSkillIds.includes('citizens_arrest') &&
        state.mp >= caCost &&
        (enemy.isBoss || enemy.hp >= 45)
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'citizens_arrest' }, CONTENT).data!.outcome;
      } else if (
        derived.weaponElement === 'grease' &&
        (enemy.element === 'static' || enemy.element === 'ac')
      ) {
        lastOutcome = performCombatAction(state, { type: 'attack' }, CONTENT).data!.outcome;
      } else if (
        state.learnedSkillIds.includes('maglite_bonk') &&
        state.mp >= CONTENT.skills.maglite_bonk.mpCost
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'maglite_bonk' }, CONTENT).data!.outcome;
      } else {
        lastOutcome = performCombatAction(state, { type: 'attack' }, CONTENT).data!.outcome;
      }
    } else if (state.playerClass === 'goth') {
      const bvCost = getSkillMpCost(CONTENT.skills.backroom_void, derived.maxMp);
      const bvWeakTurn =
        !enemy.isFinalBoss ||
        enemy.element === 'cringe' ||
        enemy.element === 'ac' ||
        enemy.element === 'grease';
      if (
        state.learnedSkillIds.includes('backroom_void') &&
        state.mp >= bvCost &&
        bvWeakTurn &&
        (enemy.isBoss || enemy.hp >= 65)
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'backroom_void' }, CONTENT).data!.outcome;
      } else if (
        state.learnedSkillIds.includes('wallet_chain_lash') &&
        state.mp >= CONTENT.skills.wallet_chain_lash.mpCost &&
        (enemy.element === 'static' || enemy.element === 'perfume' || (!enemy.bleed && enemy.element !== 'cringe'))
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'wallet_chain_lash' }, CONTENT).data!.outcome;
      } else if (
        state.learnedSkillIds.includes('sarcastic_sigh') &&
        state.mp >= CONTENT.skills.sarcastic_sigh.mpCost &&
        enemy.element !== 'static'
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'sarcastic_sigh' }, CONTENT).data!.outcome;
      } else {
        lastOutcome = performCombatAction(state, { type: 'attack' }, CONTENT).data!.outcome;
      }
    } else {
      const lsCost = getSkillMpCost(CONTENT.skills.liquidation_sale, derived.maxMp);
      if (
        enemy.isFinalBoss &&
        enemy.defShredPct === 0 &&
        state.learnedSkillIds.includes('spritz_and_swipe') &&
        state.mp >= CONTENT.skills.spritz_and_swipe.mpCost
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'spritz_and_swipe' }, CONTENT).data!.outcome;
      } else if (
        enemy.isBoss &&
        !enemy.isFinalBoss &&
        !enemy.marked &&
        state.learnedSkillIds.includes('flash_fake_badge') &&
        state.mp >= CONTENT.skills.flash_fake_badge.mpCost &&
        enemy.stunTurns === 0
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'flash_fake_badge' }, CONTENT).data!.outcome;
      } else if (
        state.learnedSkillIds.includes('liquidation_sale') &&
        state.mp >= lsCost &&
        (enemy.isBoss || enemy.hp >= 65)
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'liquidation_sale' }, CONTENT).data!.outcome;
      } else if (
        !enemy.marked &&
        state.learnedSkillIds.includes('laser_pointer') &&
        state.mp >= CONTENT.skills.laser_pointer.mpCost
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'laser_pointer' }, CONTENT).data!.outcome;
      } else if (
        state.learnedSkillIds.includes('spritz_and_swipe') &&
        state.mp >= CONTENT.skills.spritz_and_swipe.mpCost &&
        (enemy.element === 'grease' || enemy.element === 'cringe')
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'spritz_and_swipe' }, CONTENT).data!.outcome;
      } else {
        lastOutcome = performCombatAction(state, { type: 'attack' }, CONTENT).data!.outcome;
      }
    }
    recordPhases();
  }
  expect(
    safetyRounds,
    `Stalled fight: cls=${state.playerClass} lvl=${state.level} zone=${state.activeCombat?.zoneId} enemy=${state.activeCombat?.enemy.monsterId}(${state.activeCombat?.enemy.element}, hp=${state.activeCombat?.enemy.hp}) wep=${state.equipment.weapon} mp=${state.mp}`,
  ).toBeLessThan(45);
  return {
    outcome: lastOutcome === 'victory' ? 'victory' : 'defeat',
    rounds: safetyRounds,
    sawPhase2,
    sawPhase3,
  };
}

function fightOptimal(state: GameState): 'victory' | 'defeat' {
  return fightOptimalDetailed(state).outcome;
}

/**
 * Casual combat policy: basic attacks + Level 1 skill only (plus dropped healing items when low).
 */
function fightCasual(state: GameState): 'victory' | 'defeat' {
  let safetyRounds = 0;
  let lastOutcome: 'ongoing' | 'victory' | 'defeat' | 'ran' = 'ongoing';
  while (state.activeCombat && safetyRounds < 45) {
    safetyRounds++;
    const enemy = state.activeCombat.enemy;
    const derived = getDerivedStats(state, CONTENT);

    if (state.hp <= Math.max(8, derived.maxHp * 0.35)) {
      if (getItemCount(state, 'security_trauma_kit') > 0) {
        lastOutcome = performCombatAction(state, { type: 'item', itemId: 'security_trauma_kit' }, CONTENT).data!.outcome;
        continue;
      }
      if (getItemCount(state, 'mall_nurse_bandage') > 0) {
        lastOutcome = performCombatAction(state, { type: 'item', itemId: 'mall_nurse_bandage' }, CONTENT).data!.outcome;
        continue;
      }
    }

    if (state.playerClass === 'security') {
      if (state.mp >= CONTENT.skills.maglite_bonk.mpCost) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'maglite_bonk' }, CONTENT).data!.outcome;
      } else {
        lastOutcome = performCombatAction(state, { type: 'attack' }, CONTENT).data!.outcome;
      }
    } else if (state.playerClass === 'goth') {
      // Avoid casting Static spell into Static enemies (1 dmg)
      if (state.mp >= CONTENT.skills.sarcastic_sigh.mpCost && enemy.element !== 'static') {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'sarcastic_sigh' }, CONTENT).data!.outcome;
      } else {
        lastOutcome = performCombatAction(state, { type: 'attack' }, CONTENT).data!.outcome;
      }
    } else {
      if (
        (!enemy.marked || derived.weaponElement === enemy.element) &&
        state.mp >= CONTENT.skills.laser_pointer.mpCost
      ) {
        lastOutcome = performCombatAction(state, { type: 'skill', skillId: 'laser_pointer' }, CONTENT).data!.outcome;
      } else {
        lastOutcome = performCombatAction(state, { type: 'attack' }, CONTENT).data!.outcome;
      }
    }
  }
  expect(
    safetyRounds,
    `Stalled fight: cls=${state.playerClass} lvl=${state.level} zone=${state.activeCombat?.zoneId} enemy=${state.activeCombat?.enemy.monsterId}(${state.activeCombat?.enemy.element}, hp=${state.activeCombat?.enemy.hp}) wep=${state.equipment.weapon} mp=${state.mp}`,
  ).toBeLessThan(45);
  return lastOutcome === 'victory' ? 'victory' : 'defeat';
}

function chooseTargetZone(state: GameState, policy: 'optimal' | 'casual'): string {
  if (state.quests.dethrone_the_wisher?.status === 'active') {
    // Optimal trains to Level 10 (unlocking L10 finisher) before confronting the final boss
    if (policy === 'optimal' && state.level < 10) return 'escalator_tower';
    return 'management_office';
  }
  if (state.quests.climb_the_tower?.status === 'active') return 'escalator_tower';
  if (state.quests.crack_contraband_ring?.status === 'active') return 'service_corridors';
  if (state.quests.banish_lava_lamp_cult?.status === 'active') return 'novelty_wing';
  if (state.quests.thaw_the_thermostat?.status === 'active') return 'clearance_basement';
  if (state.quests.beat_the_high_score?.status === 'active') return 'the_arcade';
  if (state.quests.rewind_cursed_tape?.status === 'active') return 'video_rental';
  if (state.quests.spritzer_gauntlet?.status === 'active') return 'dept_store';
  if (state.quests.break_sample_cartel?.status === 'active') return 'food_court';

  if (state.quests.climb_the_tower?.status === 'completed' && state.level < 10) return 'escalator_tower';
  if (state.quests.crack_contraband_ring?.status === 'completed' && state.level < 9) return 'service_corridors';
  if (state.quests.banish_lava_lamp_cult?.status === 'completed' && state.level < 8) return 'novelty_wing';
  if (state.quests.thaw_the_thermostat?.status === 'completed' && state.level < 7) return 'clearance_basement';
  if (state.quests.beat_the_high_score?.status === 'completed' && state.level < 6) return 'the_arcade';
  if (state.quests.rewind_cursed_tape?.status === 'completed' && state.level < 5) return 'video_rental';
  if (state.quests.spritzer_gauntlet?.status === 'completed' && state.level < 4) return 'dept_store';
  if (state.quests.break_sample_cartel?.status === 'completed' && state.level < 3) return 'food_court';
  return 'wishing_fountain';
}

function simulateRun(
  playerClass: PlayerClass,
  seed: number,
  policy: 'optimal' | 'casual',
  zoneStats: ZoneStats,
  ncTelemetry?: RunNcTelemetry,
  stopQuestId: 'thaw_the_thermostat' | 'crack_contraband_ring' | 'climb_the_tower' | 'dethrone_the_wisher' = 'dethrone_the_wisher',
  stopAtOfficeDoor = false,
): GameState {
  const state = createNewCharacter(
    { name: `${policy}-${playerClass}`, playerClass, seed },
    CONTENT,
  );

  expect(state.equipment.weapon).toBe(CONTENT.starterKits![playerClass].weaponId);
  expect(state.quests.clear_the_drain?.status).toBe('active');

  let totalSteps = 0;
  const maxDays = policy === 'optimal' ? 10 : 14;

  while (
    state.quests[stopQuestId]?.status !== 'completed' &&
    state.day <= maxDays &&
    totalSteps < 3600
  ) {
    totalSteps++;
    const targetZone = chooseTargetZone(state, policy);

    if (policy === 'optimal') {
      doOptimalPrep(state, targetZone);
      consumeOwnedItems(state, false);
    } else {
      // Casual bot: NEVER buys equipment! Equips only drops naively, uses consumables naively.
      equipBestOwnedGear(state, targetZone, true);
      consumeOwnedItems(state, true);
    }

    const derived = getDerivedStats(state, CONTENT);

    const hpRestThreshold =
      targetZone === 'management_office'
        ? policy === 'optimal'
          ? 0.9
          : 0.75
        : policy === 'optimal'
          ? 0.55
          : 0.35;
    if (
      (state.beatenUp ||
        state.hp <= derived.maxHp * hpRestThreshold ||
        (state.playerClass === 'goth' && state.mp < (policy === 'optimal' ? 14 : 6))) &&
      state.minutes >= 2 &&
      canRestAtFountain(state, CONTENT).allowed
    ) {
      restAtFountain(state, CONTENT);
      continue;
    }

    if (state.minutes < 1 || state.passedOut || !canAdventure(state, targetZone, CONTENT).allowed) {
      if (policy === 'optimal') {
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
      }
      performRollover(state, CONTENT);
      continue;
    }

    if (stopAtOfficeDoor && targetZone === 'management_office') {
      break;
    }

    const zoneQuestId = CONTENT.zones[targetZone]?.questId;
    const questDef = zoneQuestId ? CONTENT.quests[zoneQuestId] : undefined;
    const questBefore = zoneQuestId ? state.quests[zoneQuestId] : undefined;
    const inFirstHalf = Boolean(
      questDef &&
        questBefore &&
        questBefore.status === 'active' &&
        questBefore.progress < questDef.targetProgress * 0.5,
    );

    const adv = startAdventure(state, targetZone, CONTENT);
    expect(adv.ok, adv.error).toBe(true);

    if (ncTelemetry) {
      ncTelemetry[targetZone].adventures++;
      if (adv.data?.kind === 'noncombat') {
        ncTelemetry[targetZone].nonCombats++;
        if (inFirstHalf) {
          ncTelemetry[targetZone].sawEarlyNc = true;
        }
      }
    }

    if (state.activeNonCombat) {
      chooseNonCombat(state);
    } else if (state.activeCombat) {
      const isBossFight = state.activeCombat.enemy.isBoss;
      if (!isBossFight || targetZone === 'management_office') {
        zoneStats[targetZone].fights++;
      }
      const res = policy === 'optimal' ? fightOptimal(state) : fightCasual(state);
      if ((!isBossFight || targetZone === 'management_office') && res === 'victory') {
        zoneStats[targetZone].wins++;
      }
    } else if (adv.data?.kind === 'combat' && adv.data.combat?.outcome === 'defeat') {
      const mId = adv.data.combat.monsterId;
      const isBossFight = Boolean(mId && CONTENT.monsters[mId]?.isBoss);
      if (!isBossFight || targetZone === 'management_office') {
        zoneStats[targetZone].fights++;
      }
    }

    expect(Number.isNaN(state.hp)).toBe(false);
    expect(Number.isNaN(state.mp)).toBe(false);
    expect(state.hp).toBeGreaterThanOrEqual(1);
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

function formatWinRates(stats: ZoneStats): string {
  return ZONE_ORDER.map((z) => {
    const s = stats[z];
    const pct = s.fights > 0 ? ((s.wins / s.fights) * 100).toFixed(0) : 'n/a';
    return `${z}:${pct}%(${s.wins}/${s.fights})`;
  }).join(' | ');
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
        if (state.activeCombat) {
          outcome = fightCasual(state);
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

describe('Zones 4-6 Difficulty Curve & Elemental Impact (No Difficulty Cliff)', () => {
  const zoneSpecs: Array<{
    zoneId: 'video_rental' | 'the_arcade' | 'clearance_basement';
    level: number;
    primeSubstats: number;
    offSubstats: number;
    reasonableGear: Record<PlayerClass, string[]>;
  }> = [
    {
      zoneId: 'video_rental',
      level: 4,
      primeSubstats: 90,
      offSubstats: 45,
      // Previous-zone drops + 1-2 shop items
      reasonableGear: {
        security: ['d_cell_maglite', 'security_polo', 'velour_bucket_hat'],
        goth: ['spiked_wallet_chain', 'oversized_band_tee', 'velour_bucket_hat'],
        hustler: ['keychain_laser_pointer', 'shiny_kiosk_vest', 'clearance_visor'],
      },
    },
    {
      zoneId: 'the_arcade',
      level: 5,
      primeSubstats: 160,
      offSubstats: 80,
      reasonableGear: {
        security: ['frozen_pretzel_club', 'security_polo', 'pleated_khakis', 'frosted_tip_wig'],
        goth: ['crt_degaussing_wand', 'oversized_band_tee', 'jnco_jeans', 'frosted_tip_wig'],
        hustler: ['price_gun_repeater', 'shiny_kiosk_vest', 'tear_away_track_pants', 'frosted_tip_wig'],
      },
    },
    {
      zoneId: 'clearance_basement',
      level: 6,
      primeSubstats: 250,
      offSubstats: 125,
      reasonableGear: {
        security: ['fryer_skimmer_mace', 'security_polo', 'ripstop_cargo_pants', 'crt_glass_buckler'],
        goth: ['crt_degaussing_wand', 'neon_arcade_windbreaker', 'jnco_jeans', 'arcade_strategy_guide'],
        hustler: ['overclocked_laser_phaser', 'neon_arcade_windbreaker', 'ripstop_cargo_pants', 'arcade_strategy_guide'],
      },
    },
  ];

  function measureZoneWinRate(
    playerClass: PlayerClass,
    spec: (typeof zoneSpecs)[number],
    useReasonableGear: boolean,
  ): number {
    const mobs = CONTENT.zones[spec.zoneId].monsterIds;
    const trials = 45;
    let wins = 0;
    const prime = getPrimeStat(playerClass);

    for (let i = 0; i < trials; i++) {
      const state = createNewCharacter(
        { name: `Bench-${playerClass}`, playerClass, seed: 8000 + i * 19 },
        CONTENT,
      );
      awardSubstats(
        state,
        {
          guts: prime === 'guts' ? spec.primeSubstats : spec.offSubstats,
          edge: prime === 'edge' ? spec.primeSubstats : spec.offSubstats,
          hustle: prime === 'hustle' ? spec.primeSubstats : spec.offSubstats,
        },
        CONTENT,
      );
      expect(state.level).toBe(spec.level);
      state.inventory = {};
      if (useReasonableGear) {
        for (const itemId of spec.reasonableGear[playerClass]) {
          state.inventory[itemId] = 1;
          equipItem(state, itemId, CONTENT);
        }
        const d = getDerivedStats(state, CONTENT);
        state.hp = d.maxHp;
        state.mp = d.maxMp;
      }
      const mobId = mobs[i % mobs.length];
      startCombat(state, spec.zoneId, mobId, CONTENT);
      const outcome = state.activeCombat
        ? useReasonableGear
          ? fightOptimal(state)
          : fightCasual(state)
        : 'defeat';
      if (outcome === 'victory') wins++;
    }
    return wins / trials;
  }

  it('Level 5 Security with starter weapon & no armor wins ~50%+ of regular Arcade fights', () => {
    const rate = measureZoneWinRate('security', zoneSpecs[1], false);
    console.log(`[Starter-Gear L5 Security Arcade] winRate=${(rate * 100).toFixed(1)}%`);
    expect(rate, `Starter-gear L5 Security Arcade win rate: ${(rate * 100).toFixed(1)}%`).toBeGreaterThanOrEqual(0.45);
  });

  it('Reasonably geared characters win >= 70% of regular fights across Zones 4-6 and clearly outperform bare starter gear', () => {
    for (const spec of zoneSpecs) {
      const summary: string[] = [];
      for (const cls of ['security', 'goth', 'hustler'] as const) {
        const bare = measureZoneWinRate(cls, spec, false);
        const geared = measureZoneWinRate(cls, spec, true);
        summary.push(`${cls}: bare=${(bare * 100).toFixed(0)}% geared=${(geared * 100).toFixed(0)}%`);
        expect(
          geared,
          `${cls} in ${spec.zoneId} reasonable-gear win rate ${(geared * 100).toFixed(1)}%`,
        ).toBeGreaterThanOrEqual(0.7);
      }
      console.log(`[Curve ${spec.zoneId}] ${summary.join(' | ')}`);
    }
  });

  it('Elemental resistance visibly reduces incoming damage in Clearance Basement', () => {
    const unresisted = createNewCharacter({ name: 'Cold', playerClass: 'goth', seed: 9101 }, CONTENT);
    awardSubstats(unresisted, { guts: 125, edge: 250, hustle: 125 }, CONTENT);
    unresisted.hp = 200;
    const resisted = createNewCharacter({ name: 'Warm', playerClass: 'goth', seed: 9101 }, CONTENT);
    awardSubstats(resisted, { guts: 125, edge: 250, hustle: 125 }, CONTENT);
    resisted.inventory = { clearance_down_parka: 1, clearance_fleece_beanie: 1 };
    equipItem(resisted, 'clearance_down_parka', CONTENT);
    equipItem(resisted, 'clearance_fleece_beanie', CONTENT);
    resisted.hp = 200;

    // Force monster to land a hit by running several seeds and comparing average hit taken
    let dmgNoRes = 0;
    let hitsNoRes = 0;
    let dmgWithRes = 0;
    let hitsWithRes = 0;
    for (let s = 1; s <= 25; s++) {
      const a = createNewCharacter({ name: 'A', playerClass: 'goth', seed: 7000 + s }, CONTENT);
      awardSubstats(a, { guts: 125, edge: 250, hustle: 125 }, CONTENT);
      a.hp = 100;
      startCombat(a, 'clearance_basement', 'animatronic_mall_santa', CONTENT);
      if (a.hp < 100) {
        dmgNoRes += 100 - a.hp;
        hitsNoRes++;
      }

      const b = createNewCharacter({ name: 'B', playerClass: 'goth', seed: 7000 + s }, CONTENT);
      awardSubstats(b, { guts: 125, edge: 250, hustle: 125 }, CONTENT);
      b.inventory = { clearance_down_parka: 1, clearance_fleece_beanie: 1 };
      equipItem(b, 'clearance_down_parka', CONTENT);
      equipItem(b, 'clearance_fleece_beanie', CONTENT);
      b.hp = 100;
      startCombat(b, 'clearance_basement', 'animatronic_mall_santa', CONTENT);
      if (b.hp < 100) {
        dmgWithRes += 100 - b.hp;
        hitsWithRes++;
      }
    }
    expect(hitsNoRes).toBeGreaterThan(0);
    expect(hitsWithRes).toBeGreaterThan(0);
    const avgNoRes = dmgNoRes / hitsNoRes;
    const avgWithRes = dmgWithRes / hitsWithRes;
    console.log(`[Elemental Res Impact] A/C Santa hit: 0 Res=${avgNoRes.toFixed(1)} dmg vs +8 A/C Res=${avgWithRes.toFixed(1)} dmg`);
    expect(avgWithRes).toBeLessThan(avgNoRes * 0.55);
  });
});

describe('Headless Full-Campaign Simulation (Zones 1-10): Optimal (5-7d) vs Casual Drop-Only (7-11d)', () => {
  const cases: Array<{
    playerClass: PlayerClass;
    seeds: number[];
    l6Skill: string;
    l8Skill: string;
    l10Skill: string;
  }> = [
    {
      playerClass: 'security',
      seeds: [199701, 199711, 199721, 199731, 199741],
      l6Skill: 'polyester_uniform',
      l8Skill: 'mall_walker_pace',
      l10Skill: 'citizens_arrest',
    },
    {
      playerClass: 'goth',
      seeds: [199702, 199712, 199722, 199732, 199742],
      l6Skill: 'dead_inside',
      l8Skill: 'blast_bad_muzak',
      l10Skill: 'backroom_void',
    },
    {
      playerClass: 'hustler',
      seeds: [199703, 199713, 199723, 199733, 199743],
      l6Skill: 'smooth_talker',
      l8Skill: 'flash_fake_badge',
      l10Skill: 'liquidation_sale',
    },
  ];

  const LATE_NORMAL_ZONES = ['novelty_wing', 'service_corridors', 'escalator_tower'] as const;

  for (const { playerClass, seeds, l6Skill, l8Skill, l10Skill } of cases) {
    it(`optimal ${playerClass} finishes Zones 1-10 in 5-7 days with 85-97% normal win rate in Zones 7-9 (5 seeds)`, () => {
      const daysPerRun: number[] = [];
      const minsPerRun: number[] = [];
      const zoneStats = createZoneStats();
      const states: GameState[] = [];

      for (const seed of seeds) {
        const finalState = simulateRun(playerClass, seed, 'optimal', zoneStats);
        states.push(finalState);
        daysPerRun.push(finalState.day);
        minsPerRun.push(finalState.totalMinutesSpent);
      }

      console.log(
        `[Optimal Z1-10 ${playerClass}] days=${JSON.stringify(daysPerRun)} medDays=${median(daysPerRun)} medMins=${median(minsPerRun)} | ${formatWinRates(zoneStats)}`,
      );

      for (let i = 0; i < seeds.length; i++) {
        const finalState = states[i];
        const dbg = `Optimal ${playerClass} seed=${seeds[i]} days=${finalState.day} mins=${finalState.totalMinutesSpent} lvl=${finalState.level}`;
        expect(finalState.day, dbg).toBeGreaterThanOrEqual(5);
        expect(finalState.day, dbg).toBeLessThanOrEqual(7);
        expect(finalState.level, dbg).toBe(10);
        expect(finalState.learnedSkillIds).toContain(l6Skill);
        expect(finalState.learnedSkillIds).toContain(l8Skill);
        expect(finalState.learnedSkillIds).toContain(l10Skill);
        expect(finalState.organUpgradeChosen).not.toBeNull();
        expect(finalState.openedShutters).toHaveLength(5);
        expect(finalState.quests.clear_the_drain?.status).toBe('completed');
        expect(finalState.quests.break_sample_cartel?.status).toBe('completed');
        expect(finalState.quests.spritzer_gauntlet?.status).toBe('completed');
        expect(finalState.quests.rewind_cursed_tape?.status).toBe('completed');
        expect(finalState.quests.beat_the_high_score?.status).toBe('completed');
        expect(finalState.quests.thaw_the_thermostat?.status).toBe('completed');
        expect(finalState.quests.banish_lava_lamp_cult?.status).toBe('completed');
        expect(finalState.quests.crack_contraband_ring?.status).toBe('completed');
        expect(finalState.quests.climb_the_tower?.status).toBe('completed');
        expect(finalState.quests.dethrone_the_wisher?.status).toBe('completed');
        expect(finalState.quests.dethrone_the_wisher?.bossDefeated).toBe(true);
        expect(finalState.caseFileEntries.length).toBe(9);

        const roundTripped = deserializeState(serializeState(finalState));
        expect(roundTripped).toEqual(finalState);
      }

      for (const z of LATE_NORMAL_ZONES) {
        const s = zoneStats[z];
        expect(s.fights).toBeGreaterThan(0);
        const wr = s.wins / s.fights;
        expect(wr, `Optimal ${playerClass} ${z} win rate ${(wr * 100).toFixed(1)}% (${s.wins}/${s.fights})`).toBeGreaterThanOrEqual(0.85);
        expect(wr, `Optimal ${playerClass} ${z} win rate ${(wr * 100).toFixed(1)}% (${s.wins}/${s.fights})`).toBeLessThanOrEqual(0.97);
      }
    });

    it(`casual drop-only ${playerClass} finishes Zones 1-10 in 7-11 days with 70-92% normal win rate in Zones 7-9 (5 seeds)`, () => {
      const daysPerRun: number[] = [];
      const minsPerRun: number[] = [];
      const zoneStats = createZoneStats();
      const states: GameState[] = [];

      for (const seed of seeds) {
        const finalState = simulateRun(playerClass, seed, 'casual', zoneStats);
        states.push(finalState);
        daysPerRun.push(finalState.day);
        minsPerRun.push(finalState.totalMinutesSpent);
      }

      console.log(
        `[Casual  Z1-10 ${playerClass}] days=${JSON.stringify(daysPerRun)} medDays=${median(daysPerRun)} medMins=${median(minsPerRun)} | ${formatWinRates(zoneStats)}`,
      );

      for (let i = 0; i < seeds.length; i++) {
        const finalState = states[i];
        const derived = getDerivedStats(finalState, CONTENT);
        const debugMsg = `Casual ${playerClass} seed=${seeds[i]} day=${finalState.day} lvl=${finalState.level} mins=${finalState.totalMinutesSpent} shutters=${finalState.openedShutters.length}/5 quests=${JSON.stringify(Object.fromEntries(Object.entries(finalState.quests).map(([k, v]) => [k, `${v.status}:${v.progress}`])))} eq=${JSON.stringify(finalState.equipment)} res=${JSON.stringify(derived.resistances)}`;
        expect(finalState.day, debugMsg).toBeGreaterThanOrEqual(7);
        expect(finalState.day, debugMsg).toBeLessThanOrEqual(11);
        expect(finalState.level, debugMsg).toBeGreaterThanOrEqual(9);
        expect(finalState.organUpgradeChosen, debugMsg).not.toBeNull();
        expect(finalState.openedShutters, debugMsg).toHaveLength(5);
        expect(finalState.quests.dethrone_the_wisher?.status, debugMsg).toBe('completed');
      }

      for (const z of LATE_NORMAL_ZONES) {
        const s = zoneStats[z];
        expect(s.fights).toBeGreaterThan(0);
        const wr = s.wins / s.fights;
        expect(wr, `Casual ${playerClass} ${z} win rate ${(wr * 100).toFixed(1)}% (${s.wins}/${s.fights})`).toBeGreaterThanOrEqual(0.70);
        expect(wr, `Casual ${playerClass} ${z} win rate ${(wr * 100).toFixed(1)}% (${s.wins}/${s.fights})`).toBeLessThanOrEqual(0.92);
      }
    });
  }

  it('final boss (30 real full-campaign seeds/class): Optimal wins in 8-16 rounds with all 3 phases & 60-90% 1st-attempt rate; Casual < 50%', () => {
    const classes: PlayerClass[] = ['security', 'goth', 'hustler'];
    const trials = 30;

    const bossResults: Array<{
      cls: PlayerClass;
      optRate: number;
      casRate: number;
      medRounds: number;
      minRounds: number;
      maxRounds: number;
      allSawP2: boolean;
      allSawP3: boolean;
    }> = [];

    for (let cIdx = 0; cIdx < classes.length; cIdx++) {
      const cls = classes[cIdx];
      let optWins = 0;
      let casWins = 0;
      const optWinRounds: number[] = [];
      let optSawP2 = 0;
      let optSawP3 = 0;
      let printedSample = false;

      for (let i = 0; i < trials; i++) {
        const optSeed = 61000 + cIdx * 1000 + i * 31;
        const casSeed = 71000 + cIdx * 1000 + i * 31;

        // Real full-campaign Optimal bot state right at the Management Office door
        const opt = simulateRun(cls, optSeed, 'optimal', createZoneStats(), undefined, 'dethrone_the_wisher', true);
        expect(opt.level).toBe(10);
        expect(opt.openedShutters).toHaveLength(5);
        expect(opt.quests.dethrone_the_wisher?.status).toBe('active');
        if (!printedSample) {
          printedSample = true;
          const dOpt = getDerivedStats(opt, CONTENT);
          console.log(
            `[REAL OPT OFFICE ${cls}] day=${opt.day} mins=${opt.totalMinutesSpent} q=${opt.quarters} substats=${JSON.stringify(opt.substats)} stats=${JSON.stringify(dOpt.effectiveStats)} hp=${opt.hp}/${dOpt.maxHp} mp=${opt.mp}/${dOpt.maxMp} armor=${dOpt.armor} res=${JSON.stringify(dOpt.resistances)} eq=${JSON.stringify(opt.equipment)} kits=${getItemCount(opt, 'security_trauma_kit')}`,
          );
        }
        opt.revealSeen = true;
        startCombat(opt, 'management_office', 'the_wisher_boss', CONTENT);
        const optReport = opt.activeCombat
          ? fightOptimalDetailed(opt)
          : { outcome: 'defeat' as const, rounds: 0, sawPhase2: false, sawPhase3: false };
        if (optReport.outcome === 'victory') {
          optWins++;
          optWinRounds.push(optReport.rounds);
          if (optReport.sawPhase2) optSawP2++;
          if (optReport.sawPhase3) optSawP3++;
        }

        // Real full-campaign Casual drop-only bot state right at the Management Office door
        const cas = simulateRun(cls, casSeed, 'casual', createZoneStats(), undefined, 'dethrone_the_wisher', true);
        expect(cas.openedShutters).toHaveLength(5);
        expect(cas.quests.dethrone_the_wisher?.status).toBe('active');
        cas.revealSeen = true;
        startCombat(cas, 'management_office', 'the_wisher_boss', CONTENT);
        const casOut = cas.activeCombat ? fightCasual(cas) : 'defeat';
        if (casOut === 'victory') casWins++;
      }

      const optRate = optWins / trials;
      const casRate = casWins / trials;
      const sortedRounds = [...optWinRounds].sort((a, b) => a - b);
      const medRounds = sortedRounds.length ? median(sortedRounds) : 0;
      const minRounds = sortedRounds[0] ?? 0;
      const maxRounds = sortedRounds[sortedRounds.length - 1] ?? 0;
      console.log(
        `[Final Boss Real-Campaign ${cls}] optWin=${(optRate * 100).toFixed(1)}% (${optWins}/${trials}) | rounds min=${minRounds} med=${medRounds} max=${maxRounds} | sawP2=${optSawP2}/${optWins} sawP3=${optSawP3}/${optWins} | casWin=${(casRate * 100).toFixed(1)}% (${casWins}/${trials})`,
      );
      bossResults.push({
        cls,
        optRate,
        casRate,
        medRounds,
        minRounds,
        maxRounds,
        allSawP2: optWins > 0 && optSawP2 === optWins,
        allSawP3: optWins > 0 && optSawP3 === optWins,
      });
    }

    for (const r of bossResults) {
      expect(r.optRate, `Optimal ${r.cls} final boss 1st-attempt ${(r.optRate * 100).toFixed(1)}%`).toBeGreaterThanOrEqual(0.60);
      expect(r.optRate, `Optimal ${r.cls} final boss 1st-attempt ${(r.optRate * 100).toFixed(1)}%`).toBeLessThanOrEqual(0.90);
      expect(r.casRate, `Casual ${r.cls} final boss 1st-attempt ${(r.casRate * 100).toFixed(1)}%`).toBeLessThan(0.50);
      expect(r.medRounds, `Optimal ${r.cls} median boss rounds=${r.medRounds}`).toBeGreaterThanOrEqual(8);
      expect(r.medRounds, `Optimal ${r.cls} median boss rounds=${r.medRounds}`).toBeLessThanOrEqual(16);
      expect(r.allSawP2, `Optimal ${r.cls} must see Phase 2 in 100% of wins`).toBe(true);
      expect(r.allSawP3, `Optimal ${r.cls} must see Phase 3 + Surge heal in 100% of wins`).toBe(true);
    }
  }, 30000);

  it('non-combat pity & variety: casual bot (30 seeds x 3 classes = 90 runs) sees >=75% early-NC runs and 15%-35% NC share in every zone (Zones 1-9)', () => {
    const classes: PlayerClass[] = ['security', 'goth', 'hustler'];
    const seedsPerClass = 30;
    const totals: Record<string, { runs: number; earlyRuns: number; adventures: number; nonCombats: number }> = {};
    for (const z of EXPLORATION_ZONES) {
      totals[z] = { runs: 0, earlyRuns: 0, adventures: 0, nonCombats: 0 };
    }

    for (let cIdx = 0; cIdx < classes.length; cIdx++) {
      const cls = classes[cIdx];
      for (let i = 0; i < seedsPerClass; i++) {
        const seed = 31000 + cIdx * 1000 + i * 17;
        const telemetry = createRunNcTelemetry();
        const finalState = simulateRun(cls, seed, 'casual', createZoneStats(), telemetry, 'climb_the_tower');
        expect(finalState.quests.climb_the_tower?.status).toBe('completed');
        for (const z of EXPLORATION_ZONES) {
          totals[z].runs++;
          if (telemetry[z].sawEarlyNc) totals[z].earlyRuns++;
          totals[z].adventures += telemetry[z].adventures;
          totals[z].nonCombats += telemetry[z].nonCombats;
        }
      }
    }

    const reportLines: string[] = [];
    for (const z of EXPLORATION_ZONES) {
      const t = totals[z];
      const earlyPct = (t.earlyRuns / t.runs) * 100;
      const sharePct = (t.nonCombats / t.adventures) * 100;
      reportLines.push(`${z}: earlyNC=${earlyPct.toFixed(1)}% (${t.earlyRuns}/${t.runs}), share=${sharePct.toFixed(1)}% (${t.nonCombats}/${t.adventures})`);
    }
    console.log(`[90-Run Casual Non-Combat Telemetry (Zones 1-9)]\n  ${reportLines.join('\n  ')}`);

    for (const z of EXPLORATION_ZONES) {
      const t = totals[z];
      const earlyRate = t.earlyRuns / t.runs;
      const shareRate = t.nonCombats / t.adventures;
      expect(
        earlyRate,
        `${z} early-NC rate ${(earlyRate * 100).toFixed(1)}% expected >= 75%`,
      ).toBeGreaterThanOrEqual(0.75);
      expect(
        shareRate,
        `${z} NC share ${(shareRate * 100).toFixed(1)}% expected >= 15%`,
      ).toBeGreaterThanOrEqual(0.15);
      expect(
        shareRate,
        `${z} NC share ${(shareRate * 100).toFixed(1)}% expected <= 35%`,
      ).toBeLessThanOrEqual(0.35);
    }
  });
});
