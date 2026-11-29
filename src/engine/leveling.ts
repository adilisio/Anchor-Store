import type {
  ContentRegistry,
  EquipmentSlot,
  MallPerkDef,
  PlayerClass,
  StatModifiers,
  StatName,
} from '../content/types';
import type { ActionResult, DerivedStats, GameState, LevelStatSnapshot } from './state';
import {
  STARTING_OFF_STAT,
  STARTING_PRIME_STAT,
  CAMPAIGN_MAX_LEVEL,
  addOrRefreshBuff,
  appendLog,
  createEmptyResistances,
  getActiveCompanionWeight,
  mergeResistances,
  syncEligibleQuests,
} from './state';

const EQUIPMENT_SLOTS: readonly EquipmentSlot[] = [
  'hat',
  'weapon',
  'offhand',
  'shirt',
  'pants',
  'acc1',
  'acc2',
  'acc3',
];

export function getPrimeStat(playerClass: PlayerClass): StatName {
  switch (playerClass) {
    case 'security':
      return 'guts';
    case 'goth':
      return 'edge';
    case 'hustler':
      return 'hustle';
  }
}

/**
 * Exact GDD leveling threshold: reaching Level L requires (L - 1)^2 * 10 mainstat substats.
 * L1 = 0, L2 = 10, L3 = 40, L4 = 90, L5 = 160, ..., L10 = 810.
 */
export function substatsRequiredForLevel(level: number): number {
  const l = Math.max(1, Math.floor(level));
  return (l - 1) * (l - 1) * 10;
}

export function levelFromMainSubstats(
  mainSubstats: number,
  maxLevel = CAMPAIGN_MAX_LEVEL,
): number {
  const safe = Math.max(0, mainSubstats);
  const rawLevel = Math.floor(Math.sqrt(safe / 10)) + 1;
  return Math.max(1, Math.min(maxLevel, rawLevel));
}

export interface LevelXpProgress {
  prime: StatName;
  currentSubstats: number;
  curThreshold: number;
  nextThreshold: number;
  intoLevel: number;
  neededForLevel: number;
  remaining: number;
  pct: number;
  isMaxLevel: boolean;
}

export function getLevelXpProgress(state: GameState): LevelXpProgress {
  const prime = getPrimeStat(state.playerClass);
  const currentSubstats = state.substats[prime];
  const isMaxLevel = state.level >= state.maxLevel;
  const curThreshold = substatsRequiredForLevel(state.level);
  const nextThreshold = isMaxLevel
    ? curThreshold
    : substatsRequiredForLevel(state.level + 1);
  const neededForLevel = isMaxLevel ? 0 : Math.max(1, nextThreshold - curThreshold);
  const intoLevel = isMaxLevel
    ? 0
    : Math.max(0, Math.min(neededForLevel, currentSubstats - curThreshold));
  const remaining = isMaxLevel ? 0 : Math.max(0, nextThreshold - currentSubstats);
  const pct = isMaxLevel
    ? 100
    : Math.max(0, Math.min(100, Math.round((intoLevel / neededForLevel) * 100)));

  return {
    prime,
    currentSubstats,
    curThreshold,
    nextThreshold,
    intoLevel,
    neededForLevel,
    remaining,
    pct,
    isMaxLevel,
  };
}

export function statFromSubstats(
  substats: number,
  isPrime: boolean,
): number {
  const base = isPrime ? STARTING_PRIME_STAT : STARTING_OFF_STAT;
  return base + Math.floor(Math.sqrt(Math.max(0, substats)));
}

/**
 * Exact GDD Section 4 Max HP formula:
 * Base Max HP = floor(Guts * 1.5) + 10; Security gains +50% base multiplier.
 */
export function calcBaseMaxHp(guts: number, playerClass: PlayerClass): number {
  const raw = Math.floor(guts * 1.5) + 10;
  return playerClass === 'security' ? Math.floor(raw * 1.5) : raw;
}

/**
 * Exact GDD Section 4 Max MP formula:
 * Base Max MP = floor(Edge * 1.5) + 5; Goth gains +50% base multiplier.
 */
export function calcBaseMaxMp(edge: number, playerClass: PlayerClass): number {
  const raw = Math.floor(edge * 1.5) + 5;
  return playerClass === 'goth' ? Math.floor(raw * 1.5) : raw;
}

export function getUnlockedMallPerks(
  playerClass: PlayerClass,
  level: number,
  content: ContentRegistry,
): MallPerkDef[] {
  if (!content.mallPerks) return [];
  return Object.values(content.mallPerks)
    .filter((p) => p.playerClass === playerClass && p.unlockLevel <= level)
    .sort((a, b) => a.unlockLevel - b.unlockLevel);
}

export function getMallPerksForLevelRange(
  playerClass: PlayerClass,
  fromLevel: number,
  toLevel: number,
  content: ContentRegistry,
): MallPerkDef[] {
  if (!content.mallPerks) return [];
  return Object.values(content.mallPerks)
    .filter(
      (p) =>
        p.playerClass === playerClass &&
        p.unlockLevel > fromLevel &&
        p.unlockLevel <= toLevel,
    )
    .sort((a, b) => a.unlockLevel - b.unlockLevel);
}

function collectModifiers(
  state: GameState,
  content: ContentRegistry,
  includeBuffs = true,
): StatModifiers[] {
  const mods: StatModifiers[] = [];

  for (const slot of EQUIPMENT_SLOTS) {
    const itemId = state.equipment[slot];
    if (!itemId) continue;
    const item = content.items[itemId];
    if (item?.equipment?.modifiers) {
      mods.push(item.equipment.modifiers);
    }
  }

  for (const skillId of state.learnedSkillIds) {
    const skill = content.skills[skillId];
    if (skill?.type === 'passive' && skill.passiveModifiers) {
      mods.push(skill.passiveModifiers);
    }
  }

  for (const perk of getUnlockedMallPerks(state.playerClass, state.level, content)) {
    mods.push(perk.modifiers);
  }

  if (includeBuffs) {
    for (const buff of state.buffs) {
      mods.push(buff.modifiers);
    }
  }

  return mods;
}

export function getDerivedStats(
  state: GameState,
  content: ContentRegistry,
  options?: { includeBuffs?: boolean },
): DerivedStats {
  const includeBuffs = options?.includeBuffs ?? true;
  const prime = getPrimeStat(state.playerClass);
  const baseStats: Record<StatName, number> = {
    guts: statFromSubstats(state.substats.guts, prime === 'guts'),
    edge: statFromSubstats(state.substats.edge, prime === 'edge'),
    hustle: statFromSubstats(state.substats.hustle, prime === 'hustle'),
  };

  let flatGuts = 0;
  let flatEdge = 0;
  let flatHustle = 0;
  let pctGuts = 0;
  let pctEdge = 0;
  let pctHustle = 0;
  let flatMaxHp = 0;
  let flatMaxMp = 0;
  let pctMaxHp = 0;
  let pctMaxMp = 0;
  let initiativeBonus = 0;
  let critChanceBonus = 0;
  let dodgeChance = 0;
  let flatDamage = 0;
  let spellDamage = 0;
  let spellDamagePct = 0;
  let armor = 0;
  let quartersPct = 0;
  let itemDropPct = 0;
  let nonCombatPct = 0;
  let combatPct = 0;
  const resistances = createEmptyResistances();

  for (const mod of collectModifiers(state, content, includeBuffs)) {
    flatGuts += mod.guts ?? 0;
    flatEdge += mod.edge ?? 0;
    flatHustle += mod.hustle ?? 0;
    pctGuts += mod.gutsPct ?? 0;
    pctEdge += mod.edgePct ?? 0;
    pctHustle += mod.hustlePct ?? 0;
    flatMaxHp += mod.maxHp ?? 0;
    flatMaxMp += mod.maxMp ?? 0;
    pctMaxHp += mod.maxHpPct ?? 0;
    pctMaxMp += mod.maxMpPct ?? 0;
    initiativeBonus += mod.initiative ?? 0;
    critChanceBonus += mod.critChance ?? 0;
    dodgeChance += mod.dodgeChance ?? 0;
    flatDamage += mod.flatDamage ?? 0;
    spellDamage += mod.spellDamage ?? 0;
    spellDamagePct += mod.spellDamagePct ?? 0;
    armor += mod.armor ?? 0;
    quartersPct += mod.quartersPct ?? 0;
    itemDropPct += mod.itemDropPct ?? 0;
    nonCombatPct += mod.nonCombatPct ?? 0;
    combatPct += mod.combatPct ?? 0;
    mergeResistances(resistances, mod.resistances);
  }

  const effectiveStats: Record<StatName, number> = {
    guts: Math.max(1, Math.floor((baseStats.guts + flatGuts) * (1 + pctGuts / 100))),
    edge: Math.max(1, Math.floor((baseStats.edge + flatEdge) * (1 + pctEdge / 100))),
    hustle: Math.max(1, Math.floor((baseStats.hustle + flatHustle) * (1 + pctHustle / 100))),
  };

  // Active companion passive bonuses (GDD Section 6)
  const compWeight = getActiveCompanionWeight(state);
  if (state.activeCompanionId && compWeight > 0) {
    const compDef = content.companions[state.activeCompanionId];
    if (compDef?.role === 'item_drops') {
      itemDropPct += Math.floor(compWeight * 2.5);
    } else if (compDef?.role === 'quarters') {
      quartersPct += Math.floor(compWeight * 3.5);
    }
  }

  const baseMaxHp = calcBaseMaxHp(effectiveStats.guts, state.playerClass);
  const baseMaxMp = calcBaseMaxMp(effectiveStats.edge, state.playerClass);

  const maxHp = Math.max(
    1,
    Math.floor(baseMaxHp * (1 + pctMaxHp / 100)) + flatMaxHp,
  );
  const maxMp = Math.max(
    0,
    Math.floor(baseMaxMp * (1 + pctMaxMp / 100)) + flatMaxMp,
  );

  const weaponItem = state.equipment.weapon
    ? content.items[state.equipment.weapon]
    : undefined;
  const weaponKind = weaponItem?.equipment?.weaponKind ?? 'melee';
  const weaponPower = weaponItem?.equipment?.weaponPower ?? 5;
  const weaponElement = weaponItem?.equipment?.weaponElement ?? 'neutral';

  const critChance = Math.max(
    0,
    Math.min(95, 5 + Math.floor(effectiveStats.hustle * 0.5) + critChanceBonus),
  );

  return {
    baseStats,
    effectiveStats,
    maxHp,
    maxMp,
    weaponKind,
    weaponPower,
    weaponElement,
    initiativeBonus,
    critChance,
    dodgeChance,
    flatDamage,
    spellDamage,
    spellDamagePct,
    armor,
    quartersPct,
    itemDropPct,
    nonCombatPct,
    combatPct,
    resistances,
  };
}

export function syncVitalsToMax(
  state: GameState,
  content: ContentRegistry,
): void {
  const derived = getDerivedStats(state, content);
  if (state.hp > derived.maxHp) state.hp = derived.maxHp;
  if (state.mp > derived.maxMp) state.mp = derived.maxMp;
}

export function unlockEligibleSkills(
  state: GameState,
  content: ContentRegistry,
): string[] {
  const unlockedNames: string[] = [];
  for (const skill of Object.values(content.skills)) {
    if (
      skill.playerClass === state.playerClass &&
      skill.unlockLevel <= state.level &&
      !state.learnedSkillIds.includes(skill.id)
    ) {
      state.learnedSkillIds.push(skill.id);
      unlockedNames.push(skill.name);
    }
  }
  return unlockedNames;
}

export function captureLevelStatSnapshot(
  state: GameState,
  content: ContentRegistry,
): LevelStatSnapshot {
  const derived = getDerivedStats(state, content, { includeBuffs: false });
  return {
    maxHp: derived.maxHp,
    maxMp: derived.maxMp,
    guts: derived.effectiveStats.guts,
    edge: derived.effectiveStats.edge,
    hustle: derived.effectiveStats.hustle,
  };
}

/**
 * Fallback baseline for legacy/migrated saves that did not yet record levelStartStats:
 * computes stats as of the start of the character's current level threshold.
 */
export function estimateLevelStartStats(
  state: GameState,
  content: ContentRegistry,
): LevelStatSnapshot {
  const prime = getPrimeStat(state.playerClass);
  const primeFloor = substatsRequiredForLevel(state.level);
  const offFloor = Math.floor(primeFloor / 2);
  const synthetic: GameState = {
    ...state,
    substats: {
      guts: Math.min(state.substats.guts, prime === 'guts' ? primeFloor : offFloor),
      edge: Math.min(state.substats.edge, prime === 'edge' ? primeFloor : offFloor),
      hustle: Math.min(state.substats.hustle, prime === 'hustle' ? primeFloor : offFloor),
    },
  };
  return captureLevelStatSnapshot(synthetic, content);
}

export interface LevelUpSummary {
  fromLevel: number;
  toLevel: number;
  beforeStats: LevelStatSnapshot;
  afterStats: LevelStatSnapshot;
  unlockedSkillIds: string[];
  grantedPerks: MallPerkDef[];
  restoredFullHpMp: boolean;
  hpRestored: number;
  mpRestored: number;
}

export interface SubstatAwardResult {
  gained: Record<StatName, number>;
  leveledUp: boolean;
  previousLevel: number;
  newLevel: number;
  unlockedSkillNames: string[];
  grantedPerks: MallPerkDef[];
  levelUpSummary?: LevelUpSummary;
  messages: string[];
}

export function distributeTotalSubstats(
  total: number,
  playerClass: PlayerClass,
): Record<StatName, number> {
  const result: Record<StatName, number> = { guts: 0, edge: 0, hustle: 0 };
  if (total <= 0) return result;
  const prime = getPrimeStat(playerClass);
  const offStats = (['guts', 'edge', 'hustle'] as const).filter((s) => s !== prime);
  const primeShare = Math.ceil(total * 0.5);
  const remaining = total - primeShare;
  const firstOff = Math.ceil(remaining / 2);
  const secondOff = remaining - firstOff;
  result[prime] = primeShare;
  result[offStats[0]] = firstOff;
  result[offStats[1]] = secondOff;
  return result;
}

export function awardSubstats(
  state: GameState,
  gains: Partial<Record<StatName, number>>,
  content: ContentRegistry,
): SubstatAwardResult {
  const prevDerived = getDerivedStats(state, content);
  const beforeLevelStats = state.levelStartStats
    ? { ...state.levelStartStats }
    : estimateLevelStartStats(state, content);
  const previousLevel = state.level;
  const prevLearnedIds = new Set(state.learnedSkillIds);
  const gained: Record<StatName, number> = {
    guts: Math.max(0, Math.floor(gains.guts ?? 0)),
    edge: Math.max(0, Math.floor(gains.edge ?? 0)),
    hustle: Math.max(0, Math.floor(gains.hustle ?? 0)),
  };

  state.substats.guts += gained.guts;
  state.substats.edge += gained.edge;
  state.substats.hustle += gained.hustle;

  const prime = getPrimeStat(state.playerClass);
  const newLevel = levelFromMainSubstats(state.substats[prime], state.maxLevel);
  const leveledUp = newLevel > previousLevel;
  state.level = newLevel;

  const messages: string[] = [];
  const unlockedSkillNames = unlockEligibleSkills(state, content);
  const unlockedSkillIds = state.learnedSkillIds.filter((id) => !prevLearnedIds.has(id));
  const grantedPerks = leveledUp
    ? getMallPerksForLevelRange(state.playerClass, previousLevel, newLevel, content)
    : [];

  const nextDerived = getDerivedStats(state, content);
  let levelUpSummary: LevelUpSummary | undefined;

  if (leveledUp) {
    const hpBefore = state.hp;
    const mpBefore = state.mp;
    state.hp = nextDerived.maxHp;
    state.mp = nextDerived.maxMp;
    state.beatenUp = false;
    const hpRestored = Math.max(0, state.hp - hpBefore);
    const mpRestored = Math.max(0, state.mp - mpBefore);

    const afterLevelStats = captureLevelStatSnapshot(state, content);
    state.levelStartStats = { ...afterLevelStats };

    levelUpSummary = {
      fromLevel: previousLevel,
      toLevel: newLevel,
      beforeStats: beforeLevelStats,
      afterStats: afterLevelStats,
      unlockedSkillIds,
      grantedPerks,
      restoredFullHpMp: true,
      hpRestored,
      mpRestored,
    };

    const lvlMsg = `LEVEL UP! You reached Level ${newLevel}!`;
    messages.push(lvlMsg);
    appendLog(state, lvlMsg, 'level');

    const healMsg = `Full HP & MP restored (${state.hp}/${nextDerived.maxHp} HP, ${state.mp}/${nextDerived.maxMp} MP)!`;
    messages.push(healMsg);
    appendLog(state, healMsg, 'level');

    for (const skillName of unlockedSkillNames) {
      const skMsg = `Learned new skill: ${skillName}!`;
      messages.push(skMsg);
      appendLog(state, skMsg, 'level');
    }
    for (const perk of grantedPerks) {
      const perkMsg = `Mall Perk unlocked: ${perk.name}!`;
      messages.push(perkMsg);
      appendLog(state, perkMsg, 'level');
    }
    const questMsgs = syncEligibleQuests(state, content);
    messages.push(...questMsgs);
  } else {
    const hpDelta = Math.max(0, nextDerived.maxHp - prevDerived.maxHp);
    const mpDelta = Math.max(0, nextDerived.maxMp - prevDerived.maxMp);
    state.hp = Math.min(nextDerived.maxHp, state.hp + hpDelta);
    state.mp = Math.min(nextDerived.maxMp, state.mp + mpDelta);
  }

  return {
    gained,
    leveledUp,
    previousLevel,
    newLevel,
    unlockedSkillNames,
    grantedPerks,
    levelUpSummary,
    messages,
  };
}

/**
 * Casts an out-of-combat buff skill (e.g. Security's Mall Walker Pace or Goth's Blast Bad Muzak).
 */
export function castBuffSkill(
  state: GameState,
  skillId: string,
  content: ContentRegistry,
): ActionResult<{ buffId: string; remainingMinutes: number }> {
  if (state.activeCombat) {
    return {
      ok: false,
      error: 'You cannot cast non-combat buff skills mid-fight.',
      messages: [],
    };
  }
  const skill = content.skills[skillId];
  if (!skill || skill.type !== 'buff' || !skill.buff) {
    return {
      ok: false,
      error: 'That skill is not a castable buff.',
      messages: [],
    };
  }
  if (!state.learnedSkillIds.includes(skill.id)) {
    return {
      ok: false,
      error: `You have not learned ${skill.name}.`,
      messages: [],
    };
  }
  const derived = getDerivedStats(state, content);
  const effectiveCost =
    skill.mpCost +
    (skill.mpCostPctMaxMp && skill.mpCostPctMaxMp > 0
      ? Math.round((derived.maxMp * skill.mpCostPctMaxMp) / 100)
      : 0);
  if (state.mp < effectiveCost) {
    return {
      ok: false,
      error: `Not enough MP for ${skill.name} (need ${effectiveCost}, have ${state.mp}).`,
      messages: [],
    };
  }

  state.mp -= effectiveCost;
  addOrRefreshBuff(state, skill.buff);
  const active = state.buffs.find((b) => b.id === skill.buff!.id);
  const remainingMinutes = active?.remainingMinutes ?? skill.buff.durationMinutes;
  const msg = `Cast ${skill.name} (-${effectiveCost} MP): gained ${skill.buff.name} (${remainingMinutes}m).`;
  appendLog(state, msg, 'info');

  return {
    ok: true,
    messages: [msg],
    data: { buffId: skill.buff.id, remainingMinutes },
  };
}
