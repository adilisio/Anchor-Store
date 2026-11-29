import type {
  BuffDef,
  ContentRegistry,
  ElementalRecord,
  EquipmentSlot,
  MallElement,
  OrganTrack,
  PlayerClass,
  StatModifiers,
  StatName,
} from '../content/types';
import { hashSeed } from './rng';
import {
  awardSubstats,
  captureLevelStatSnapshot,
  distributeTotalSubstats,
  estimateLevelStartStats,
  getDerivedStats,
  getPrimeStat,
  levelFromMainSubstats,
  syncVitalsToMax,
  unlockEligibleSkills,
} from './leveling';

export const GAME_TITLE = "Anchor Store '97";
export const SAVE_VERSION = 4;
export const DAILY_MINUTES = 40;
export const BASE_ORGAN_CAP = 10;
export const CAMPAIGN_MAX_LEVEL = 10;
export const BASE_NON_COMBAT_RATE = 15;
export const MAX_COMPANION_WEIGHT = 20;
export const COMPANION_XP_PER_LB = 2;

export const STARTING_PRIME_STAT = 6;
export const STARTING_OFF_STAT = 4;

export interface OrganState {
  stomach: number;
  liver: number;
  jitters: number;
}

export interface OrganUpgrades {
  stomach: number;
  liver: number;
  jitters: number;
}

export interface ActiveBuff {
  id: string;
  name: string;
  description: string;
  remainingMinutes: number;
  modifiers: StatModifiers;
}

export interface CompanionState {
  id: string;
  xp: number;
  weight: number;
}

export interface QuestProgressState {
  questId: string;
  status: 'active' | 'completed';
  progress: number;
  bossDefeated: boolean;
}

export interface BleedState {
  turnsRemaining: number;
  damagePerTurn: number;
}

export interface CombatEnemyState {
  monsterId: string;
  name: string;
  hp: number;
  maxHp: number;
  baseAttack: number;
  baseDefense: number;
  initiative: number;
  element: import('../content/types').Element;
  isBoss: boolean;
  stunTurns: number;
  cited: boolean;
  blindTurns: number;
  marked: boolean;
  bleed: BleedState | null;
  defShredPct: number;
  lootStolen: boolean;
  stolenDropItemIds: string[];
  /** True for the 3-phase Management Office final boss. */
  isFinalBoss?: boolean;
  /** When true, the Run Away combat action is disabled. */
  cannotRun?: boolean;
  /** Current final-boss phase (1, 2, or 3). */
  bossPhase?: 1 | 2 | 3;
  /** Index into the 5-element rotation cycle for Phase 1 / Phase 3 shifts. */
  bossElementIndex?: number;
  /** True when Phase 2 has telegraphed an MK II Combo for the next round. */
  bossTelegraphing?: boolean;
  /** True once Phase 3 has consumed its one-time Surge heal. */
  bossHealedOnce?: boolean;
  /** Number of Phase 3 Surge-Overdrive attacks taken (escalates pressure in long Phase 3 fights). */
  bossPhase3Rounds?: number;
}

export interface ActiveCombat {
  zoneId: string;
  round: number;
  playerWonInitiative: boolean;
  enemy: CombatEnemyState;
  log: string[];
  /** True when this fight is the player's first encounter with this monster. */
  isNewMonster?: boolean;
}

export interface ActiveNonCombat {
  zoneId: string;
  nonCombatId: string;
}

export interface LogEntry {
  day: number;
  message: string;
  kind: 'info' | 'combat' | 'loot' | 'quest' | 'organ' | 'level' | 'rollover';
}

export interface CaseFileEntry {
  id: string;
  questId: string;
  title: string;
  clue: string;
  clueItemId?: string;
  discoveredDay: number;
  offerLines?: string[];
  turnInLines?: string[];
}

export interface LevelStatSnapshot {
  maxHp: number;
  maxMp: number;
  guts: number;
  edge: number;
  hustle: number;
}

export type EquipmentLoadout = Record<EquipmentSlot, string | null>;

export interface GameState {
  version: number;
  name: string;
  playerClass: PlayerClass;
  day: number;
  minutes: number;
  totalMinutesSpent: number;
  quarters: number;
  level: number;
  maxLevel: number;
  substats: Record<StatName, number>;
  hp: number;
  mp: number;
  organs: OrganState;
  organUpgrades: OrganUpgrades;
  /** Records which one-time Level 5 organ upgrade was chosen (null if not yet taken). */
  organUpgradeChosen: OrganTrack | null;
  /** True once Liver exceeds maxLiver (86'd / Passed Out in the Ball Pit). */
  passedOut: boolean;
  beatenUp: boolean;
  equipment: EquipmentLoadout;
  inventory: Record<string, number>;
  learnedSkillIds: string[];
  buffs: ActiveBuff[];
  unlockedZoneIds: string[];
  completedNonCombatIds: string[];
  companions: Record<string, CompanionState>;
  activeCompanionId: string | null;
  quests: Record<string, QuestProgressState>;
  activeCombat: ActiveCombat | null;
  activeNonCombat: ActiveNonCombat | null;
  dailyFreeSkipsUsed: number;
  rngState: number;
  log: LogEntry[];
  /** Monster IDs encountered at least once (for NEW-monster cards & bestiary). */
  seenMonsterIds: string[];
  /** Count of victories per monster ID (for Mall Directory of Horrors). */
  defeatedCounts: Record<string, number>;
  /** Consecutive combats since the last non-combat per zone (KoL-style pity). */
  pityCounters: Record<string, number>;
  /** Most recent non-combat ID seen per zone (prevents back-to-back repeats). */
  lastNonCombatByZone: Record<string, string>;
  /** Case File journal entries & clues collected across quests. */
  caseFileEntries: CaseFileEntry[];
  /** Saved audio mute preference for WebAudio effects. */
  muted: boolean;
  /** Unbuffed stat snapshot captured at character creation / last level-up for whole-level growth display. */
  levelStartStats: LevelStatSnapshot | null;
  /** Quest IDs whose Marlene offer scene has already been shown (prevents missing or late offers). */
  seenQuestOfferIds: string[];
  /** Escalator Tower elemental security shutters opened (5 total: grease, ac, static, perfume, cringe). */
  openedShutters: MallElement[];
  /** True once the staged Management Office villain reveal scene has played. */
  revealSeen: boolean;
  /** Number of losses to the Management Office final boss (grants Marlene's supplies & Rattled retry debuff). */
  finalBossLosses: number;
}

export interface DerivedStats {
  baseStats: Record<StatName, number>;
  effectiveStats: Record<StatName, number>;
  maxHp: number;
  maxMp: number;
  weaponKind: 'melee' | 'ranged' | 'occult';
  weaponPower: number;
  weaponElement: import('../content/types').Element;
  initiativeBonus: number;
  critChance: number;
  dodgeChance: number;
  flatDamage: number;
  spellDamage: number;
  spellDamagePct: number;
  armor: number;
  quartersPct: number;
  itemDropPct: number;
  nonCombatPct: number;
  combatPct: number;
  resistances: Record<MallElement, number>;
}

export interface ActionResult<T = void> {
  ok: boolean;
  error?: string;
  messages: string[];
  data?: T;
}

export interface CreateCharacterOptions {
  name: string;
  playerClass: PlayerClass;
  seed?: number | string;
  maxLevel?: number;
  startingQuarters?: number;
  /** Automatically accept eligible Info Desk quests on creation (default true). */
  autoAcceptQuests?: boolean;
}

export function createEmptyEquipment(): EquipmentLoadout {
  return {
    hat: null,
    weapon: null,
    offhand: null,
    shirt: null,
    pants: null,
    acc1: null,
    acc2: null,
    acc3: null,
  };
}

export function createEmptyResistances(): Record<MallElement, number> {
  return {
    grease: 0,
    ac: 0,
    static: 0,
    perfume: 0,
    cringe: 0,
  };
}

export function mergeResistances(
  target: Record<MallElement, number>,
  source?: ElementalRecord,
): void {
  if (!source) return;
  for (const el of Object.keys(source) as MallElement[]) {
    const val = source[el];
    if (typeof val === 'number') {
      target[el] += val;
    }
  }
}

export function appendLog(
  state: GameState,
  message: string,
  kind: LogEntry['kind'] = 'info',
): void {
  state.log.push({ day: state.day, message, kind });
  if (state.log.length > 100) {
    state.log.splice(0, state.log.length - 100);
  }
}

export function createNewCharacter(
  options: CreateCharacterOptions,
  content: ContentRegistry,
): GameState {
  const numericSeed =
    typeof options.seed === 'number'
      ? options.seed >>> 0
      : typeof options.seed === 'string'
        ? hashSeed(options.seed)
        : hashSeed(`${options.name}:${options.playerClass}:1997`);

  const unlockedZoneIds = Object.values(content.zones)
    .filter((z) => z.unlockedByDefault)
    .map((z) => z.id);

  const state: GameState = {
    version: SAVE_VERSION,
    name: options.name.trim() || 'Mallrat',
    playerClass: options.playerClass,
    day: 1,
    minutes: DAILY_MINUTES,
    totalMinutesSpent: 0,
    quarters: options.startingQuarters ?? 20,
    level: 1,
    maxLevel: options.maxLevel ?? CAMPAIGN_MAX_LEVEL,
    substats: { guts: 0, edge: 0, hustle: 0 },
    hp: 1,
    mp: 1,
    organs: { stomach: 0, liver: 0, jitters: 0 },
    organUpgrades: { stomach: 0, liver: 0, jitters: 0 },
    organUpgradeChosen: null,
    passedOut: false,
    beatenUp: false,
    equipment: createEmptyEquipment(),
    inventory: {},
    learnedSkillIds: [],
    buffs: [],
    unlockedZoneIds,
    completedNonCombatIds: [],
    companions: {},
    activeCompanionId: null,
    quests: {},
    activeCombat: null,
    activeNonCombat: null,
    dailyFreeSkipsUsed: 0,
    rngState: numericSeed,
    log: [],
    seenMonsterIds: [],
    defeatedCounts: {},
    pityCounters: {},
    lastNonCombatByZone: {},
    caseFileEntries: [],
    muted: false,
    levelStartStats: null,
    seenQuestOfferIds: [],
    openedShutters: [],
    revealSeen: false,
    finalBossLosses: 0,
  };

  // Apply class starter kit (weapon equipped + starter consumables)
  const kit = content.starterKits?.[options.playerClass];
  if (kit) {
    if (kit.weaponId && content.items[kit.weaponId]?.equipment?.slot === 'weapon') {
      state.equipment.weapon = kit.weaponId;
    }
    if (kit.items) {
      for (const entry of kit.items) {
        if (content.items[entry.itemId] && entry.quantity > 0) {
          addItem(state, entry.itemId, entry.quantity);
        }
      }
    }
  }

  unlockEligibleSkills(state, content);
  const derived = getDerivedStats(state, content);
  state.hp = derived.maxHp;
  state.mp = derived.maxMp;
  state.levelStartStats = captureLevelStatSnapshot(state, content);
  appendLog(
    state,
    `Welcome to Anchor Store. It is Friday, October 17, 1997, forever.`,
    'info',
  );

  if (options.autoAcceptQuests !== false) {
    syncEligibleQuests(state, content);
  }
  return state;
}

// --- Inventory Helpers ---

export function getItemCount(state: GameState, itemId: string): number {
  return state.inventory[itemId] ?? 0;
}

export function addItem(
  state: GameState,
  itemId: string,
  quantity = 1,
): void {
  if (quantity <= 0) return;
  state.inventory[itemId] = (state.inventory[itemId] ?? 0) + quantity;
}

export function removeItem(
  state: GameState,
  itemId: string,
  quantity = 1,
): boolean {
  if (quantity <= 0) return true;
  const current = getItemCount(state, itemId);
  if (current < quantity) return false;
  const remaining = current - quantity;
  if (remaining === 0) {
    delete state.inventory[itemId];
  } else {
    state.inventory[itemId] = remaining;
  }
  return true;
}

// --- Buff Helpers ---

export function addOrRefreshBuff(state: GameState, buff: BuffDef): void {
  const existing = state.buffs.find((b) => b.id === buff.id);
  if (existing) {
    existing.remainingMinutes += buff.durationMinutes;
  } else {
    state.buffs.push({
      id: buff.id,
      name: buff.name,
      description: buff.description,
      remainingMinutes: buff.durationMinutes,
      modifiers: { ...buff.modifiers },
    });
  }
}

export function tickBuffs(state: GameState, minutes = 1): string[] {
  const expired: string[] = [];
  if (minutes <= 0) return expired;

  const remaining: ActiveBuff[] = [];
  for (const buff of state.buffs) {
    buff.remainingMinutes -= minutes;
    if (buff.remainingMinutes > 0) {
      remaining.push(buff);
    } else {
      expired.push(buff.name);
    }
  }
  state.buffs = remaining;
  return expired;
}

// --- Equipment Helpers ---

const ACCESSORY_SLOTS: readonly EquipmentSlot[] = ['acc1', 'acc2', 'acc3'];

export function equipItem(
  state: GameState,
  itemId: string,
  content: ContentRegistry,
  targetSlot?: EquipmentSlot,
): ActionResult<{ slot: EquipmentSlot }> {
  if (state.activeCombat) {
    return {
      ok: false,
      error: 'You cannot swap gear in the middle of a fight.',
      messages: [],
    };
  }
  const item = content.items[itemId];
  if (!item || item.category !== 'equipment' || !item.equipment) {
    return {
      ok: false,
      error: 'That item cannot be equipped.',
      messages: [],
    };
  }
  if (getItemCount(state, itemId) < 1) {
    return {
      ok: false,
      error: `You do not have a ${item.name} in your inventory.`,
      messages: [],
    };
  }

  let slot: EquipmentSlot;
  if (item.equipment.slot === 'accessory') {
    if (targetSlot && ACCESSORY_SLOTS.includes(targetSlot)) {
      slot = targetSlot;
    } else {
      slot =
        ACCESSORY_SLOTS.find((s) => state.equipment[s] === null) ?? 'acc1';
    }
  } else {
    slot = item.equipment.slot;
    if (targetSlot && targetSlot !== slot) {
      return {
        ok: false,
        error: `${item.name} must be equipped in the ${slot} slot.`,
        messages: [],
      };
    }
  }

  removeItem(state, itemId, 1);
  const previousId = state.equipment[slot];
  if (previousId) {
    addItem(state, previousId, 1);
  }
  state.equipment[slot] = itemId;
  syncVitalsToMax(state, content);

  const msg = `Equipped ${item.name}.`;
  appendLog(state, msg, 'info');
  return { ok: true, messages: [msg], data: { slot } };
}

export function unequipItem(
  state: GameState,
  slot: EquipmentSlot,
  content: ContentRegistry,
): ActionResult<{ itemId: string }> {
  if (state.activeCombat) {
    return {
      ok: false,
      error: 'You cannot swap gear in the middle of a fight.',
      messages: [],
    };
  }
  const currentId = state.equipment[slot];
  if (!currentId) {
    return {
      ok: false,
      error: `Nothing is equipped in ${slot}.`,
      messages: [],
    };
  }
  state.equipment[slot] = null;
  addItem(state, currentId, 1);
  syncVitalsToMax(state, content);

  const name = content.items[currentId]?.name ?? currentId;
  const msg = `Unequipped ${name}.`;
  appendLog(state, msg, 'info');
  return { ok: true, messages: [msg], data: { itemId: currentId } };
}

// --- Companion Helpers ---

export function companionWeightFromXp(xp: number): number {
  const raw = 1 + Math.floor(Math.max(0, xp) / COMPANION_XP_PER_LB);
  return Math.max(1, Math.min(MAX_COMPANION_WEIGHT, raw));
}

export function unlockCompanion(
  state: GameState,
  companionId: string,
  content: ContentRegistry,
): ActionResult<{ companionId: string; alreadyOwned: boolean }> {
  const def = content.companions[companionId];
  if (!def) {
    return { ok: false, error: `Unknown companion: ${companionId}`, messages: [] };
  }
  if (state.companions[companionId]) {
    return {
      ok: true,
      messages: [`${def.name} is already following you.`],
      data: { companionId, alreadyOwned: true },
    };
  }
  state.companions[companionId] = {
    id: companionId,
    xp: 0,
    weight: 1,
  };
  if (!state.activeCompanionId) {
    state.activeCompanionId = companionId;
  }
  const msg = `Unlocked companion: ${def.name} (1 lb)!`;
  appendLog(state, msg, 'quest');
  return {
    ok: true,
    messages: [msg],
    data: { companionId, alreadyOwned: false },
  };
}

export function setActiveCompanion(
  state: GameState,
  companionId: string | null,
  content: ContentRegistry,
): ActionResult {
  if (companionId === null) {
    state.activeCompanionId = null;
    return { ok: true, messages: ['Sent companion back to the Pet Store Terrarium.'] };
  }
  if (!state.companions[companionId]) {
    return { ok: false, error: 'You have not unlocked that companion.', messages: [] };
  }
  state.activeCompanionId = companionId;
  const name = content.companions[companionId]?.name ?? companionId;
  return { ok: true, messages: [`${name} is now tagging along.`] };
}

export function awardCompanionXp(
  state: GameState,
  xpGain: number,
  content: ContentRegistry,
): { gainedWeight: boolean; newWeight: number; message?: string } {
  if (!state.activeCompanionId || xpGain <= 0) {
    return { gainedWeight: false, newWeight: 0 };
  }
  const comp = state.companions[state.activeCompanionId];
  if (!comp) return { gainedWeight: false, newWeight: 0 };

  const prevWeight = comp.weight;
  comp.xp += xpGain;
  comp.weight = companionWeightFromXp(comp.xp);
  if (comp.weight > prevWeight) {
    const name = content.companions[comp.id]?.name ?? comp.id;
    const message = `${name} grew to ${comp.weight} lbs!`;
    appendLog(state, message, 'level');
    return { gainedWeight: true, newWeight: comp.weight, message };
  }
  return { gainedWeight: false, newWeight: comp.weight };
}

export function getActiveCompanionWeight(state: GameState): number {
  if (!state.activeCompanionId) return 0;
  return state.companions[state.activeCompanionId]?.weight ?? 0;
}

// --- Quest Helpers ---

export function acceptQuest(
  state: GameState,
  questId: string,
  content: ContentRegistry,
): ActionResult {
  const def = content.quests[questId];
  if (!def) {
    return { ok: false, error: `Unknown quest: ${questId}`, messages: [] };
  }
  if (state.quests[questId]) {
    return { ok: false, error: `Quest "${def.name}" is already accepted or completed.`, messages: [] };
  }
  if (state.level < def.unlockLevel) {
    return {
      ok: false,
      error: `You must be Level ${def.unlockLevel} to accept "${def.name}".`,
      messages: [],
    };
  }
  if (
    def.prerequisiteQuestId &&
    state.quests[def.prerequisiteQuestId]?.status !== 'completed'
  ) {
    return {
      ok: false,
      error: `You must complete the previous Information Desk quest first.`,
      messages: [],
    };
  }
  state.quests[questId] = {
    questId,
    status: 'active',
    progress: 0,
    bossDefeated: false,
  };
  if (!state.unlockedZoneIds.includes(def.zoneId)) {
    state.unlockedZoneIds.push(def.zoneId);
  }
  const msg = `Accepted Info Desk Quest: ${def.name}.`;
  appendLog(state, msg, 'quest');
  return { ok: true, messages: [msg] };
}

export function syncEligibleQuests(
  state: GameState,
  content: ContentRegistry,
): string[] {
  const messages: string[] = [];
  for (const def of Object.values(content.quests)) {
    if (state.quests[def.id]) continue;
    if (state.level < def.unlockLevel) continue;
    if (
      def.prerequisiteQuestId &&
      state.quests[def.prerequisiteQuestId]?.status !== 'completed'
    ) {
      continue;
    }
    if (!state.unlockedZoneIds.includes(def.zoneId)) continue;
    const res = acceptQuest(state, def.id, content);
    if (res.ok) {
      messages.push(...res.messages);
    }
  }
  return messages;
}

export function completeQuest(
  state: GameState,
  questId: string,
  content: ContentRegistry,
): string[] {
  const def = content.quests[questId];
  const qState = state.quests[questId];
  if (!def || !qState || qState.status === 'completed') return [];

  qState.status = 'completed';
  const messages: string[] = [`Quest Complete: ${def.name}! ${def.completionText}`];

  if (def.rewardQuarters && def.rewardQuarters > 0) {
    state.quarters += def.rewardQuarters;
    messages.push(`Received ${def.rewardQuarters} Quarters.`);
  }
  if (def.rewardItems) {
    for (const reward of def.rewardItems) {
      addItem(state, reward.itemId, reward.quantity);
      const itemName = content.items[reward.itemId]?.name ?? reward.itemId;
      messages.push(`Received ${reward.quantity}x ${itemName}.`);
    }
  }
  if (def.rewardSubstats && def.rewardSubstats > 0) {
    const dist = distributeTotalSubstats(def.rewardSubstats, state.playerClass);
    const subRes = awardSubstats(state, dist, content);
    messages.push(...subRes.messages);
  }
  if (def.unlocksZoneIds) {
    for (const zoneId of def.unlocksZoneIds) {
      if (!state.unlockedZoneIds.includes(zoneId)) {
        state.unlockedZoneIds.push(zoneId);
        const zoneName = content.zones[zoneId]?.name ?? zoneId;
        messages.push(`Unlocked new zone: ${zoneName}!`);
      }
    }
  }
  if (def.unlocksCompanionId) {
    const res = unlockCompanion(state, def.unlocksCompanionId, content);
    messages.push(...res.messages);
  }
  if (def.clue) {
    if (content.items[def.clue.itemId]) {
      addItem(state, def.clue.itemId, 1);
    }
    if (!state.caseFileEntries.some((e) => e.questId === def.id)) {
      state.caseFileEntries.push({
        id: `clue_${def.id}`,
        questId: def.id,
        title: def.clue.title,
        clue: def.clue.summary,
        clueItemId: def.clue.itemId,
        discoveredDay: state.day,
        offerLines: def.story?.offerLines.map((l) => `${l.speaker}: ${l.text}`),
        turnInLines: def.story?.turnInLines.map((l) => `${l.speaker}: ${l.text}`),
      });
    }
    messages.push(`Case File Clue Added: ${def.clue.title} — ${def.clue.summary}`);
  }

  for (const m of messages) {
    appendLog(state, m, 'quest');
  }

  // Auto-activate the next sequential Info Desk quest if level & zone are ready
  const nextMsgs = syncEligibleQuests(state, content);
  messages.push(...nextMsgs);

  return messages;
}

export function advanceQuestProgress(
  state: GameState,
  questId: string,
  amount: number,
  content: ContentRegistry,
  defeatedBoss = false,
): string[] {
  const def = content.quests[questId];
  const qState = state.quests[questId];
  if (!def || !qState || qState.status !== 'active') return [];

  const messages: string[] = [];
  if (amount > 0) {
    qState.progress = Math.min(def.targetProgress, qState.progress + amount);
    messages.push(
      `Quest progress (${def.name}): ${qState.progress}/${def.targetProgress}.`,
    );
  }
  if (defeatedBoss) {
    qState.bossDefeated = true;
  }

  const readyToFinish =
    qState.progress >= def.targetProgress &&
    (!def.bossMonsterId || qState.bossDefeated) &&
    (!def.requiresAllShutters || state.openedShutters.length >= 5);

  if (readyToFinish) {
    messages.push(...completeQuest(state, questId, content));
  } else if (
    def.bossMonsterId &&
    qState.progress >= def.targetProgress &&
    !qState.bossDefeated
  ) {
    const bossName = content.monsters[def.bossMonsterId]?.name ?? 'the Boss';
    messages.push(`${bossName} is waiting for you on your next adventure here!`);
  }
  return messages;
}

// --- Shop Helper ---

export function buyShopItem(
  state: GameState,
  shopId: string,
  itemId: string,
  quantity: number,
  content: ContentRegistry,
): ActionResult {
  if (quantity <= 0 || !Number.isInteger(quantity)) {
    return { ok: false, error: 'Quantity must be a positive integer.', messages: [] };
  }
  const shop = content.shops[shopId];
  if (!shop) {
    return { ok: false, error: `Unknown shop: ${shopId}`, messages: [] };
  }
  if (shop.unlockZoneId && !state.unlockedZoneIds.includes(shop.unlockZoneId)) {
    const zName = content.zones[shop.unlockZoneId]?.name ?? shop.unlockZoneId;
    return {
      ok: false,
      error: `${shop.name} unlocks once you reach ${zName}.`,
      messages: [],
    };
  }
  const entry = shop.items.find((e) => e.itemId === itemId);
  if (!entry) {
    return { ok: false, error: 'That item is not sold here.', messages: [] };
  }
  const totalCost = entry.price * quantity;
  if (state.quarters < totalCost) {
    return {
      ok: false,
      error: `Not enough Quarters (need ${totalCost}, have ${state.quarters}).`,
      messages: [],
    };
  }
  state.quarters -= totalCost;
  addItem(state, itemId, quantity);
  const itemName = content.items[itemId]?.name ?? itemId;
  const msg = `Bought ${quantity}x ${itemName} for ${totalCost} Quarters.`;
  appendLog(state, msg, 'loot');
  return { ok: true, messages: [msg] };
}

// --- Organ Upgrade Helper ---

export function applyOrganUpgrade(
  state: GameState,
  track: OrganTrack,
  bonus: number,
): void {
  state.organUpgrades[track] += bonus;
}

// --- Serialization & Save Migration ---

export function migrateState(raw: GameState): GameState {
  const migrated: GameState = { ...raw };

  // Version-gated legacy upgrades (v1 -> v2 -> v3 -> v4)
  if (typeof migrated.version !== 'number' || migrated.version < SAVE_VERSION) {
    migrated.maxLevel = Math.max(migrated.maxLevel ?? 4, CAMPAIGN_MAX_LEVEL);
    const prime = getPrimeStat(migrated.playerClass);
    const recalculatedLevel = levelFromMainSubstats(
      migrated.substats[prime],
      migrated.maxLevel,
    );
    if (recalculatedLevel > migrated.level) {
      migrated.level = recalculatedLevel;
    }
    if (
      migrated.quests?.spritzer_gauntlet?.status === 'completed' &&
      !migrated.unlockedZoneIds.includes('video_rental')
    ) {
      migrated.unlockedZoneIds = [...migrated.unlockedZoneIds, 'video_rental'];
    }
    // v3 -> v4 Zone-6 checkpoint continuity: players who already finished Thaw the Thermostat continue into Zone 7
    if (
      migrated.quests?.thaw_the_thermostat?.status === 'completed' &&
      !migrated.unlockedZoneIds.includes('novelty_wing')
    ) {
      migrated.unlockedZoneIds = [...migrated.unlockedZoneIds, 'novelty_wing'];
    }
    if (
      migrated.quests?.banish_lava_lamp_cult?.status === 'completed' &&
      !migrated.unlockedZoneIds.includes('service_corridors')
    ) {
      migrated.unlockedZoneIds = [...migrated.unlockedZoneIds, 'service_corridors'];
    }
    if (
      migrated.quests?.crack_contraband_ring?.status === 'completed' &&
      !migrated.unlockedZoneIds.includes('escalator_tower')
    ) {
      migrated.unlockedZoneIds = [...migrated.unlockedZoneIds, 'escalator_tower'];
    }
    if (
      migrated.quests?.climb_the_tower?.status === 'completed' &&
      !migrated.unlockedZoneIds.includes('management_office')
    ) {
      migrated.unlockedZoneIds = [...migrated.unlockedZoneIds, 'management_office'];
    }
  }

  // Individual field-level defaults: always backfill every missing field regardless of version
  if (typeof migrated.maxLevel !== 'number' || migrated.maxLevel < CAMPAIGN_MAX_LEVEL) {
    migrated.maxLevel = CAMPAIGN_MAX_LEVEL;
  }
  if (migrated.organUpgradeChosen === undefined) {
    migrated.organUpgradeChosen = null;
  }
  if (!migrated.organUpgrades || typeof migrated.organUpgrades !== 'object') {
    migrated.organUpgrades = { stomach: 0, liver: 0, jitters: 0 };
  }
  if (!Array.isArray(migrated.completedNonCombatIds)) {
    migrated.completedNonCombatIds = [];
  }
  if (!Array.isArray(migrated.seenMonsterIds)) {
    migrated.seenMonsterIds = [];
  } else {
    migrated.seenMonsterIds = [...migrated.seenMonsterIds];
  }
  if (
    !migrated.defeatedCounts ||
    typeof migrated.defeatedCounts !== 'object' ||
    Array.isArray(migrated.defeatedCounts)
  ) {
    migrated.defeatedCounts = {};
  } else {
    migrated.defeatedCounts = { ...migrated.defeatedCounts };
  }
  if (
    !migrated.pityCounters ||
    typeof migrated.pityCounters !== 'object' ||
    Array.isArray(migrated.pityCounters)
  ) {
    migrated.pityCounters = {};
  } else {
    migrated.pityCounters = { ...migrated.pityCounters };
  }
  if (
    !migrated.lastNonCombatByZone ||
    typeof migrated.lastNonCombatByZone !== 'object' ||
    Array.isArray(migrated.lastNonCombatByZone)
  ) {
    migrated.lastNonCombatByZone = {};
  } else {
    migrated.lastNonCombatByZone = { ...migrated.lastNonCombatByZone };
  }
  if (!Array.isArray(migrated.caseFileEntries)) {
    migrated.caseFileEntries = [];
  } else {
    migrated.caseFileEntries = [...migrated.caseFileEntries];
  }
  if (typeof migrated.muted !== 'boolean') {
    migrated.muted = false;
  }
  if (
    !migrated.levelStartStats ||
    typeof migrated.levelStartStats !== 'object'
  ) {
    migrated.levelStartStats = null;
  } else {
    migrated.levelStartStats = { ...migrated.levelStartStats };
  }
  if (!Array.isArray(migrated.seenQuestOfferIds)) {
    migrated.seenQuestOfferIds = [];
  } else {
    migrated.seenQuestOfferIds = [...migrated.seenQuestOfferIds];
  }
  if (!Array.isArray(migrated.openedShutters)) {
    migrated.openedShutters = [];
  } else {
    migrated.openedShutters = [...migrated.openedShutters];
  }
  if (typeof migrated.revealSeen !== 'boolean') {
    migrated.revealSeen = false;
  }
  if (typeof migrated.finalBossLosses !== 'number' || migrated.finalBossLosses < 0) {
    migrated.finalBossLosses = 0;
  }

  // When loading mid-combat (e.g., from a v2 save), mark the active enemy as already seen
  const activeEnemyId = migrated.activeCombat?.enemy?.monsterId;
  if (activeEnemyId && !migrated.seenMonsterIds.includes(activeEnemyId)) {
    migrated.seenMonsterIds.push(activeEnemyId);
  }

  if (typeof migrated.version !== 'number' || migrated.version < SAVE_VERSION) {
    migrated.version = SAVE_VERSION;
  }

  return migrated;
}

/**
 * Call after loading a save into the app to unlock any newly eligible skills/quests
 * resulting from a save migration.
 */
export function syncMigratedState(
  state: GameState,
  content: ContentRegistry,
): void {
  unlockEligibleSkills(state, content);
  syncEligibleQuests(state, content);
  syncVitalsToMax(state, content);
  if (!state.levelStartStats) {
    state.levelStartStats = estimateLevelStartStats(state, content);
  }
}

export function serializeState(state: GameState): string {
  return JSON.stringify(state);
}

export function deserializeState(json: string): GameState {
  const parsed = JSON.parse(json) as GameState;
  if (!parsed || typeof parsed !== 'object' || typeof parsed.version !== 'number') {
    throw new Error('Invalid Anchor Store save state');
  }
  return migrateState(parsed);
}

/**
 * Dev-only helper (?dev=1): constructs a prepared Level 6 save with Zones 1-6 unlocked,
 * Quests 1-5 completed (with 5 Case File clues), and The Lockbox Thermostat Warden
 * guaranteed to spawn on the next Adventure in Clearance Basement.
 */
export function createDevLateGameState(
  content: ContentRegistry,
  playerClass: PlayerClass = 'security',
): GameState {
  const state = createNewCharacter(
    {
      name: 'DevTester',
      playerClass,
      seed: 199706,
      autoAcceptQuests: false,
    },
    content,
  );

  const prime = getPrimeStat(playerClass);
  awardSubstats(
    state,
    {
      guts: prime === 'guts' ? 255 : 130,
      edge: prime === 'edge' ? 255 : 130,
      hustle: prime === 'hustle' ? 255 : 130,
    },
    content,
  );

  state.day = 3;
  state.minutes = 30;
  state.totalMinutesSpent = 215;
  state.quarters = 180;
  state.unlockedZoneIds = [
    'wishing_fountain',
    'food_court',
    'dept_store',
    'video_rental',
    'the_arcade',
    'clearance_basement',
  ];

  // Mark Level 5 Organ Upgrade taken
  const upgradeTrack: OrganTrack =
    playerClass === 'security'
      ? 'stomach'
      : playerClass === 'hustler'
        ? 'liver'
        : 'jitters';
  applyOrganUpgrade(state, upgradeTrack, 3);
  state.organUpgradeChosen = upgradeTrack;
  state.completedNonCombatIds.push('propped_service_door');

  // Unlock Feral Mall Pigeon at 10 lb
  unlockCompanion(state, 'feral_mall_pigeon', content);
  if (state.companions.feral_mall_pigeon) {
    state.companions.feral_mall_pigeon.xp = 18;
    state.companions.feral_mall_pigeon.weight = 10;
  }

  // Mark quests 1-5 completed and populate their Case File clues & clue items
  const priorQuests = [
    'clear_the_drain',
    'break_sample_cartel',
    'spritzer_gauntlet',
    'rewind_cursed_tape',
    'beat_the_high_score',
  ];
  for (const qId of priorQuests) {
    const def = content.quests[qId];
    if (!def) continue;
    state.quests[qId] = {
      questId: qId,
      status: 'completed',
      progress: def.targetProgress,
      bossDefeated: Boolean(def.bossMonsterId),
    };
    if (def.clue) {
      if (content.items[def.clue.itemId]) {
        addItem(state, def.clue.itemId, 1);
      }
      state.caseFileEntries.push({
        id: `clue_${def.id}`,
        questId: def.id,
        title: def.clue.title,
        clue: def.clue.summary,
        clueItemId: def.clue.itemId,
        discoveredDay: 2,
        offerLines: def.story?.offerLines.map((l) => `${l.speaker}: ${l.text}`),
        turnInLines: def.story?.turnInLines.map((l) => `${l.speaker}: ${l.text}`),
      });
    }
  }

  const finalQuest = content.quests.thaw_the_thermostat;
  state.quests.thaw_the_thermostat = {
    questId: 'thaw_the_thermostat',
    status: 'active',
    progress: finalQuest ? finalQuest.targetProgress : 20,
    bossDefeated: false,
  };
  state.seenQuestOfferIds = [...priorQuests, 'thaw_the_thermostat'];

  // Mark regular monsters seen (leave thermostat_warden unseen so its NEW! card fires on spawn)
  for (const m of Object.values(content.monsters)) {
    if (m.id !== 'thermostat_warden') {
      state.seenMonsterIds.push(m.id);
      state.defeatedCounts[m.id] = m.isBoss ? 1 : 4;
    }
  }

  // Equip Basement-ready loadout (+11 A/C Res) + boss keys + combat supplies
  const classWeapon =
    playerClass === 'goth'
      ? 'crt_degaussing_wand'
      : playerClass === 'hustler'
        ? 'space_heater_cannon'
        : 'fryer_skimmer_mace';
  const gearToEquip = [
    classWeapon,
    'clearance_fleece_beanie',
    'clearance_down_parka',
    'basement_thermal_pants',
    'crt_glass_buckler',
    'master_basement_keyring',
    'mega_bass_walkman',
  ];
  for (const itemId of gearToEquip) {
    if (content.items[itemId]) {
      addItem(state, itemId, 1);
      equipItem(state, itemId, content);
    }
  }

  addItem(state, 'thermostat_prybar', 3);
  addItem(state, 'security_trauma_kit', 3);
  addItem(state, 'grease_grenade', 2);
  addItem(state, 'static_capacitor', 2);

  const derived = getDerivedStats(state, content);
  state.hp = derived.maxHp;
  state.mp = derived.maxMp;
  state.levelStartStats = captureLevelStatSnapshot(state, content);
  appendLog(
    state,
    '[DEV] Loaded Level 6 late-game state. Adventure in Clearance Basement to face The Lockbox Thermostat Warden!',
    'quest',
  );
  return state;
}

/**
 * Dev-only helper (?dev=1 Jump (a)): Level 6 at the start of Zone 7 (The Back-Corner Novelty Wing),
 * with Zones 1-6 cleared, 6 Case File clues collected, and Quest 7 ("Banish the Lava Lamp Cult") active.
 */
export function createDevZone7State(
  content: ContentRegistry,
  playerClass: PlayerClass = 'security',
): GameState {
  const state = createDevLateGameState(content, playerClass);

  // Mark Thaw the Thermostat completed and record Clue #6
  const q6 = content.quests.thaw_the_thermostat;
  if (q6) {
    state.quests.thaw_the_thermostat = {
      questId: q6.id,
      status: 'completed',
      progress: q6.targetProgress,
      bossDefeated: true,
    };
    if (q6.clue) {
      if (content.items[q6.clue.itemId]) {
        addItem(state, q6.clue.itemId, 1);
      }
      if (!state.caseFileEntries.some((e) => e.questId === q6.id)) {
        state.caseFileEntries.push({
          id: `clue_${q6.id}`,
          questId: q6.id,
          title: q6.clue.title,
          clue: q6.clue.summary,
          clueItemId: q6.clue.itemId,
          discoveredDay: state.day,
          offerLines: q6.story?.offerLines.map((l) => `${l.speaker}: ${l.text}`),
          turnInLines: q6.story?.turnInLines.map((l) => `${l.speaker}: ${l.text}`),
        });
      }
    }
  }

  // Mark thermostat_warden seen/defeated; leave Zone 7-8 monsters unseen so NEW! cards trigger
  if (!state.seenMonsterIds.includes('thermostat_warden')) {
    state.seenMonsterIds.push('thermostat_warden');
  }
  state.defeatedCounts.thermostat_warden = 1;
  const z7to10MonsterIds = new Set([
    ...(content.zones.novelty_wing?.monsterIds ?? []),
    content.zones.novelty_wing?.bossMonsterId ?? '',
    ...(content.zones.service_corridors?.monsterIds ?? []),
    content.zones.service_corridors?.bossMonsterId ?? '',
    ...(content.zones.escalator_tower?.monsterIds ?? []),
    content.zones.escalator_tower?.bossMonsterId ?? '',
    content.zones.management_office?.bossMonsterId ?? '',
  ]);
  state.seenMonsterIds = state.seenMonsterIds.filter((id) => !z7to10MonsterIds.has(id));
  for (const id of z7to10MonsterIds) {
    delete state.defeatedCounts[id];
  }

  // Unlock Zone 7 and activate Quest 7
  if (!state.unlockedZoneIds.includes('novelty_wing')) {
    state.unlockedZoneIds.push('novelty_wing');
  }
  if (content.quests.banish_lava_lamp_cult) {
    state.quests.banish_lava_lamp_cult = {
      questId: 'banish_lava_lamp_cult',
      status: 'active',
      progress: 0,
      bossDefeated: false,
    };
  }

  state.quarters = 240;
  state.minutes = 40;
  state.levelStartStats = captureLevelStatSnapshot(state, content);
  appendLog(
    state,
    '[DEV] Jump (a): Level 6 at the start of Zone 7 (The Back-Corner Novelty Wing).',
    'quest',
  );
  return state;
}

/**
 * Dev-only helper (?dev=1 Jump (b)): Level 10 with all 5 Escalator Tower shutters open,
 * all 9 clues collected, standing just outside The Locked Management Office (revealSeen = false).
 * Substats, gear, and combat prep are matched directly to real full-campaign optimal bot snapshots
 * at the Management Office door (never inflated beyond a real optimal run).
 */
export function createDevOfficeDoorState(
  content: ContentRegistry,
  playerClass: PlayerClass = 'security',
): GameState {
  const state = createDevZone7State(content, playerClass);
  state.day = 6;
  state.totalMinutesSpent = playerClass === 'goth' ? 605 : 642;
  state.minutes = 40;
  state.quarters = 450;

  // Match real full-campaign optimal bot substats at the Management Office door (exact L10 threshold 810 prime)
  const targetSubstats: Record<PlayerClass, { guts: number; edge: number; hustle: number }> = {
    security: { guts: 810, edge: 560, hustle: 165 },
    goth: { guts: 560, edge: 810, hustle: 170 },
    hustler: { guts: 575, edge: 165, hustle: 810 },
  };
  const target = targetSubstats[playerClass];
  state.substats = { ...target };
  awardSubstats(state, { guts: 0, edge: 0, hustle: 0 }, content);
  // Sync level cleanly from exact target substats (810 prime -> Level 10)
  state.level = Math.min(CAMPAIGN_MAX_LEVEL, 1 + Math.floor(Math.sqrt(810 / 10)));
  unlockEligibleSkills(state, content);

  // Unlock all 10 zones and mark all 5 Escalator Tower shutters open
  state.unlockedZoneIds = Object.keys(content.zones);
  state.openedShutters = ['grease', 'ac', 'static', 'perfume', 'cringe'];
  state.revealSeen = false;

  // Complete Quests 7-9 and file Clues #7-#9
  const extraCompleted = [
    'banish_lava_lamp_cult',
    'crack_contraband_ring',
    'climb_the_tower',
  ];
  for (const qId of extraCompleted) {
    const def = content.quests[qId];
    if (!def) continue;
    state.quests[qId] = {
      questId: qId,
      status: 'completed',
      progress: def.targetProgress,
      bossDefeated: Boolean(def.bossMonsterId),
    };
    if (def.clue) {
      if (content.items[def.clue.itemId]) {
        addItem(state, def.clue.itemId, 1);
      }
      if (!state.caseFileEntries.some((e) => e.questId === qId)) {
        state.caseFileEntries.push({
          id: `clue_${def.id}`,
          questId: def.id,
          title: def.clue.title,
          clue: def.clue.summary,
          clueItemId: def.clue.itemId,
          discoveredDay: 5,
          offerLines: def.story?.offerLines.map((l) => `${l.speaker}: ${l.text}`),
          turnInLines: def.story?.turnInLines.map((l) => `${l.speaker}: ${l.text}`),
        });
      }
    }
  }

  // Mark Zones 1-9 monsters seen; leave final boss unseen
  for (const m of Object.values(content.monsters)) {
    if (m.id === 'the_wisher_boss') continue;
    if (!state.seenMonsterIds.includes(m.id)) {
      state.seenMonsterIds.push(m.id);
    }
    state.defeatedCounts[m.id] = state.defeatedCounts[m.id] ?? (m.isBoss ? 1 : 3);
  }
  state.seenMonsterIds = state.seenMonsterIds.filter((id) => id !== 'the_wisher_boss');
  delete state.defeatedCounts.the_wisher_boss;

  // Activate Quest 10 ("Dethrone the Wisher")
  if (content.quests.dethrone_the_wisher) {
    state.quests.dethrone_the_wisher = {
      questId: 'dethrone_the_wisher',
      status: 'active',
      progress: 0,
      bossDefeated: false,
    };
  }
  state.seenQuestOfferIds = [
    ...Object.keys(content.quests).filter((id) => id !== 'dethrone_the_wisher'),
  ];

  // Clear Zone 7 accessories before equipping exact real optimal Office-door loadout
  state.equipment.acc1 = null;
  state.equipment.acc2 = null;
  state.equipment.acc3 = null;
  const gearToEquip =
    playerClass === 'goth'
      ? [
          'incense_censer_chain',
          'blacklight_beanie',
          'velvet_wizard_hoodie',
          'steel_toe_work_slacks',
          'pallet_jack_shield',
          'escalator_rubber_cuff',
          'escalator_rubber_cuff',
          'escalator_rubber_cuff',
        ]
      : playerClass === 'hustler'
        ? [
            'barcode_scanner_blaster',
            'loading_dock_hardhat',
            'hi_vis_dock_jacket',
            'steel_toe_work_slacks',
            'pallet_jack_shield',
            'escalator_rubber_cuff',
            'escalator_rubber_cuff',
            'escalator_rubber_cuff',
          ]
        : [
            'lava_lamp_flail',
            'loading_dock_hardhat',
            'hi_vis_dock_jacket',
            'steel_toe_work_slacks',
            'pallet_jack_shield',
            'escalator_rubber_cuff',
            'escalator_rubber_cuff',
            'escalator_rubber_cuff',
          ];
  for (const itemId of gearToEquip) {
    if (content.items[itemId]) {
      addItem(state, itemId, 1);
      equipItem(state, itemId, content);
    }
  }

  addItem(state, 'security_trauma_kit', 4);
  addItem(state, 'fluorescent_static_tube', 2);
  addItem(state, 'industrial_degreaser_can', 2);
  addItem(state, 'grease_grenade', 2);
  addItem(state, 'static_capacitor', 2);

  const derived = getDerivedStats(state, content);
  state.hp = derived.maxHp;
  state.mp = derived.maxMp;
  state.levelStartStats = captureLevelStatSnapshot(state, content);
  appendLog(
    state,
    '[DEV] Jump (b): Level 10 with all 5 shutters open, standing outside The Locked Management Office.',
    'quest',
  );
  return state;
}
