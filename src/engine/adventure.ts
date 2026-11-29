import type {
  ContentRegistry,
  NonCombatOutcome,
  QuestDef,
} from '../content/types';
import { SeededRng } from './rng';
import type { ActionResult, GameState } from './state';
import {
  BASE_NON_COMBAT_RATE,
  addItem,
  addOrRefreshBuff,
  advanceQuestProgress,
  appendLog,
  applyOrganUpgrade,
  getItemCount,
  removeItem,
  syncEligibleQuests,
  tickBuffs,
  unlockCompanion,
} from './state';
import { awardSubstats, getDerivedStats } from './leveling';
import { canPayOrganCost, getOrganCaps } from './organs';
import { clamp, startCombat, type CombatStepResult } from './combat';

export interface AdventureCheck {
  allowed: boolean;
  reason?: string;
}

/**
 * Returns true when the player is Beaten Up or at critically low HP (<= 20% max HP or <= 2 HP).
 * Used to prevent accidental "Space -> Adventure Again" suicide loops at 1 HP.
 */
export function isCriticallyLowHp(
  state: GameState,
  content: ContentRegistry,
): boolean {
  const derived = getDerivedStats(state, content);
  return state.beatenUp || state.hp <= Math.max(2, Math.floor(derived.maxHp * 0.2));
}

export interface RestResultData {
  hpRestored: number;
  mpRestored: number;
}

export function canRestAtFountain(
  state: GameState,
  content: ContentRegistry,
): AdventureCheck {
  if (state.activeCombat) {
    return { allowed: false, reason: 'Finish your current fight first.' };
  }
  if (state.activeNonCombat) {
    return { allowed: false, reason: 'Resolve your current encounter first.' };
  }
  if (state.passedOut) {
    return {
      allowed: false,
      reason: "You're already 86'd in the Ball Pit. Wait for rollover.",
    };
  }
  if (state.minutes < 1) {
    return { allowed: false, reason: 'You need at least 1 Minute to rest.' };
  }
  const derived = getDerivedStats(state, content);
  if (!state.beatenUp && state.hp >= derived.maxHp && state.mp >= derived.maxMp) {
    return { allowed: false, reason: 'You are already at full HP and MP.' };
  }
  return { allowed: true };
}

/**
 * Daytime recovery: Sit on the Wishing Fountain rim for 1 Minute to restore
 * 50% Max HP (min 12) and 50% Max MP (min 8) and clear Beaten Up without rollover.
 */
export function restAtFountain(
  state: GameState,
  content: ContentRegistry,
): ActionResult<RestResultData> {
  const check = canRestAtFountain(state, content);
  if (!check.allowed) {
    return { ok: false, error: check.reason, messages: [] };
  }
  const derived = getDerivedStats(state, content);
  state.minutes -= 1;
  state.totalMinutesSpent += 1;
  state.beatenUp = false;

  const hpGain = Math.max(12, Math.ceil(derived.maxHp * 0.5));
  const mpGain = Math.max(8, Math.ceil(derived.maxMp * 0.5));
  const prevHp = state.hp;
  const prevMp = state.mp;
  state.hp = Math.min(derived.maxHp, state.hp + hpGain);
  state.mp = Math.min(derived.maxMp, state.mp + mpGain);
  const hpRestored = state.hp - prevHp;
  const mpRestored = state.mp - prevMp;

  const expired = tickBuffs(state, 1);
  const msg = `You sit on the cool Wishing Fountain rim listening to smooth-jazz covers of Seal for 1 Minute (+${hpRestored} HP, +${mpRestored} MP).`;
  const messages = [msg];
  appendLog(state, msg, 'info');
  for (const b of expired) {
    const expMsg = `Buff expired: ${b}.`;
    messages.push(expMsg);
    appendLog(state, expMsg, 'info');
  }

  return { ok: true, messages, data: { hpRestored, mpRestored } };
}

export function canAdventure(
  state: GameState,
  zoneId: string,
  content: ContentRegistry,
): AdventureCheck {
  if (state.activeCombat) {
    return { allowed: false, reason: 'Finish your current fight first.' };
  }
  if (state.activeNonCombat) {
    return { allowed: false, reason: 'Resolve your current encounter first.' };
  }
  if (state.passedOut) {
    return {
      allowed: false,
      reason:
        "You're 86'd / Passed Out in the Ball Pit. Adventuring is locked until rollover.",
    };
  }
  if (state.minutes < 1) {
    return {
      allowed: false,
      reason: 'Out of Minutes! Consume Food, Booze, or Buzz, or wait for rollover.',
    };
  }
  const zone = content.zones[zoneId];
  if (!zone) {
    return { allowed: false, reason: `Unknown zone: ${zoneId}` };
  }
  if (!state.unlockedZoneIds.includes(zoneId)) {
    return {
      allowed: false,
      reason: `${zone.name} is still locked. Check the Information Desk.`,
    };
  }
  return { allowed: true };
}

export interface BossPrepStatus {
  met: boolean;
  missingItemId?: string;
  itemProgress?: { itemId: string; have: number; need: number };
  missingResistance?: { element: import('../content/types').MallElement; have: number; need: number };
  hint?: string;
}

export function checkBossRequirement(
  state: GameState,
  quest: QuestDef,
  content: ContentRegistry,
): BossPrepStatus {
  const req = quest.bossRequirement;
  if (!req) return { met: true };

  let missingItemId: string | undefined;
  let itemProgress: BossPrepStatus['itemProgress'];
  if (req.requiredItemId) {
    const need = Math.max(1, req.requiredItemCount ?? 1);
    const have = getItemCount(state, req.requiredItemId);
    itemProgress = { itemId: req.requiredItemId, have, need };
    if (have < need) {
      missingItemId = req.requiredItemId;
    }
  }

  let missingResistance: BossPrepStatus['missingResistance'];
  if (req.minResistance) {
    const derived = getDerivedStats(state, content);
    const have = derived.resistances[req.minResistance.element] ?? 0;
    if (have < req.minResistance.amount) {
      missingResistance = {
        element: req.minResistance.element,
        have,
        need: req.minResistance.amount,
      };
    }
  }

  if (missingItemId || missingResistance) {
    return {
      met: false,
      missingItemId,
      itemProgress,
      missingResistance,
      hint: req.hint,
    };
  }
  return { met: true, itemProgress };
}

export function getNonCombatRate(
  state: GameState,
  zoneId: string,
  content: ContentRegistry,
): number {
  const zone = content.zones[zoneId];
  const base = zone?.baseNonCombatRate ?? BASE_NON_COMBAT_RATE;
  const derived = getDerivedStats(state, content);
  return clamp(base + derived.nonCombatPct - derived.combatPct, 0, 100);
}

/**
 * KoL-style pity threshold per zone: clamp(ceil(targetProgress / 3), 2, 6).
 * Fountain 2, Food Court 4, Dept Store 4, Video Rental 5, Arcade 6, Basement 6.
 */
export function getNonCombatPityThreshold(
  zoneId: string,
  content: ContentRegistry,
): number {
  const zone = content.zones[zoneId];
  const quest = zone?.questId ? content.quests[zone.questId] : undefined;
  const targetProgress = quest?.targetProgress ?? 12;
  return clamp(Math.ceil(targetProgress / 3), 2, 6);
}

function pickNonCombatWithoutRepeat(
  state: GameState,
  zoneId: string,
  candidates: string[],
  rng: SeededRng,
): string {
  const lastId = state.lastNonCombatByZone[zoneId];
  const pool =
    candidates.length > 1 && lastId
      ? candidates.filter((id) => id !== lastId)
      : candidates;
  return rng.pick(pool.length > 0 ? pool : candidates);
}

function triggerZoneNonCombat(
  state: GameState,
  zoneId: string,
  ncId: string,
  content: ContentRegistry,
): ActionResult<AdventureStartData> {
  state.pityCounters[zoneId] = 0;
  state.lastNonCombatByZone[zoneId] = ncId;
  state.activeNonCombat = { zoneId, nonCombatId: ncId };
  const nc = content.nonCombats[ncId];
  const msg = `Non-Combat Encounter: ${nc.title}`;
  appendLog(state, msg, 'info');
  return {
    ok: true,
    messages: [msg],
    data: { kind: 'noncombat', nonCombatId: ncId },
  };
}

export interface AdventureStartData {
  kind: 'combat' | 'noncombat';
  combat?: CombatStepResult;
  nonCombatId?: string;
}

export function startAdventure(
  state: GameState,
  zoneId: string,
  content: ContentRegistry,
): ActionResult<AdventureStartData> {
  const check = canAdventure(state, zoneId, content);
  if (!check.allowed) {
    return { ok: false, error: check.reason, messages: [] };
  }

  // Ensure any eligible Info Desk quest for unlocked zones is active so progress is never wasted
  syncEligibleQuests(state, content);

  const zone = content.zones[zoneId];
  state.minutes -= 1;
  state.totalMinutesSpent += 1;

  // 1. BOSS SPAWN FIRST (pity and priority NCs never pre-empt a ready boss spawn)
  let missingQuestKeyId: string | undefined;
  let bossBlockedHint: string | undefined;
  if (zone.questId) {
    const quest = content.quests[zone.questId];
    const qState = state.quests[zone.questId];
    if (
      quest &&
      qState &&
      qState.status === 'active' &&
      quest.bossMonsterId &&
      qState.progress >= quest.targetProgress &&
      !qState.bossDefeated
    ) {
      const prep = checkBossRequirement(state, quest, content);
      if (prep.met) {
        const combatRes = startCombat(state, zoneId, quest.bossMonsterId, content);
        return {
          ok: combatRes.ok,
          error: combatRes.error,
          messages: combatRes.messages,
          data: { kind: 'combat', combat: combatRes.data },
        };
      }
      missingQuestKeyId = prep.missingItemId;
      bossBlockedHint = prep.hint;
    }
  }

  // Filter eligible non-combats (respecting oncePerRun, minLevel, one-time organUpgrade, and opened Tower shutters)
  const eligibleNonCombats = zone.nonCombatIds.filter((ncId) => {
    const nc = content.nonCombats[ncId];
    if (!nc) return false;
    if (nc.oncePerRun && state.completedNonCombatIds.includes(ncId)) return false;
    if (nc.shutterElement && state.openedShutters.includes(nc.shutterElement)) return false;
    if (nc.minLevel && state.level < nc.minLevel) return false;
    if (
      state.organUpgradeChosen !== null &&
      nc.choices.some((c) => Boolean(c.success.organUpgrade))
    ) {
      return false;
    }
    return true;
  });

  // 2. PRIORITY NON-COMBAT SECOND (e.g. Level 5 Propped-Open Service Corridor in the Arcade)
  const priorityNcId = eligibleNonCombats.find(
    (ncId) => content.nonCombats[ncId]?.priorityAtMinLevel,
  );
  if (priorityNcId) {
    return triggerZoneNonCombat(state, zoneId, priorityNcId, content);
  }

  const rng = new SeededRng(state.rngState);

  // 3. KEY FALLBACK THIRD (zero-softlock guarantee when quest progress is full and boss key is still missing)
  if (missingQuestKeyId) {
    const keyGrantingNcs = eligibleNonCombats.filter((ncId) => {
      const nc = content.nonCombats[ncId];
      return nc?.choices.some(
        (c) =>
          c.success.items?.some((it) => it.itemId === missingQuestKeyId) ||
          c.failure?.items?.some((it) => it.itemId === missingQuestKeyId),
      );
    });
    if (keyGrantingNcs.length > 0) {
      const ncId = pickNonCombatWithoutRepeat(state, zoneId, keyGrantingNcs, rng);
      state.rngState = rng.getState();
      return triggerZoneNonCombat(state, zoneId, ncId, content);
    }
  }

  if (bossBlockedHint) {
    appendLog(state, `Boss prep needed: ${bossBlockedHint}`, 'quest');
  }

  // 4. PITY COUNTER FOURTH, THEN 5. NORMAL NON-COMBAT ROLL
  const combatsSinceNc = state.pityCounters[zoneId] ?? 0;
  const pityThreshold = getNonCombatPityThreshold(zoneId, content);
  const pityTriggered =
    eligibleNonCombats.length > 0 && combatsSinceNc >= pityThreshold;
  const ncRate = getNonCombatRate(state, zoneId, content);
  const triggerNonCombat =
    eligibleNonCombats.length > 0 && (pityTriggered || rng.chance(ncRate));

  if (triggerNonCombat) {
    // In the Escalator Tower, prefer unopened Security Shutters when any remain
    const unopenedShutters = eligibleNonCombats.filter((ncId) =>
      Boolean(content.nonCombats[ncId]?.shutterElement),
    );
    const pool = unopenedShutters.length > 0 ? unopenedShutters : eligibleNonCombats;
    const ncId = pickNonCombatWithoutRepeat(state, zoneId, pool, rng);
    state.rngState = rng.getState();
    return triggerZoneNonCombat(state, zoneId, ncId, content);
  }

  // 6. NORMAL COMBAT (or direct boss rematch for boss-only zones like Management Office)
  if (zone.monsterIds.length === 0) {
    if (zone.bossMonsterId) {
      state.rngState = rng.getState();
      const combatRes = startCombat(state, zoneId, zone.bossMonsterId, content);
      return {
        ok: combatRes.ok,
        error: combatRes.error,
        messages: combatRes.messages,
        data: { kind: 'combat', combat: combatRes.data },
      };
    }
    state.rngState = rng.getState();
    return { ok: false, error: `Zone ${zone.name} has no monsters.`, messages: [] };
  }

  const monsterId = rng.pick(zone.monsterIds);
  state.rngState = rng.getState();
  state.pityCounters[zoneId] = (state.pityCounters[zoneId] ?? 0) + 1;

  const combatRes = startCombat(state, zoneId, monsterId, content);
  return {
    ok: combatRes.ok,
    error: combatRes.error,
    messages: combatRes.messages,
    data: { kind: 'combat', combat: combatRes.data },
  };
}

export interface NonCombatResolveData {
  passedCheck: boolean;
  outcomeDescription: string;
}

function applyNonCombatOutcome(
  state: GameState,
  outcome: NonCombatOutcome,
  content: ContentRegistry,
): string[] {
  const messages: string[] = [outcome.description];
  appendLog(state, outcome.description, 'info');

  if (outcome.organCost) {
    const caps = getOrganCaps(state);
    if (
      outcome.organCost.track === 'liver' &&
      state.organs.liver === caps.liver
    ) {
      state.organs.liver = caps.liver + 1;
    } else {
      state.organs[outcome.organCost.track] += outcome.organCost.amount;
    }
    if (
      outcome.organCost.track === 'liver' &&
      state.organs.liver > caps.liver
    ) {
      state.passedOut = true;
      const msg =
        "86'd / Passed Out in the Ball Pit! Adventuring is locked until rollover.";
      messages.push(msg);
      appendLog(state, msg, 'organ');
    }
  }

  if (outcome.organUpgrade && state.organUpgradeChosen === null) {
    const { track, bonus, label } = outcome.organUpgrade;
    applyOrganUpgrade(state, track, bonus);
    state.organUpgradeChosen = track;
    const msg = `Run Organ Upgrade: ${label} (+${bonus} Max ${track})!`;
    messages.push(msg);
    appendLog(state, msg, 'quest');
  }

  if (outcome.minutes && outcome.minutes !== 0) {
    state.minutes = Math.max(0, state.minutes + outcome.minutes);
    const sign = outcome.minutes > 0 ? '+' : '';
    const msg = `${sign}${outcome.minutes} Minutes.`;
    messages.push(msg);
    appendLog(state, msg, 'info');
  }

  if (outcome.quarters && outcome.quarters > 0) {
    state.quarters += outcome.quarters;
    const msg = `Gained ${outcome.quarters} Quarters.`;
    messages.push(msg);
    appendLog(state, msg, 'loot');
  }

  if (outcome.items) {
    for (const drop of outcome.items) {
      addItem(state, drop.itemId, drop.quantity);
      const itemName = content.items[drop.itemId]?.name ?? drop.itemId;
      const msg = `Acquired ${drop.quantity}x ${itemName}.`;
      messages.push(msg);
      appendLog(state, msg, 'loot');
    }
  }

  if (outcome.substats) {
    const subRes = awardSubstats(state, outcome.substats, content);
    messages.push(...subRes.messages);
  }

  const derived = getDerivedStats(state, content);
  if (outcome.healHp && outcome.healHp > 0) {
    state.hp = Math.min(derived.maxHp, state.hp + outcome.healHp);
  }
  if (outcome.healMp && outcome.healMp > 0) {
    state.mp = Math.min(derived.maxMp, state.mp + outcome.healMp);
  }

  if (outcome.buff) {
    addOrRefreshBuff(state, outcome.buff);
    const msg = `Gained buff: ${outcome.buff.name} (${outcome.buff.durationMinutes}m).`;
    messages.push(msg);
    appendLog(state, msg, 'info');
  }

  if (outcome.unlockCompanionId) {
    const compRes = unlockCompanion(state, outcome.unlockCompanionId, content);
    messages.push(...compRes.messages);
  }

  if (outcome.opensShutter && !state.openedShutters.includes(outcome.opensShutter)) {
    state.openedShutters.push(outcome.opensShutter);
    const elLabel = outcome.opensShutter.toUpperCase();
    const sMsg = `Security Shutter Opened: ${elLabel} (${state.openedShutters.length}/5)!`;
    messages.push(sMsg);
    appendLog(state, sMsg, 'quest');
  }

  if (outcome.questProgress) {
    const qMsgs = advanceQuestProgress(
      state,
      outcome.questProgress.questId,
      outcome.questProgress.amount,
      content,
    );
    messages.push(...qMsgs);
  }

  return messages;
}

export function checkNonCombatChoiceRequirement(
  state: GameState,
  choice: import('../content/types').NonCombatChoice,
  content: ContentRegistry,
): { allowed: boolean; reason?: string } {
  if (choice.requiredClass && state.playerClass !== choice.requiredClass) {
    return {
      allowed: false,
      reason: `Requires ${choice.requiredClass} class.`,
    };
  }
  if (choice.requiredResistance) {
    const derived = getDerivedStats(state, content);
    const have = derived.resistances[choice.requiredResistance.element] ?? 0;
    if (have < choice.requiredResistance.amount) {
      return {
        allowed: false,
        reason: `Requires +${choice.requiredResistance.amount} ${choice.requiredResistance.element.toUpperCase()} Res (you have +${have}).`,
      };
    }
  }
  if (choice.requiredItemId) {
    const itemName = content.items[choice.requiredItemId]?.name ?? choice.requiredItemId;
    const inInv = getItemCount(state, choice.requiredItemId) > 0;
    const equipped = Object.values(state.equipment).includes(choice.requiredItemId);
    if (choice.consumeRequiredItem) {
      if (!inInv) {
        return {
          allowed: false,
          reason: `Requires 1x ${itemName} in inventory.`,
        };
      }
    } else if (!inInv && !equipped) {
      return {
        allowed: false,
        reason: `Requires ${itemName}.`,
      };
    }
  }
  return { allowed: true };
}

export function resolveNonCombatChoice(
  state: GameState,
  choiceId: string,
  content: ContentRegistry,
): ActionResult<NonCombatResolveData> {
  const active = state.activeNonCombat;
  if (!active) {
    return { ok: false, error: 'There is no active non-combat encounter.', messages: [] };
  }
  const nc = content.nonCombats[active.nonCombatId];
  if (!nc) {
    return { ok: false, error: 'Missing non-combat definition.', messages: [] };
  }
  const choice = nc.choices.find((c) => c.id === choiceId);
  if (!choice) {
    return { ok: false, error: `Invalid choice: ${choiceId}`, messages: [] };
  }

  const reqCheck = checkNonCombatChoiceRequirement(state, choice, content);
  if (!reqCheck.allowed) {
    return {
      ok: false,
      error: reqCheck.reason ?? 'Requirements not met for this choice.',
      messages: [],
    };
  }

  if (choice.requiredItemId && choice.consumeRequiredItem) {
    removeItem(state, choice.requiredItemId, 1);
  }

  let passedCheck = true;
  if (choice.statCheck) {
    const derived = getDerivedStats(state, content);
    const statVal = derived.effectiveStats[choice.statCheck.stat];
    passedCheck = statVal >= choice.statCheck.difficulty;
  }

  const chosenOutcome =
    passedCheck || !choice.failure ? choice.success : choice.failure;

  // Validate organ cost if the chosen outcome has one
  if (chosenOutcome.organCost) {
    const organCheck = canPayOrganCost(
      state,
      chosenOutcome.organCost.track,
      chosenOutcome.organCost.amount,
    );
    if (!organCheck.allowed) {
      return { ok: false, error: organCheck.reason, messages: [] };
    }
  }

  // Tick existing buffs for this adventure BEFORE applying newly granted buffs
  const expired = tickBuffs(state, 1);

  const messages = applyNonCombatOutcome(state, chosenOutcome, content);
  for (const b of expired) {
    const expMsg = `Buff expired: ${b}.`;
    messages.push(expMsg);
    appendLog(state, expMsg, 'info');
  }

  if (nc.oncePerRun && !state.completedNonCombatIds.includes(nc.id)) {
    state.completedNonCombatIds.push(nc.id);
  }
  state.activeNonCombat = null;

  return {
    ok: true,
    messages,
    data: {
      passedCheck,
      outcomeDescription: chosenOutcome.description,
    },
  };
}
