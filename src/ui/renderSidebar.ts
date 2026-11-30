import type { ContentRegistry } from '../content/types';
import {
  getDerivedStats,
  getDisplayedLiver,
  getLevelXpProgress,
  getOrganCaps,
  type GameState,
} from '../engine/index';
import { renderHeroSvg } from './art/heroSvg';
import { renderCompanionSvg } from './art/monstersSvg';
import { escapeHtml, formatClassName } from './helpers';

function pct(current: number, max: number): number {
  if (max <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((current / max) * 100)));
}

/**
 * Compact sticky status strip rendered above the viewport on phone/tablet widths
 * so HP, MP, Minutes, Quarters, and Organs stay visible without scrolling down.
 */
export function renderMobileStatusStrip(
  state: GameState,
  content: ContentRegistry,
): string {
  const derived = getDerivedStats(state, content);
  const caps = getOrganCaps(state);
  const shownLiver = getDisplayedLiver(state);
  const xp = getLevelXpProgress(state);
  const hpLow = state.beatenUp || state.hp <= Math.max(2, Math.floor(derived.maxHp * 0.25));

  return `
    <div class="mobile-status-strip" role="status" aria-label="Quick Character Status">
      <div class="mobile-status-group">
        <strong>${escapeHtml(state.name)}</strong>
        <span class="mobile-pill">L${state.level} ${formatClassName(state.playerClass)}</span>
        <span class="mobile-pill meter hp ${hpLow ? 'hp-low' : ''}" style="--pct:${pct(state.hp, derived.maxHp)}%">HP ${state.hp}/${derived.maxHp}</span>
        <span class="mobile-pill meter mp" style="--pct:${pct(state.mp, derived.maxMp)}%">MP ${state.mp}/${derived.maxMp}</span>
        <span class="mobile-pill">${xp.isMaxLevel ? 'XP MAX' : `XP ${xp.intoLevel}/${xp.neededForLevel}`}</span>
      </div>
      <div class="mobile-status-group">
        <span class="mobile-pill ${state.minutes <= 5 ? 'hp-low' : ''}">Min ${state.minutes}</span>
        <span class="mobile-pill quarters">${state.quarters}Q</span>
        <span class="mobile-pill">F ${state.organs.stomach}/${caps.stomach}</span>
        <span class="mobile-pill ${state.passedOut ? 'hp-low' : ''}">L ${shownLiver}/${caps.liver}${state.passedOut ? " 86'd" : ''}</span>
        <span class="mobile-pill">J ${state.organs.jitters}/${caps.jitters}</span>
      </div>
    </div>
  `;
}

export function renderLeftSidebar(
  state: GameState,
  content: ContentRegistry,
  confirmNewRun: boolean,
): string {
  const derived = getDerivedStats(state, content);
  const caps = getOrganCaps(state);
  const xp = getLevelXpProgress(state);
  const prime = xp.prime;

  const activeComp = state.activeCompanionId
    ? state.companions[state.activeCompanionId]
    : null;
  const activeCompDef = state.activeCompanionId
    ? content.companions[state.activeCompanionId]
    : null;

  const companionHtml =
    activeComp && activeCompDef
      ? `
        <div class="companion-card">
          ${renderCompanionSvg(activeComp.id, 46)}
          <div class="companion-info">
            <div><strong>${escapeHtml(activeCompDef.name)}</strong></div>
            <div>${activeComp.weight} lbs &bull; +${Math.floor(activeComp.weight * 2.5)}% Drops</div>
          </div>
        </div>
      `
      : `
        <div class="companion-card">
          <div class="companion-info">
            <em>No companion yet.</em><br />
            Explore the Wishing Fountain to adopt a Feral Mall Pigeon.
          </div>
        </div>
      `;

  const newRunControls = confirmNewRun
    ? `
      <div class="toast-banner error" style="margin:0;">
        Wipe current save and start fresh?
      </div>
      <div style="display:flex; gap:6px;">
        <button class="btn-danger btn-small" style="flex:1;" data-action="confirm-new-run">Yes, Reset</button>
        <button class="btn-small" style="flex:1;" data-action="cancel-new-run">Cancel</button>
      </div>
    `
    : `<button class="btn-small" data-action="request-new-run">New Run</button>`;

  return `
    <aside class="pane pane-left" aria-label="Character Status">
      <div class="pane-heading">
        <span>Shopper Badge</span>
        <span>Day ${state.day}</span>
      </div>

      <div class="hero-portrait-box">
        ${renderHeroSvg({
          playerClass: state.playerClass,
          equipment: state.equipment,
          content,
          size: 132,
          beatenUp: state.beatenUp,
          passedOut: state.passedOut,
        })}
        <div class="hero-name-line">${escapeHtml(state.name)}</div>
        <div class="hero-class-line">
          Lvl ${state.level}${state.level >= state.maxLevel ? ' (MAX)' : ''} ${formatClassName(state.playerClass)}
        </div>
      </div>

      ${
        state.passedOut
          ? `<div class="passed-out-badge">86'd / PASSED OUT IN THE BALL PIT!<br/>Click Next Day to Rollover.</div>`
          : ''
      }
      ${
        state.beatenUp && !state.passedOut
          ? `<div class="toast-banner error" style="margin:0 0 8px;">BEATEN UP! Heal up or Rollover.</div>`
          : ''
      }

      <div class="resource-row">
        <div class="resource-pill ${state.minutes <= 5 ? 'minutes-low' : ''}">
          <span class="resource-label">Minutes</span>
          <span class="resource-value">${state.minutes}</span>
        </div>
        <div class="resource-pill quarters">
          <span class="resource-label">Quarters</span>
          <span class="resource-value">${state.quarters}</span>
        </div>
      </div>

      <div class="bar-block">
        <div class="bar-header"><span>HP</span><span>${state.hp} / ${derived.maxHp}</span></div>
        <div class="bar-track"><div class="bar-fill hp ${pct(state.hp, derived.maxHp) <= 25 ? 'low' : ''}" style="width:${pct(state.hp, derived.maxHp)}%"></div></div>
      </div>

      <div class="bar-block">
        <div class="bar-header"><span>MP</span><span>${state.mp} / ${derived.maxMp}</span></div>
        <div class="bar-track"><div class="bar-fill mp" style="width:${pct(state.mp, derived.maxMp)}%"></div></div>
      </div>

      <div class="bar-block" aria-label="Experience Progress">
        <div class="bar-header">
          <span>${xp.isMaxLevel ? `Level XP (${prime.toUpperCase()})` : `XP to Lvl ${state.level + 1} (${prime.toUpperCase()})`}</span>
          <span>${xp.isMaxLevel ? 'MAX' : `${xp.intoLevel} / ${xp.neededForLevel}`}</span>
        </div>
        <div class="bar-track"><div class="bar-fill xp" style="width:${xp.pct}%"></div></div>
        ${
          xp.isMaxLevel
            ? ''
            : `<div class="xp-subtext">${xp.remaining} ${prime} substats to Level ${state.level + 1} (${xp.currentSubstats}/${xp.nextThreshold} total)</div>`
        }
      </div>

      <table class="stat-table" aria-label="Core Stats">
        <tbody>
          <tr>
            <td class="${prime === 'guts' ? 'stat-prime' : ''}">Guts${prime === 'guts' ? ' *' : ''}</td>
            <td>${derived.effectiveStats.guts} <small>(${derived.baseStats.guts})</small></td>
          </tr>
          <tr>
            <td class="${prime === 'edge' ? 'stat-prime' : ''}">Edge${prime === 'edge' ? ' *' : ''}</td>
            <td>${derived.effectiveStats.edge} <small>(${derived.baseStats.edge})</small></td>
          </tr>
          <tr>
            <td class="${prime === 'hustle' ? 'stat-prime' : ''}">Hustle${prime === 'hustle' ? ' *' : ''}</td>
            <td>${derived.effectiveStats.hustle} <small>(${derived.baseStats.hustle})</small></td>
          </tr>
        </tbody>
      </table>

      <div class="bar-block">
        <div class="bar-header"><span>Stomach (Food)${state.organUpgrades.stomach > 0 ? ` <span class="tag teal">+${state.organUpgrades.stomach}</span>` : ''}</span><span>${state.organs.stomach} / ${caps.stomach}</span></div>
        <div class="bar-track"><div class="bar-fill organ-stomach" style="width:${pct(state.organs.stomach, caps.stomach)}%"></div></div>
      </div>

      <div class="bar-block">
        <div class="bar-header"><span>Liver (Booze)${state.organUpgrades.liver > 0 ? ` <span class="tag el-perfume">+${state.organUpgrades.liver}</span>` : ''}</span><span>${getDisplayedLiver(state)} / ${caps.liver}${state.passedOut ? " (86'd)" : ''}</span></div>
        <div class="bar-track"><div class="bar-fill organ-liver" style="width:${pct(Math.min(getDisplayedLiver(state), caps.liver), caps.liver)}%"></div></div>
      </div>

      <div class="bar-block">
        <div class="bar-header"><span>Jitters (Buzz)${state.organUpgrades.jitters > 0 ? ` <span class="tag teal">+${state.organUpgrades.jitters}</span>` : ''}</span><span>${state.organs.jitters} / ${caps.jitters}</span></div>
        <div class="bar-track"><div class="bar-fill organ-jitters" style="width:${pct(state.organs.jitters, caps.jitters)}%"></div></div>
      </div>

      ${companionHtml}

      <div class="sidebar-footer">
        <button class="btn-small" data-action="toggle-mute" aria-pressed="${state.muted ? 'true' : 'false'}">
          ${state.muted ? 'Sound: MUTED' : 'Sound: ON'}
        </button>
        ${newRunControls}
      </div>
    </aside>
  `;
}
