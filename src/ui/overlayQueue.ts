import { INFO_DESK_NPC } from '../content/index';
import type {
  ContentRegistry,
  DialogueLine,
  MallPerkDef,
  SkillDef,
} from '../content/types';
import {
  describeCombatItemOneLiner,
  describeModifiersPlain,
  describeSkillFormula,
  getDerivedStats,
  getMallPerksForLevelRange,
  getSkillMpCost,
  type GameState,
  type LevelStatSnapshot,
} from '../engine/index';
import { renderHeroSvg } from './art/heroSvg';
import { renderBossRevealPortraitSvg } from './art/monstersSvg';
import { renderInfoDeskClerkSvg, renderLevelUpBurstSvg } from './art/npcSvg';
import { escapeHtml, formatClassName } from './helpers';
import {
  renderCampaignEndScreen,
  renderNewMonsterCardBody,
} from './renderCenter';

export const REVEAL_TOTAL_STEPS = 4;

export type InfoPopover =
  | { kind: 'buff'; buffId: string }
  | { kind: 'skill'; skillId: string }
  | { kind: 'item'; itemId: string };

export type LevelUpStatSnapshot = LevelStatSnapshot;

export type OverlayItem =
  | {
      kind: 'reveal_scene';
      step: number;
    }
  | {
      kind: 'new_monster';
      monsterId: string;
    }
  | {
      kind: 'level_up';
      fromLevel: number;
      toLevel: number;
      unlockedSkillIds: string[];
      grantedPerks?: MallPerkDef[];
      restoredFullHpMp?: boolean;
      beforeStats?: LevelUpStatSnapshot;
      afterStats?: LevelUpStatSnapshot;
    }
  | {
      kind: 'quest_turn_in';
      questId: string;
    }
  | {
      kind: 'quest_offer';
      questId: string;
    }
  | {
      kind: 'campaign_complete';
    };

const OVERLAY_PRIORITY: Record<OverlayItem['kind'], number> = {
  reveal_scene: 5,
  new_monster: 10,
  level_up: 20,
  quest_turn_in: 30,
  quest_offer: 35,
  campaign_complete: 40,
};

function overlayKey(item: OverlayItem): string {
  switch (item.kind) {
    case 'reveal_scene':
      return 'reveal_scene';
    case 'new_monster':
      return `new_monster:${item.monsterId}`;
    case 'level_up':
      return `level_up:${item.toLevel}`;
    case 'quest_turn_in':
      return `quest_turn_in:${item.questId}`;
    case 'quest_offer':
      return `quest_offer:${item.questId}`;
    case 'campaign_complete':
      return 'campaign_complete';
  }
}

function renderDialogueLinesHtml(lines: DialogueLine[]): string {
  return `
    <div class="dialogue-box">
      ${lines
        .map(
          (line) => `
            <p class="dialogue-line">
              <strong class="dialogue-speaker">${escapeHtml(line.speaker)}:</strong>
              &ldquo;${escapeHtml(line.text)}&rdquo;
            </p>
          `,
        )
        .join('')}
    </div>
  `;
}

/**
 * Single ordered overlay queue: guarantees only one overlay displays at a time,
 * in deterministic order (NEW monster at fight start; post-win: level-up -> quest turn-in -> end-of-campaign).
 */
export class OverlayQueue {
  private items: OverlayItem[] = [];

  enqueue(item: OverlayItem): void {
    const key = overlayKey(item);
    if (this.items.some((existing) => overlayKey(existing) === key)) {
      return;
    }
    this.items.push(item);
    this.items.sort((a, b) => OVERLAY_PRIORITY[a.kind] - OVERLAY_PRIORITY[b.kind]);
  }

  enqueueBatch(batch: OverlayItem[]): void {
    for (const item of batch) {
      this.enqueue(item);
    }
  }

  current(): OverlayItem | null {
    return this.items.length > 0 ? this.items[0] : null;
  }

  dismiss(): OverlayItem | null {
    return this.items.shift() ?? null;
  }

  isOpen(): boolean {
    return this.items.length > 0;
  }

  size(): number {
    return this.items.length;
  }

  clear(): void {
    this.items = [];
  }
}

export interface KeydownDecision {
  handled: boolean;
  dismissOverlay?: boolean;
  cancelDialog?: boolean;
  blockGameInput: boolean;
}

/**
 * Pure modal input capture decision helper:
 * When ANY overlay or confirmation modal is open, game shortcuts (1-5, Space Adventure Again)
 * are strictly blocked. Space/Enter/Escape closes the active overlay without propagating to gameplay.
 */
export function decideModalKeydown(
  key: string,
  hasOverlay: boolean,
  hasConfirmationDialog: boolean,
): KeydownDecision {
  if (hasOverlay) {
    if (key === ' ' || key === 'Enter' || key === 'Escape') {
      return { handled: true, dismissOverlay: true, blockGameInput: true };
    }
    return { handled: false, blockGameInput: true };
  }
  if (hasConfirmationDialog) {
    if (key === 'Escape') {
      return { handled: true, cancelDialog: true, blockGameInput: true };
    }
    return { handled: false, blockGameInput: true };
  }
  return { handled: false, blockGameInput: false };
}

function getSkillTryItHint(skill: SkillDef): string {
  if (skill.type === 'combat') {
    return 'Try it: Use it in your next combat encounter!';
  }
  if (skill.type === 'buff') {
    return 'Try it: Open the [Skills] tab between fights to cast this buff!';
  }
  if (skill.unlocksCraftTrack) {
    return 'Try it: Open the [Craft] tab to mix Tier 2 & Tier 3 specialty recipes!';
  }
  return 'Try it: Passive bonus is live right now — check your updated Shopper Badge stats!';
}

function renderConfettiHtml(): string {
  const pieces = [
    { label: '25¢', cls: 'coin', left: '6%', delay: '0s' },
    { label: 'REC', cls: 'receipt', left: '16%', delay: '0.12s' },
    { label: 'TKT', cls: 'ticket', left: '26%', delay: '0.24s' },
    { label: '25¢', cls: 'coin', left: '36%', delay: '0.06s' },
    { label: 'REC', cls: 'receipt', left: '48%', delay: '0.18s' },
    { label: 'TKT', cls: 'ticket', left: '58%', delay: '0.04s' },
    { label: '25¢', cls: 'coin', left: '68%', delay: '0.22s' },
    { label: 'REC', cls: 'receipt', left: '78%', delay: '0.1s' },
    { label: 'TKT', cls: 'ticket', left: '88%', delay: '0.16s' },
  ];
  return `
    <div class="levelup-confetti" aria-hidden="true">
      ${pieces
        .map(
          (p) =>
            `<span class="confetti-piece ${p.cls}" style="left:${p.left}; animation-delay:${p.delay};">${p.label}</span>`,
        )
        .join('')}
    </div>
  `;
}

export function renderOverlayModal(
  item: OverlayItem,
  state: GameState,
  content: ContentRegistry,
  remainingAfterCurrent: number,
  confirmNewRun = false,
): string {
  const queuePill =
    remainingAfterCurrent > 0
      ? `<span class="tag teal">+${remainingAfterCurrent} more</span>`
      : '';

  if (item.kind === 'reveal_scene') {
    const reveal = content.reveal;
    const step = Math.max(0, Math.min(REVEAL_TOTAL_STEPS - 1, item.step));
    const clearedZones = Object.values(state.quests).filter(
      (q) => q.status === 'completed',
    ).length;

    let bodyHtml = '';
    let nextLabel = 'Next &rarr;';

    if (step === 0) {
      bodyHtml = `
        <div class="crt-monitor-wall">
          <div class="crt-scanline-bar">
            <span>REC &bull; OCT 17, 1997 &bull; 08:47 PM</span>
            <span>CAM 01&ndash;16 &bull; LIVE</span>
          </div>
          <div class="crt-cam-grid">
            <div class="crt-cam-tile">
              <small>CAM 01 &bull; FOUNTAIN</small>
              <strong>${escapeHtml(state.name)}</strong>
              <span>Lvl ${state.level} ${escapeHtml(formatClassName(state.playerClass))}</span>
            </div>
            <div class="crt-cam-tile">
              <small>CAM 09 &bull; ESCALATOR TOWER</small>
              <strong>${state.openedShutters.length}/5 SHUTTERS OPEN</strong>
              <span>${clearedZones} Wings Cleared &bull; Day ${state.day}</span>
            </div>
            <div class="crt-cam-tile">
              <small>CAM 16 &bull; CASE FILE</small>
              <strong>${state.caseFileEntries.length} CLUES LOGGED</strong>
              <span>TARGET AT OFFICE DOOR</span>
            </div>
          </div>
        </div>
        <div class="dialogue-box" style="margin-top:10px;">
          ${(reveal?.crtBeatLines ?? [])
            .map((line) => `<p class="dialogue-line">${escapeHtml(line)}</p>`)
            .join('')}
        </div>
      `;
      nextLabel = 'Watch the Chair Turn &rarr;';
    } else if (step === 1) {
      bodyHtml = `
        <div class="reveal-portrait-stage">
          ${renderBossRevealPortraitSvg(210)}
          <div class="reveal-nameplate">
            <span class="tag boss">UPPER MANAGEMENT</span>
            <h2 style="margin:4px 0 2px;">${escapeHtml(reveal?.villainDisplayName ?? 'The Wisher')}</h2>
            <small>Age 22 &bull; Frosted Tips &bull; Puka Shells &bull; Undefeated MK II Champ</small>
          </div>
        </div>
        <div class="dialogue-box" style="margin-top:10px;">
          ${(reveal?.backstoryLines ?? [])
            .map((line) => `<p class="dialogue-line">${escapeHtml(line)}</p>`)
            .join('')}
        </div>
      `;
      nextLabel = 'Show Him Your Case File &rarr;';
    } else if (step === 2) {
      const callbacks = state.caseFileEntries
        .map((entry) => {
          const line =
            entry.clueItemId && reveal?.clueCallbacks[entry.clueItemId]
              ? reveal.clueCallbacks[entry.clueItemId]
              : null;
          if (!line) return '';
          return `
            <div class="case-file-card" style="margin-top:6px;">
              <div class="item-row-name">
                <span class="tag el-grease">${escapeHtml(entry.title)}</span>
              </div>
              <p class="item-row-desc" style="margin-top:4px;">${escapeHtml(line)}</p>
            </div>
          `;
        })
        .filter(Boolean);

      bodyHtml = `
        <div class="reveal-clue-header">
          <span class="tag boss">CASE FILE CONFRONTATION (${state.caseFileEntries.length} CLUES)</span>
          <p style="margin:4px 0 0; font-size:12.5px;">
            He scans the receipt-paper dossier in your hand, smirking at every single item you tracked down:
          </p>
        </div>
        <div class="reveal-clues-scroll">
          ${
            callbacks.length > 0
              ? callbacks.join('')
              : `<div class="dialogue-box"><p class="dialogue-line">${escapeHtml(reveal?.clueFallbackLine ?? '')}</p></div>`
          }
        </div>
      `;
      nextLabel = 'Look Toward the Doorway &rarr;';
    } else {
      bodyHtml = `
        <div class="npc-desk-header">
          ${renderInfoDeskClerkSvg(84)}
          <div>
            <span class="tag teal">${escapeHtml(INFO_DESK_NPC.nameTag)}</span>
            <h2 style="margin:4px 0 2px;">${escapeHtml(reveal?.marleneBeatTitle ?? 'Marlene Steps In')}</h2>
            <small>Forms first, panic later.</small>
          </div>
        </div>
        ${renderDialogueLinesHtml(reveal?.marleneBeatLines ?? [])}
      `;
      nextLabel = 'Confront Him! Begin Final Battle';
    }

    const headingTitle =
      step === 0
        ? (reveal?.crtBeatTitle ?? 'MANAGEMENT OFFICE')
        : step === 1
          ? (reveal?.chairTurnBeatTitle ?? 'THE REVEAL')
          : step === 2
            ? 'EVERY CLUE CALLED BACK'
            : (reveal?.marleneBeatTitle ?? 'FINAL SHOWDOWN');

    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Management Office Reveal Scene">
        <div class="modal-card modal-card-wide reveal-modal" data-modal-content="true">
          <div class="pane-heading" style="margin-bottom:10px;">
            <span>${escapeHtml(headingTitle)}</span>
            <span class="tag boss">SCENE ${step + 1} / ${REVEAL_TOTAL_STEPS}</span>
          </div>
          ${bodyHtml}
          <div class="modal-actions">
            <button class="btn-yellow" data-action="advance-reveal">
              ${nextLabel} (<span class="kbd">Space</span> / <span class="kbd">Enter</span>)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (item.kind === 'new_monster') {
    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="New Monster Sighting" data-action="dismiss-overlay">
        <div class="modal-card" data-modal-content="true">
          <div class="pane-heading" style="margin-bottom:10px;">
            <span>MALL DIRECTORY OF HORRORS &mdash; NEW SIGHTING</span>
            ${queuePill}
          </div>
          ${renderNewMonsterCardBody(item.monsterId, content, state)}
          <div class="modal-actions">
            <button class="btn-primary" data-action="dismiss-overlay">
              Engage! (<span class="kbd">Space</span> / <span class="kbd">Enter</span>)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (item.kind === 'level_up') {
    const derived = getDerivedStats(state, content);
    const after: LevelUpStatSnapshot = item.afterStats ?? {
      maxHp: derived.maxHp,
      maxMp: derived.maxMp,
      guts: derived.effectiveStats.guts,
      edge: derived.effectiveStats.edge,
      hustle: derived.effectiveStats.hustle,
    };
    const before: LevelUpStatSnapshot = item.beforeStats ?? after;

    const statRows: Array<{ label: string; oldVal: number; newVal: number }> = [
      { label: 'Max HP', oldVal: before.maxHp, newVal: after.maxHp },
      { label: 'Max MP', oldVal: before.maxMp, newVal: after.maxMp },
      { label: 'Guts', oldVal: before.guts, newVal: after.guts },
      { label: 'Edge', oldVal: before.edge, newVal: after.edge },
      { label: 'Hustle', oldVal: before.hustle, newVal: after.hustle },
    ];

    const statGridHtml = statRows
      .map((r) => {
        const gained = r.newVal > r.oldVal;
        const delta = r.newVal - r.oldVal;
        return `
          <div class="levelup-stat-row ${gained ? 'changed' : ''}">
            <span>${r.label}</span>
            <strong>
              ${r.oldVal} &rarr; ${r.newVal}
              ${gained ? `<span class="tag teal">+${delta}</span>` : ''}
            </strong>
          </div>
        `;
      })
      .join('');

    const unlockedHtml =
      item.unlockedSkillIds.length > 0
        ? item.unlockedSkillIds
            .map((id) => {
              const sk = content.skills[id];
              if (!sk) return '';
              return `
                <div class="case-file-card" style="margin-top:10px;">
                  <div class="item-row-name">
                    <span class="tag boss">NEW SKILL</span>
                    ${escapeHtml(sk.name)}
                    ${sk.mpCost > 0 ? `<span class="tag teal">${getSkillMpCost(sk, derived.maxMp)} MP</span>` : '<span class="tag">PASSIVE</span>'}
                  </div>
                  <p class="item-row-desc"><strong>Effect:</strong> ${escapeHtml(describeSkillFormula(sk, derived))}</p>
                  <p class="item-row-desc">${escapeHtml(sk.description)}</p>
                  <p class="item-row-desc" style="margin-top:4px;"><strong>${escapeHtml(getSkillTryItHint(sk))}</strong></p>
                </div>
              `;
            })
            .join('')
        : '';

    const grantedPerks =
      item.grantedPerks ??
      getMallPerksForLevelRange(
        state.playerClass,
        item.fromLevel,
        item.toLevel,
        content,
      );

    const perksHtml =
      grantedPerks.length > 0
        ? grantedPerks
            .map((perk) => {
              const bonusText = describeModifiersPlain(perk.modifiers).join(', ');
              return `
                <div class="case-file-card" style="margin-top:10px;">
                  <div class="item-row-name">
                    <span class="tag el-grease">MALL PERK</span>
                    ${escapeHtml(perk.name)}
                    <span class="tag teal">PERMANENT</span>
                  </div>
                  <p class="item-row-desc"><strong>Permanent Bonus:</strong> ${escapeHtml(bonusText)}</p>
                  <p class="item-row-desc">${escapeHtml(perk.description)}</p>
                </div>
              `;
            })
            .join('')
        : '';

    const restoreBannerHtml =
      item.restoredFullHpMp !== false
        ? `
          <div class="levelup-restore-banner">
            <strong>Full HP &amp; MP Restored!</strong>
            <span>(${after.maxHp}/${after.maxHp} HP &bull; ${after.maxMp}/${after.maxMp} MP)</span>
          </div>
        `
        : '';

    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Level Up Celebration" data-action="dismiss-overlay">
        <div class="modal-card levelup-modal" data-modal-content="true">
          ${renderConfettiHtml()}
          <div class="pane-heading" style="margin-bottom:8px;">
            <span>PROMOTION AT ANCHOR STORE</span>
            ${queuePill}
          </div>
          <div class="levelup-hero-banner">
            ${renderLevelUpBurstSvg()}
            <div class="hero-celebrate">
              ${renderHeroSvg({
                playerClass: state.playerClass,
                equipment: state.equipment,
                content,
                size: 112,
              })}
            </div>
            <h2 style="margin:4px 0 0;">Level ${item.fromLevel} &rarr; Level ${item.toLevel}!</h2>
            <small class="levelup-subtitle">Growth since start of Level ${item.fromLevel}</small>
          </div>
          <div class="levelup-stat-grid">
            ${statGridHtml}
          </div>
          ${restoreBannerHtml}
          ${unlockedHtml}
          ${perksHtml}
          <div class="modal-actions levelup-actions">
            <button class="btn-small" data-action="toggle-mute">
              ${state.muted ? 'Sound: MUTED' : 'Sound: ON'}
            </button>
            <button class="btn-yellow" data-action="dismiss-overlay">
              Awesome! (<span class="kbd">Space</span> / <span class="kbd">Enter</span>)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (item.kind === 'quest_turn_in') {
    const q = content.quests[item.questId];
    const story = q?.story;
    const dialogueHtml = story?.turnInLines
      ? renderDialogueLinesHtml(story.turnInLines)
      : `<p style="margin:0 0 6px;">${escapeHtml(q?.completionText ?? '')}</p>`;
    const clueHtml = q?.clue
      ? `
        <div class="case-file-card" style="margin-top:10px;">
          <div class="item-row-name">
            <span class="tag boss">CLUE FILED</span>
            ${escapeHtml(q.clue.title)}
          </div>
          <p class="item-row-desc">${escapeHtml(q.clue.summary)}</p>
        </div>
      `
      : '';

    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Quest Turn-In" data-action="dismiss-overlay">
        <div class="modal-card" data-modal-content="true">
          <div class="pane-heading" style="margin-bottom:10px;">
            <span>INFO DESK TURN-IN &mdash; QUEST COMPLETE</span>
            ${queuePill}
          </div>
          <div class="npc-desk-header">
            ${renderInfoDeskClerkSvg(76)}
            <div>
              <span class="tag el-grease">${escapeHtml(INFO_DESK_NPC.nameTag)}</span>
              <h2 style="margin:4px 0 2px;">${escapeHtml(q?.name ?? item.questId)}</h2>
              ${
                story
                  ? `<small><strong>Helped:</strong> ${escapeHtml(story.npcName)} (${escapeHtml(story.npcRole)})</small>`
                  : ''
              }
            </div>
          </div>
          ${dialogueHtml}
          ${clueHtml}
          <div class="modal-actions">
            <button class="btn-primary" data-action="dismiss-overlay">
              File Report (<span class="kbd">Space</span> / <span class="kbd">Enter</span>)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (item.kind === 'quest_offer') {
    const q = content.quests[item.questId];
    const story = q?.story;
    const dialogueHtml = story?.offerLines
      ? renderDialogueLinesHtml(story.offerLines)
      : `<p style="margin:0 0 6px;">${escapeHtml(q?.description ?? '')}</p>`;

    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="New Info Desk Assignment" data-action="dismiss-overlay">
        <div class="modal-card" data-modal-content="true">
          <div class="pane-heading" style="margin-bottom:10px;">
            <span>INFO DESK ASSIGNMENT</span>
            ${queuePill}
          </div>
          <div class="npc-desk-header">
            ${renderInfoDeskClerkSvg(76)}
            <div>
              <span class="tag teal">${escapeHtml(INFO_DESK_NPC.nameTag)}</span>
              <h2 style="margin:4px 0 2px;">${escapeHtml(q?.name ?? item.questId)}</h2>
              ${
                story
                  ? `<small><strong>Needs Help:</strong> ${escapeHtml(story.npcName)} &mdash; ${escapeHtml(story.npcRole)}</small>`
                  : ''
              }
            </div>
          </div>
          ${dialogueHtml}
          <div class="modal-actions">
            <button class="btn-yellow" data-action="dismiss-overlay">
              On It! (<span class="kbd">Space</span> / <span class="kbd">Enter</span>)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // campaign_complete
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Campaign Complete" data-action="dismiss-overlay">
      <div class="modal-card modal-card-wide" data-modal-content="true">
        ${renderCampaignEndScreen(state, content, confirmNewRun)}
      </div>
    </div>
  `;
}

/**
 * Returns true if a buff's description is purely a stat-modifier list (e.g. "+10 Initiative"
 * or "+3 Guts, +1 Grease Resistance") that would repeat describeModifiersPlain(buff.modifiers).
 */
function isStatListDescription(description: string): boolean {
  const trimmed = description.trim();
  if (!trimmed) return true;
  const clauses = trimmed
    .split(/[,•;]/)
    .map((c) => c.trim())
    .filter(Boolean);
  return clauses.length > 0 && clauses.every((c) => /^[+-]\d+%?\s+/.test(c));
}

/**
 * Renders a lightweight tap-dismissable detail popover for Buffs, Combat Skills, and Combat Items.
 */
export function renderInfoPopover(
  popover: InfoPopover,
  state: GameState,
  content: ContentRegistry,
): string {
  const derived = getDerivedStats(state, content);

  if (popover.kind === 'buff') {
    const buff = state.buffs.find((b) => b.id === popover.buffId);
    if (!buff) return '';
    const effects = describeModifiersPlain(buff.modifiers);
    const hasModifierText = effects.length > 0;
    const primaryEffectsText = hasModifierText
      ? effects.join(', ')
      : buff.description;
    const showFlavorNote =
      hasModifierText &&
      Boolean(buff.description.trim()) &&
      !isStatListDescription(buff.description);
    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Buff Details" data-action="dismiss-popover">
        <div class="modal-card popover-card" data-modal-content="true">
          <div class="pane-heading" style="margin-bottom:8px;">
            <span>ACTIVE BUFF DETAILS</span>
            <span class="tag teal">${buff.remainingMinutes} Min left</span>
          </div>
          <h3 style="margin:4px 0 6px;">${escapeHtml(buff.name)}</h3>
          <div class="case-file-card" style="margin-bottom:8px;">
            <strong>Active Effects:</strong> ${escapeHtml(primaryEffectsText)}
          </div>
          ${showFlavorNote ? `<p style="margin:0; font-size:13px;">${escapeHtml(buff.description)}</p>` : ''}
          <div class="modal-actions">
            <button class="btn-primary" data-action="dismiss-popover">
              Close (<span class="kbd">Space</span> / <span class="kbd">Esc</span>)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (popover.kind === 'skill') {
    const sk = content.skills[popover.skillId];
    if (!sk) return '';
    const learned = state.learnedSkillIds.includes(sk.id);
    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Skill Details" data-action="dismiss-popover">
        <div class="modal-card popover-card" data-modal-content="true">
          <div class="pane-heading" style="margin-bottom:8px;">
            <span>SKILL REFERENCE</span>
            <span class="tag ${sk.mpCost > 0 ? 'teal' : ''}">${sk.mpCost > 0 ? `${getSkillMpCost(sk, derived.maxMp)} MP` : 'PASSIVE'}</span>
          </div>
          <h3 style="margin:4px 0 6px;">${escapeHtml(sk.name)} <span class="tag">Lvl ${sk.unlockLevel}</span></h3>
          <div class="case-file-card" style="margin-bottom:8px;">
            <strong>Formula:</strong> ${escapeHtml(describeSkillFormula(sk, derived))}
          </div>
          <p style="margin:0 0 6px; font-size:13px;">${escapeHtml(sk.description)}</p>
          ${!learned ? `<p style="margin:0; font-size:12px;"><em>Unlocks automatically at Level ${sk.unlockLevel}.</em></p>` : ''}
          <div class="modal-actions">
            <button class="btn-primary" data-action="dismiss-popover">
              Close (<span class="kbd">Space</span> / <span class="kbd">Esc</span>)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  const item = content.items[popover.itemId];
  if (!item) return '';
  const effectText = item.combatEffect
    ? describeCombatItemOneLiner(item)
    : item.description;
  const qty = state.inventory[item.id] ?? 0;
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Combat Item Details" data-action="dismiss-popover">
      <div class="modal-card popover-card" data-modal-content="true">
        <div class="pane-heading" style="margin-bottom:8px;">
          <span>COMBAT ITEM DETAILS</span>
          <span class="tag">Owned: ${qty}</span>
        </div>
        <h3 style="margin:4px 0 6px;">${escapeHtml(item.name)}</h3>
        <div class="case-file-card" style="margin-bottom:8px;">
          <strong>Combat Effect:</strong> ${escapeHtml(effectText)}
        </div>
        <p style="margin:0; font-size:13px;">${escapeHtml(item.description)}</p>
        <div class="modal-actions">
          <button class="btn-primary" data-action="dismiss-popover">
            Close (<span class="kbd">Space</span> / <span class="kbd">Esc</span>)
          </button>
        </div>
      </div>
    </div>
  `;
}
