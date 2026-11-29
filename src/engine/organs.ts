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

export interface ConsumeCheckResult {
  allowed: boolean;
  willOverdrink: boolean;
  reason?: string;
}

/**
 * Organ rules (GDD Section 3 & Brief):
 * - Stomach (Food): hard cap at maxStomach (10 + upgrades).
 * - Jitters (Buzz): hard cap at maxJitters (10 + upgrades).
 * - Liver (Booze): cap at maxLiver (10 + upgrades), with ONE allowed overdrink
 *   while liver <= maxLiver (pushing liver > maxLiver, e.g. 10 -> 11 or nightcap).
 *   Once liver > maxLiver (86'd / Passed Out in the Ball Pit), no further booze
 *   can be consumed and adventuring is locked until rollover.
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

  // Booze / Liver overdrink logic
  if (state.passedOut || state.organs.liver > caps.liver) {
    return {
      allowed: false,
      willOverdrink: false,
      reason:
        "You're already 86'd / Passed Out in the Ball Pit. Wait for rollover.",
    };
  }

  const nextLiver = state.organs.liver + size;
  const willOverdrink = nextLiver > caps.liver;
  return { allowed: true, willOverdrink };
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
  return {
    allowed: true,
    willOverdrink: state.organs.liver + amount > caps.liver,
  };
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

  removeItem(state, itemId, 1);
  state.organs[spec.track] += spec.size;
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

  const caps = getOrganCaps(state);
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
