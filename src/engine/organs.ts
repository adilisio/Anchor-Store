import type {
  ContentRegistry,
  ItemDef,
  OrganTrack,
} from '../content/types';
import { SeededRng } from './rng';
import type { ActionResult, GameState } from './state';
import {
  BASE_ORGAN_CAP,
  addOrRefreshBuff,
  appendLog,
  getItemCount,
  removeItem,
} from './state';
import { awardSubstats, getDerivedStats } from './leveling';

export interface OrganCaps {
  stomach: number;
  liver: number;
  jitters: number;
}

export function getOrganCaps(state: GameState): OrganCaps {
  return {
    stomach: BASE_ORGAN_CAP + state.organUpgrades.stomach,
    liver: BASE_ORGAN_CAP + state.organUpgrades.liver,
    jitters: BASE_ORGAN_CAP + state.organUpgrades.jitters,
  };
}

/**
 * Clamps displayed Liver meter to maxLiver + 1 (e.g. 11/10 or 14/13 after Fake ID).
 */
export function getDisplayedLiver(state: GameState): number {
  const caps = getOrganCaps(state);
  return Math.min(state.organs.liver, caps.liver + 1);
}

export interface ConsumeCheckResult {
  allowed: boolean;
  willOverdrink: boolean;
  reason?: string;
}

/**
 * Organ rules (GDD Section 3 & Milestone 5 spec):
 * - Stomach (Food): hard cap at maxStomach (10 + upgrades).
 * - Jitters (Buzz): hard cap at maxJitters (10 + upgrades).
 * - Liver (Booze): normal drinking must fit within maxLiver (liver + size <= maxLiver).
 *   An overdrink (Nightcap of any size) is allowed ONLY when current liver === maxLiver
 *   (at cap), pushing liver to maxLiver + 1 (clamped) and triggering 86'd / Passed Out
 *   in the Ball Pit until rollover.
 */
export function canConsumeItem(
  state: GameState,
  item: ItemDef,
): ConsumeCheckResult {
  if (!item.consumable) {
    return { allowed: false, willOverdrink: false, reason: 'Item is not consumable.' };
  }
  if (state.activeCombat) {
    return {
      allowed: false,
      willOverdrink: false,
      reason: 'You cannot eat or drink in the middle of combat.',
    };
  }
  const { track, size } = item.consumable;
  const caps = getOrganCaps(state);

  if (track === 'stomach') {
    if (state.organs.stomach + size > caps.stomach) {
      return {
        allowed: false,
        willOverdrink: false,
        reason: `Too full! Needs ${size} Stomach (${state.organs.stomach}/${caps.stomach}).`,
      };
    }
    return { allowed: true, willOverdrink: false };
  }

  if (track === 'jitters') {
    if (state.organs.jitters + size > caps.jitters) {
      return {
        allowed: false,
        willOverdrink: false,
        reason: `Too wired! You would vibrate off the screen (${state.organs.jitters}/${caps.jitters} Jitters).`,
      };
    }
    return { allowed: true, willOverdrink: false };
  }

  // Booze / Liver overdrink logic: overdrink allowed ONLY when liver === maxLiver
  if (state.passedOut || state.organs.liver > caps.liver) {
    return {
      allowed: false,
      willOverdrink: false,
      reason:
        "You're already 86'd / Passed Out in the Ball Pit. Wait for rollover.",
    };
  }

  if (state.organs.liver === caps.liver) {
    return { allowed: true, willOverdrink: true };
  }

  if (state.organs.liver + size > caps.liver) {
    return {
      allowed: false,
      willOverdrink: false,
      reason: `Too big before cap! Needs ${size} Liver (${state.organs.liver}/${caps.liver}). Fill to ${caps.liver}/${caps.liver} first for a Nightcap overdrink.`,
    };
  }

  return { allowed: true, willOverdrink: false };
}

export function canPayOrganCost(
  state: GameState,
  track: OrganTrack,
  amount: number,
): ConsumeCheckResult {
  const caps = getOrganCaps(state);
  if (track === 'stomach') {
    if (state.organs.stomach + amount > caps.stomach) {
      return {
        allowed: false,
        willOverdrink: false,
        reason: `Not enough Stomach space (${state.organs.stomach}/${caps.stomach}).`,
      };
    }
    return { allowed: true, willOverdrink: false };
  }
  if (track === 'jitters') {
    if (state.organs.jitters + amount > caps.jitters) {
      return {
        allowed: false,
        willOverdrink: false,
        reason: `Not enough Jitters headroom (${state.organs.jitters}/${caps.jitters}).`,
      };
    }
    return { allowed: true, willOverdrink: false };
  }
  if (state.passedOut || state.organs.liver > caps.liver) {
    return {
      allowed: false,
      willOverdrink: false,
      reason: "Already 86'd / Passed Out in the Ball Pit.",
    };
  }
  if (state.organs.liver === caps.liver) {
    return { allowed: true, willOverdrink: true };
  }
  if (state.organs.liver + amount > caps.liver) {
    return {
      allowed: false,
      willOverdrink: false,
      reason: `Not enough Liver space (${state.organs.liver}/${caps.liver}).`,
    };
  }
  return { allowed: true, willOverdrink: false };
}

export interface ConsumeResultData {
  minutesGained: number;
  hpRestored: number;
  mpRestored: number;
  overdrunk: boolean;
  buffApplied?: string;
}

export function consumeItem(
  state: GameState,
  itemId: string,
  content: ContentRegistry,
): ActionResult<ConsumeResultData> {
  const item = content.items[itemId];
  if (!item || !item.consumable) {
    return { ok: false, error: 'That item cannot be consumed.', messages: [] };
  }
  if (getItemCount(state, itemId) < 1) {
    return {
      ok: false,
      error: `You don't have any ${item.name} left.`,
      messages: [],
    };
  }

  const check = canConsumeItem(state, item);
  if (!check.allowed) {
    return { ok: false, error: check.reason, messages: [] };
  }

  const spec = item.consumable;
  const rng = new SeededRng(state.rngState);
  const minutesGained =
    spec.minutesMax > 0 ? rng.int(spec.minutesMin, spec.minutesMax) : 0;
  state.rngState = rng.getState();

  const caps = getOrganCaps(state);
  removeItem(state, itemId, 1);
  if (spec.track === 'liver' && check.willOverdrink) {
    state.organs.liver = caps.liver + 1;
  } else {
    state.organs[spec.track] += spec.size;
  }
  state.minutes += minutesGained;

  const messages: string[] = [];
  const verb =
    spec.track === 'stomach'
      ? 'Ate'
      : spec.track === 'liver'
        ? 'Drank'
        : 'Chugged';
  messages.push(
    `${verb} ${item.name} (+${minutesGained} Minutes, +${spec.size} ${spec.track}).`,
  );

  let buffApplied: string | undefined;
  if (spec.buff) {
    addOrRefreshBuff(state, spec.buff);
    buffApplied = spec.buff.name;
    messages.push(
      `Gained buff: ${spec.buff.name} (${spec.buff.durationMinutes}m).`,
    );
  }

  if (spec.substats) {
    const subRes = awardSubstats(state, spec.substats, content);
    messages.push(...subRes.messages);
  }

  const derived = getDerivedStats(state, content);
  let hpRestored = 0;
  let mpRestored = 0;
  if (spec.healHp && spec.healHp > 0) {
    const prevHp = state.hp;
    state.hp = Math.min(derived.maxHp, state.hp + spec.healHp);
    hpRestored = state.hp - prevHp;
    if (hpRestored > 0) messages.push(`Restored ${hpRestored} HP.`);
  }
  if (spec.healMp && spec.healMp > 0) {
    const prevMp = state.mp;
    state.mp = Math.min(derived.maxMp, state.mp + spec.healMp);
    mpRestored = state.mp - prevMp;
    if (mpRestored > 0) messages.push(`Restored ${mpRestored} MP.`);
  }

  let overdrunk = false;
  if (spec.track === 'liver' && state.organs.liver > caps.liver) {
    state.passedOut = true;
    overdrunk = true;
    messages.push(
      "86'd / Passed Out in the Ball Pit! Adventuring is locked until rollover.",
    );
  }

  for (const m of messages) {
    appendLog(state, m, 'organ');
  }

  return {
    ok: true,
    messages,
    data: {
      minutesGained,
      hpRestored,
      mpRestored,
      overdrunk,
      buffApplied,
    },
  };
}
