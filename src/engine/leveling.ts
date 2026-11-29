import type {
  ContentRegistry,
  EquipmentSlot,
  PlayerClass,
  StatModifiers,
  StatName,
} from '../content/types';
import type { DerivedStats, GameState } from './state';
import {
  STARTING_OFF_STAT,
  STARTING_PRIME_STAT,
  CAMPAIGN_MAX_LEVEL,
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

function collectModifiers(
  state: GameState,
  content: ContentRegistry,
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

  for (const buff of state.buffs) {
    mods.push(buff.modifiers);
  }

  return mods;
}

export function getDerivedStats(
  state: GameState,
  content: ContentRegistry,
): DerivedStats {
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

  for (const mod of collectModifiers(state, content)) {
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

export interface SubstatAwardResult {
  gained: Record<StatName, number>;
  leveledUp: boolean;
  previousLevel: number;
  newLevel: number;
  unlockedSkillNames: string[];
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
  const previousLevel = state.level;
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

  const nextDerived = getDerivedStats(state, content);
  const hpDelta = Math.max(0, nextDerived.maxHp - prevDerived.maxHp);
  const mpDelta = Math.max(0, nextDerived.maxMp - prevDerived.maxMp);
  state.hp = Math.min(nextDerived.maxHp, state.hp + hpDelta);
  state.mp = Math.min(nextDerived.maxMp, state.mp + mpDelta);

  if (leveledUp) {
    const lvlMsg = `LEVEL UP! You reached Level ${newLevel}!`;
    messages.push(lvlMsg);
    appendLog(state, lvlMsg, 'level');
    for (const skillName of unlockedSkillNames) {
      const skMsg = `Learned new skill: ${skillName}!`;
      messages.push(skMsg);
      appendLog(state, skMsg, 'level');
    }
    const questMsgs = syncEligibleQuests(state, content);
    messages.push(...questMsgs);
  }

  return {
    gained,
    leveledUp,
    previousLevel,
    newLevel,
    unlockedSkillNames,
    messages,
  };
}
