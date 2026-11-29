import type { ContentRegistry } from '../content/types';
import { checkBossRequirement, type GameState } from '../engine/index';
import { escapeHtml, formatElementLabel, formatModifiersSummary } from './helpers';

export function renderRightPane(
  state: GameState,
  content: ContentRegistry,
  devMode = false,
): string {
  // Active Quest section
  const activeQuestStates = Object.values(state.quests).filter(
    (q) => q.status === 'active',
  );
  let questHtml = '';
  if (state.quests.dethrone_the_wisher?.status === 'completed') {
    questHtml = `
      <div class="toast-banner teal" style="margin:0;">
        <strong>CLOSING TIME!</strong><br/>
        All 10 wings cleared! Check the <strong>[Info Desk]</strong> tab to re-read the epilogue.
      </div>
    `;
  } else if (activeQuestStates.length > 0) {
    questHtml = activeQuestStates
      .map((qs) => {
        const def = content.quests[qs.questId];
        if (!def) return '';
        const prep = checkBossRequirement(state, def, content);
        const bossReady =
          Boolean(def.bossMonsterId) &&
          qs.progress >= def.targetProgress &&
          !qs.bossDefeated &&
          prep.met;
        const prepLines: string[] = [];
        if (def.bossRequirement) {
          if (prep.itemProgress) {
            const kName = content.items[prep.itemProgress.itemId]?.name ?? prep.itemProgress.itemId;
            prepLines.push(`${kName}: ${prep.itemProgress.have}/${prep.itemProgress.need}`);
          }
          if (def.bossRequirement.minResistance) {
            const el = def.bossRequirement.minResistance.element;
            const need = def.bossRequirement.minResistance.amount;
            const have = prep.missingResistance ? prep.missingResistance.have : need;
            prepLines.push(`${formatElementLabel(el)} Res: ${Math.min(have, need)}/${need}`);
          }
        }
        if (def.requiresAllShutters) {
          const allEls = ['grease', 'ac', 'static', 'perfume', 'cringe'] as const;
          const shutterPills = allEls
            .map((el) => {
              const open = state.openedShutters.includes(el);
              return `${formatElementLabel(el)} ${open ? '✓' : '○'}`;
            })
            .join(' • ');
          return `
            <div style="margin-bottom:6px;">
              <div><strong>${escapeHtml(def.name)}</strong></div>
              <div>Shutters: <strong>${state.openedShutters.length}/5</strong></div>
              <div><small>${escapeHtml(shutterPills)}</small></div>
            </div>
          `;
        }
        return `
          <div style="margin-bottom:6px;">
            <div><strong>${escapeHtml(def.name)}</strong></div>
            <div>Step 1 (Hazards): <strong>${qs.progress}/${def.targetProgress}</strong></div>
            ${
              prepLines.length > 0
                ? `<div><small>Step 2 (Prep): ${escapeHtml(prepLines.join(' • '))}</small></div>`
                : ''
            }
            ${
              bossReady
                ? `<div class="tag boss" style="margin-top:4px;">STEP 3: BOSS READY IN ZONE!</div>`
                : ''
            }
          </div>
        `;
      })
      .join('');
  } else {
    questHtml = `
      <div><em>No active quest.</em><br/>Visit the <strong>[Info Desk]</strong> tab for your next mall assignment!</div>
    `;
  }

  // Recent Drops section
  const recentDrops = state.log
    .filter((entry) => entry.kind === 'loot')
    .slice(-5)
    .reverse();

  const dropsHtml =
    recentDrops.length > 0
      ? `<ul class="pa-log-list">${recentDrops
          .map((d) => `<li class="log-loot">&bull; ${escapeHtml(d.message)}</li>`)
          .join('')}</ul>`
      : `<div><small>No loot yet. Go shake down a pigeon.</small></div>`;

  // Active Buffs section (inline plain-text effects + tap popover for phone legibility)
  const buffsHtml =
    state.buffs.length > 0
      ? state.buffs
          .map((b) => {
            const mods = formatModifiersSummary(b.modifiers).join(', ');
            const effectLine = mods || b.description;
            return `
              <button
                type="button"
                class="buff-row buff-btn"
                data-action="inspect-buff"
                data-buff-id="${escapeHtml(b.id)}"
                aria-label="Inspect buff ${escapeHtml(b.name)}"
              >
                <span class="buff-text">
                  <strong>${escapeHtml(b.name)}:</strong> ${escapeHtml(effectLine)}
                </span>
                <span class="buff-duration">${b.remainingMinutes}m</span>
              </button>
            `;
          })
          .join('')
      : `<div><small>No active buffs.</small></div>`;

  // Mall PA Log (latest 20 entries, newest on top)
  const paEntries = state.log.slice(-20).reverse();
  const paHtml =
    paEntries.length > 0
      ? `<ul class="pa-log-list">${paEntries
          .map(
            (e) =>
              `<li class="log-${e.kind}">[D${e.day}] ${escapeHtml(e.message)}</li>`,
          )
          .join('')}</ul>`
      : `<div><small>Smooth jazz plays softly...</small></div>`;

  return `
    <aside class="pane pane-right" aria-label="Mall PA and Log">
      <div class="pane-heading">
        <span>Mall PA &amp; Log</span>
        <span>97.7 FM</span>
      </div>

      <div class="right-section">
        <div class="section-subhead" style="margin-top:0;">Active Quest</div>
        ${questHtml}
      </div>

      <div class="right-section">
        <div class="section-subhead" style="margin-top:0;">Active Buffs</div>
        ${buffsHtml}
      </div>

      <div class="right-section">
        <div class="section-subhead" style="margin-top:0;">Recent Drops</div>
        ${dropsHtml}
      </div>

      <div class="right-section">
        <div class="section-subhead" style="margin-top:0;">PA Announcements</div>
        ${paHtml}
      </div>

      <div class="right-section">
        <button
          class="btn-yellow"
          style="width:100%;"
          data-action="rollover"
          title="Resets Minutes to 40, clears Stomach/Liver/Jitters & 86'd, restores full HP/MP"
        >
          [Dev: Next Day &gt;&gt;]
        </button>
        ${
          devMode
            ? `
          <button
            class="btn-primary"
            style="width:100%; margin-top:6px;"
            data-action="dev-jump-zone-7"
            title="Dev-only (?dev=1 Jump a): load Level 6 at the start of Zone 7 (Novelty Wing)"
          >
            [Dev: Jump to Zone 7 (L6)]
          </button>
          <button
            class="btn-yellow"
            style="width:100%; margin-top:6px;"
            data-action="dev-jump-office"
            title="Dev-only (?dev=1 Jump b): load Level 10 with all 5 shutters open, outside Management Office"
          >
            [Dev: Jump to Office (L10)]
          </button>
          <button
            class="btn-small"
            style="width:100%; margin-top:6px;"
            data-action="dev-jump-late-game"
            title="Dev-only (?dev=1): load a Level 6 save ready to spawn The Lockbox Thermostat Warden"
          >
            [Dev: Jump to L6 Warden]
          </button>
        `
            : ''
        }
      </div>
    </aside>
  `;
}
