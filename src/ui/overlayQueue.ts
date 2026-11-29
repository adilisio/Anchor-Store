import { INFO_DESK_NPC } from '../content/index';
import type { ContentRegistry, DialogueLine } from '../content/types';
import type { GameState } from '../engine/index';
import { renderInfoDeskClerkSvg } from './art/npcSvg';
import { escapeHtml } from './helpers';
import {
  renderCampaignEndScreen,
  renderNewMonsterCardBody,
} from './renderCenter';

export type OverlayItem =
  | {
      kind: 'new_monster';
      monsterId: string;
    }
  | {
      kind: 'level_up';
      fromLevel: number;
      toLevel: number;
      unlockedSkillIds: string[];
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
  new_monster: 10,
  level_up: 20,
  quest_turn_in: 30,
  quest_offer: 35,
  campaign_complete: 40,
};

function overlayKey(item: OverlayItem): string {
  switch (item.kind) {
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

export function renderOverlayModal(
  item: OverlayItem,
  state: GameState,
  content: ContentRegistry,
  remainingAfterCurrent: number,
): string {
  const queuePill =
    remainingAfterCurrent > 0
      ? `<span class="tag teal">+${remainingAfterCurrent} more</span>`
      : '';

  if (item.kind === 'new_monster') {
    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="New Monster Sighting" data-action="dismiss-overlay">
        <div class="modal-card" data-modal-content="true">
          <div class="pane-heading" style="margin-bottom:10px;">
            <span>MALL DIRECTORY OF HORRORS &mdash; NEW SIGHTING</span>
            ${queuePill}
          </div>
          ${renderNewMonsterCardBody(item.monsterId, content)}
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
    const unlockedHtml =
      item.unlockedSkillIds.length > 0
        ? item.unlockedSkillIds
            .map((id) => {
              const sk = content.skills[id];
              if (!sk) return '';
              return `
                <div class="case-file-card" style="margin-top:8px;">
                  <div class="item-row-name">
                    New Skill: ${escapeHtml(sk.name)}
                    ${sk.mpCost > 0 ? `<span class="tag teal">${sk.mpCost} MP</span>` : '<span class="tag">PASSIVE</span>'}
                  </div>
                  <p class="item-row-desc">${escapeHtml(sk.description)}</p>
                </div>
              `;
            })
            .join('')
        : '';

    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Level Up" data-action="dismiss-overlay">
        <div class="modal-card" data-modal-content="true">
          <div class="pane-heading" style="margin-bottom:10px;">
            <span>LEVEL UP!</span>
            ${queuePill}
          </div>
          <h2 style="margin:4px 0 8px;">Level ${item.fromLevel} &rarr; Level ${item.toLevel}!</h2>
          <p style="margin:0 0 8px;">
            Your stats, Max HP, and Max MP have grown. You're getting harder to trap in 1997.
          </p>
          ${unlockedHtml}
          <div class="modal-actions">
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
        ${renderCampaignEndScreen(state, content)}
      </div>
    </div>
  `;
}
