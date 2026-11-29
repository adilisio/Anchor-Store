import type { ContentRegistry } from '../content/types';
import type { ActionResult, GameState } from './state';
import { DAILY_MINUTES, appendLog } from './state';
import { getDerivedStats } from './leveling';

export interface RolloverResultData {
  newDay: number;
  minutes: number;
  hp: number;
  mp: number;
}

/**
 * Exact GDD / Brief daily rollover rules:
 * - Sets Minutes to 40 (no carry-over).
 * - Resets Stomach, Liver, and Jitters to 0.
 * - Clears 86'd / Passed Out in the Ball Pit lockout.
 * - Restores HP and MP to full.
 * - Increments Day counter and resets daily limits.
 */
export function performRollover(
  state: GameState,
  content: ContentRegistry,
): ActionResult<RolloverResultData> {
  state.day += 1;
  state.minutes = DAILY_MINUTES;
  state.organs = { stomach: 0, liver: 0, jitters: 0 };
  state.passedOut = false;
  state.beatenUp = false;
  state.dailyFreeSkipsUsed = 0;
  state.activeCombat = null;
  state.activeNonCombat = null;

  const derived = getDerivedStats(state, content);
  state.hp = derived.maxHp;
  state.mp = derived.maxMp;

  const msg = `Rollover complete! Welcome to Day ${state.day} (still Friday, October 17, 1997). Minutes reset to ${DAILY_MINUTES}, organs cleared, HP/MP restored.`;
  appendLog(state, msg, 'rollover');

  return {
    ok: true,
    messages: [msg],
    data: {
      newDay: state.day,
      minutes: state.minutes,
      hp: state.hp,
      mp: state.mp,
    },
  };
}
