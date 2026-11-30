import { INFO_DESK_NPC } from '../content/index';
import type {
  ContentRegistry,
  EquipmentSlot,
  ItemDef,
} from '../content/types';
import {
  canAdventure,
  canConsumeItem,
  canRestAtFountain,
  checkBossRequirement,
  checkNonCombatChoiceRequirement,
  describeCombatItemOneLiner,
  describeModifiersPlain,
  describeSkillFormula,
  describeSkillOneLiner,
  getDerivedStats,
  getEffectiveMonsterAttack,
  getEffectiveMonsterDefense,
  getMonsterPracticalHint,
  getOrganCaps,
  getSkillMpCost,
  isCriticallyLowHp,
  listRecipesWithStatus,
  type CombatOutcome,
  type GameState,
} from '../engine/index';
import { renderHeroSvg } from './art/heroSvg';
import { renderMonsterSvg, renderZoneIconSvg } from './art/monstersSvg';
import { renderInfoDeskClerkSvg } from './art/npcSvg';
import { renderItemIconFor, renderItemIconSvg, type ItemIconKind } from './art/itemIcons';
import {
  escapeHtml,
  formatClassName,
  formatElementLabel,
  formatMinutesRange,
  formatModifiersSummary,
} from './helpers';

export type MainTab =
  | 'directory'
  | 'inventory'
  | 'skills'
  | 'craft'
  | 'infodesk'
  | 'shop';

export interface ResolutionRewards {
  quarters: number;
  xp: number;
  xpStatLabel: string;
  items: { itemId: string; qty: number }[];
}

export interface ResolutionBanner {
  kind: CombatOutcome | 'noncombat';
  zoneId: string;
  title: string;
  messages: string[];
  /** Optional presentation extras (UI-only; absent after a reload mid-fight). */
  monsterId?: string;
  rewards?: ResolutionRewards;
}

function renderRewardChips(rewards: ResolutionRewards | undefined, content: ContentRegistry): string {
  if (!rewards) return '';
  const chips: string[] = [];
  if (rewards.xp > 0) {
    chips.push(`<span class="reward-chip xp">+${rewards.xp} ${escapeHtml(rewards.xpStatLabel)} XP</span>`);
  }
  if (rewards.quarters > 0) {
    chips.push(`<span class="reward-chip quarters">+${rewards.quarters}Q</span>`);
  }
  for (const { itemId, qty } of rewards.items) {
    const item = content.items[itemId];
    if (!item) continue;
    chips.push(
      `<span class="reward-chip item">${renderItemIconFor(item, 20)}${escapeHtml(item.name)}${qty > 1 ? ` x${qty}` : ''}</span>`,
    );
  }
  return chips.length > 0 ? `<div class="reward-chips" aria-label="Rewards">${chips.join('')}</div>` : '';
}

export interface CenterViewProps {
  state: GameState;
  content: ContentRegistry;
  activeTab: MainTab;
  lastZoneId: string;
  toast: { text: string; tone: 'info' | 'error' | 'teal' } | null;
  combatItemTrayOpen: boolean;
  pendingOverdrinkItemId: string | null;
  lastResolution: ResolutionBanner | null;
  showCampaignEndScreen: boolean;
}

const SLOT_LABELS: Record<EquipmentSlot, string> = {
  hat: 'Hat',
  weapon: 'Weapon',
  offhand: 'Off-Hand',
  shirt: 'Shirt',
  pants: 'Pants',
  acc1: 'Accessory 1',
  acc2: 'Accessory 2',
  acc3: 'Accessory 3',
};

function renderNavTabs(activeTab: MainTab, inEncounter: boolean): string {
  const tabs: Array<{ id: MainTab; label: string }> = [
    { id: 'directory', label: 'Directory' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'skills', label: 'Skills' },
    { id: 'craft', label: 'Craft' },
    { id: 'infodesk', label: 'Info Desk' },
    { id: 'shop', label: 'Kiosk Shop' },
  ];

  return `
    <nav class="nav-tabs" aria-label="Mall Views">
      ${tabs
        .map(
          (t) => `
        <button
          class="nav-tab ${!inEncounter && activeTab === t.id ? 'active' : ''}"
          data-action="switch-tab"
          data-tab="${t.id}"
          ${inEncounter ? 'disabled' : ''}
        >
          ${t.label}
        </button>
      `,
        )
        .join('')}
    </nav>
  `;
}

/** Final-boss phase thresholds as % of max HP (mirrors engine FINAL_BOSS_PHASE2/3_RATIO). */
const FINAL_BOSS_PHASE_TICKS = [67, 34] as const;

/**
 * Tags a combat-log line for color-coding: your actions (teal rule), enemy hits on you
 * (magenta rule), crits/heavy hits (bold highlight), and phase/element announcements.
 * Purely presentational; falls back to no class.
 */
export function classifyCombatLogLine(line: string): string {
  const classes: string[] = [];
  if (/CRIT!|HEAVY HIT|SURGE OVERDRIVE|MK II Combo/i.test(line)) classes.push('log-crit');
  if (/^(Encountered|Element Shift|PHASE|Buff expired)/i.test(line) || /\bPHASE \d/.test(line)) {
    classes.push('log-sys');
  } else if (/^(You |Restored |Gained buff|Overkill)/.test(line)) {
    classes.push('log-you');
  } else if (/\byou(r)?\b/i.test(line)) {
    classes.push('log-foe');
  } else if (/is (Stunned|Blinded|Cited|Marked)|Defense drops|Bleed damage|zaps |hits .+ for \d+/.test(line)) {
    classes.push('log-you');
  } else if (/\d+( \([a-z/]+\))? damage!/i.test(line)) {
    // Remaining damage lines are enemy attack flavor text that doesn't say "you".
    classes.push('log-foe');
  }
  return classes.join(' ');
}

function renderCombatView(props: CenterViewProps): string {
  const { state, content, combatItemTrayOpen } = props;
  const combat = state.activeCombat!;
  const enemy = combat.enemy;
  const derived = getDerivedStats(state, content);
  const zone = content.zones[combat.zoneId];
  const monsterDef = content.monsters[enemy.monsterId];
  const hpPct = Math.max(0, Math.min(100, Math.round((enemy.hp / enemy.maxHp) * 100)));
  const heroHpPct = Math.max(0, Math.min(100, Math.round((state.hp / Math.max(1, derived.maxHp)) * 100)));
  const heroMpPct = Math.max(0, Math.min(100, Math.round((state.mp / Math.max(1, derived.maxMp)) * 100)));

  // Active combat skills learned by player
  const combatSkills = state.learnedSkillIds
    .map((id) => content.skills[id])
    .filter((s) => s && s.type === 'combat' && s.combat);

  const statusChips: string[] = [];
  if (enemy.stunTurns > 0) statusChips.push(`<span class="tag boss">STUNNED (${enemy.stunTurns}t)</span>`);
  if (enemy.cited) statusChips.push(`<span class="tag el-grease">CITED (-25% ATK/DEF)</span>`);
  if (enemy.blindTurns > 0) statusChips.push(`<span class="tag el-static">BLIND (-20% HIT, ${enemy.blindTurns}t)</span>`);
  if (enemy.marked) statusChips.push(`<span class="tag el-perfume">MARKED (+50% NEXT)</span>`);
  if (enemy.bleed) statusChips.push(`<span class="tag el-cringe">BLEED (${enemy.bleed.damagePerTurn}/t, ${enemy.bleed.turnsRemaining}t)</span>`);
  if (enemy.defShredPct > 0) statusChips.push(`<span class="tag teal">-${enemy.defShredPct}% DEF</span>`);

  const combatItems = Object.entries(state.inventory)
    .filter(([id, qty]) => qty > 0 && content.items[id]?.combatEffect)
    .map(([id, qty]) => ({ item: content.items[id], qty }));

  const itemTrayHtml = combatItemTrayOpen
    ? `
      <div class="combat-item-tray">
        <strong>Combat Items:</strong>
        ${
          combatItems.length > 0
            ? combatItems
                .map(({ item, qty }) => {
                  const summary = describeCombatItemOneLiner(item);
                  return `
                    <div class="combat-item-group">
                      <button class="btn-small btn-yellow combat-item-use-btn" data-action="combat-item" data-item-id="${item.id}">
                        <span><strong>${escapeHtml(item.name)}</strong> (x${qty})</span>
                        ${summary ? `<small class="btn-subline">${escapeHtml(summary)}</small>` : ''}
                      </button>
                      <button
                        type="button"
                        class="btn-small info-icon-btn"
                        data-action="inspect-item"
                        data-item-id="${item.id}"
                        aria-label="Inspect ${escapeHtml(item.name)}"
                        title="Full item details"
                      >&#9432;</button>
                    </div>
                  `;
                })
                .join('')
            : `<span><em>No combat items in your pockets.</em></span>`
        }
      </div>
    `
    : '';

  const skillKeyMap = ['2', '3', '6', '7'];
  const skillButtonsHtml = combatSkills
    .map((skill, idx) => {
      const keyNum = skillKeyMap[idx] ?? String(idx + 2);
      const effectiveCost = getSkillMpCost(skill, derived.maxMp);
      const canAfford = state.mp >= effectiveCost;
      const oneLiner = describeSkillOneLiner(skill);
      return `
        <div class="combat-skill-group">
          <button
            class="btn-primary combat-skill-btn"
            data-action="combat-skill"
            data-skill-id="${skill.id}"
            ${canAfford ? '' : 'disabled'}
          >
            <span><span class="kbd">${keyNum}</span> ${escapeHtml(skill.name)} (${effectiveCost} MP)</span>
            <small class="btn-subline">${escapeHtml(oneLiner)}</small>
          </button>
          <button
            type="button"
            class="info-icon-btn"
            data-action="inspect-skill"
            data-skill-id="${skill.id}"
            aria-label="Inspect ${escapeHtml(skill.name)}"
            title="Full skill formula &amp; description"
          >&#9432;</button>
        </div>
      `;
    })
    .join('');

  const compactBanner = combat.round > 1;
  const newMonsterBannerHtml =
    combat.isNewMonster && monsterDef && compactBanner
      ? `
        <div class="new-monster-banner compact" data-new-monster="${monsterDef.id}">
          <span class="tag boss">NEW!</span>
          <span class="new-monster-hint"><strong>Tip:</strong> ${escapeHtml(getMonsterPracticalHint(monsterDef))}</span>
        </div>
      `
      : combat.isNewMonster && monsterDef
      ? `
        <div class="new-monster-banner" data-new-monster="${monsterDef.id}">
          <div class="new-monster-banner-head">
            <span class="tag boss">NEW!</span>
            <strong>${escapeHtml(enemy.name)}</strong>
            <span class="tag el-${enemy.element}">${formatElementLabel(enemy.element)}</span>
          </div>
          <p class="new-monster-desc">${escapeHtml(monsterDef.description)}</p>
          <p class="new-monster-hint"><strong>Tip:</strong> ${escapeHtml(getMonsterPracticalHint(monsterDef))}</p>
        </div>
      `
      : '';

  const phaseBannerHtml = enemy.isFinalBoss
    ? `
      <div class="final-boss-phase-bar">
        <span class="tag boss">${escapeHtml(content.reveal?.phaseNames[enemy.bossPhase ?? 1] ?? `Phase ${enemy.bossPhase ?? 1}`)}</span>
        <span class="tag el-${enemy.element}">Active Element: ${formatElementLabel(enemy.element)}</span>
        ${enemy.cannotRun ? '<span class="tag el-perfume">RUN LOCKED</span>' : ''}
      </div>
      ${
        enemy.bossTelegraphing
          ? `<div class="toast-banner error final-boss-telegraph"><strong>TELEGRAPHED MK II COMBO INCOMING NEXT ROUND!</strong> Stun cancels it &bull; Cited (-25% ATK) or healing blunts it!</div>`
          : ''
      }
    `
    : '';

  return `
    <div class="combat-header">
      <span>${escapeHtml(zone?.name ?? combat.zoneId)} &mdash; Round ${combat.round}</span>
      <span>
        ${enemy.isBoss ? '<span class="tag boss">BOSS</span> ' : ''}
        <span class="tag el-${enemy.element}">${formatElementLabel(enemy.element)}</span>
      </span>
    </div>
    ${phaseBannerHtml}
    ${newMonsterBannerHtml}

    <div class="combat-stage">
      <div class="combatant-box hero" data-combatant="hero">
        ${renderHeroSvg({
          playerClass: state.playerClass,
          equipment: state.equipment,
          content,
          size: 130,
          beatenUp: state.beatenUp,
        })}
        <strong>${escapeHtml(state.name)}</strong>
        <div class="combat-meter" aria-label="Your HP">
          <span class="combat-meter-label">HP</span>
          <div class="bar-track"><div class="bar-fill hp ${heroHpPct <= 25 ? 'low' : ''}" style="width:${heroHpPct}%"></div></div>
        </div>
        <div class="combat-meter" aria-label="Your MP">
          <span class="combat-meter-label">MP</span>
          <div class="bar-track"><div class="bar-fill mp" style="width:${heroMpPct}%"></div></div>
        </div>
        <small>HP ${state.hp}/${derived.maxHp} &bull; MP ${state.mp}/${derived.maxMp}</small>
      </div>

      <div class="vs-badge">VS</div>

      <div class="combatant-box foe" data-combatant="foe">
        ${renderMonsterSvg(monsterDef?.visualKey ?? 'pigeon', enemy.name, 136, enemy.isBoss)}
        <strong>${escapeHtml(enemy.name)}</strong>
        <div class="bar-track enemy-hp-track ${enemy.isFinalBoss ? 'has-phases' : ''}">
          <div class="bar-fill hp ${hpPct <= 25 ? 'low' : ''}" style="width:${hpPct}%"></div>
          ${
            enemy.isFinalBoss
              ? `<span class="phase-tick" style="left:${FINAL_BOSS_PHASE_TICKS[0]}%" title="Phase 2 starts here"></span>
                 <span class="phase-tick" style="left:${FINAL_BOSS_PHASE_TICKS[1]}%" title="Phase 3 starts here"></span>`
              : ''
          }
        </div>
        <small>HP ${enemy.hp}/${enemy.maxHp} &bull; ATK ${getEffectiveMonsterAttack(enemy)} / DEF ${getEffectiveMonsterDefense(enemy)}</small>
        <div class="status-chips">${statusChips.join('')}</div>
      </div>
    </div>

    <div class="combat-log-box" id="combat-log-box">
      ${combat.log
        .slice(-10)
        .map((line) => `<p class="${classifyCombatLogLine(line)}">${escapeHtml(line)}</p>`)
        .join('')}
    </div>

    <div class="combat-dock">
    ${itemTrayHtml}
    <div class="combat-actions">
      <button class="btn-yellow" data-action="combat-attack">
        <span class="kbd">1</span> Attack
      </button>
      ${skillButtonsHtml}
      <button data-action="toggle-combat-items">
        <span class="kbd">4</span> Item (${combatItems.reduce((sum, x) => sum + x.qty, 0)})
      </button>
      <button
        class="btn-danger"
        data-action="combat-run"
        ${enemy.cannotRun ? 'disabled title="You cannot Run Away from the Management Office!"' : ''}
      >
        <span class="kbd">5</span> ${enemy.cannotRun ? 'Run Locked' : 'Run Away'}
      </button>
    </div>
    </div>
  `;
}

function renderNonCombatView(props: CenterViewProps): string {
  const { state, content } = props;
  const active = state.activeNonCombat!;
  const nc = content.nonCombats[active.nonCombatId];
  const zone = content.zones[active.zoneId];

  // Dedicated high-clarity Level 5 Service Corridor Organ Upgrade screen
  if (nc.choices.some((c) => Boolean(c.success.organUpgrade))) {
    const caps = getOrganCaps(state);
    const upgradeCards = nc.choices
      .map((choice) => {
        const upg = choice.success.organUpgrade!;
        const curCap = caps[upg.track];
        const nextCap = curCap + upg.bonus;
        const trackTitle =
          upg.track === 'stomach'
            ? 'Stomach (Food)'
            : upg.track === 'liver'
              ? 'Liver (Booze)'
              : 'Jitters (Buzz)';
        const badgeClass =
          upg.track === 'liver'
            ? 'el-perfume'
            : upg.track === 'jitters'
              ? 'teal'
              : 'el-grease';
        return `
          <div class="organ-upgrade-card">
            <div>
              <span class="tag ${badgeClass}">${trackTitle}</span>
              <h3 style="margin-top:6px;">${escapeHtml(upg.label)}</h3>
              <p style="font-size:12px; margin:6px 0;">
                Permanent for this run:<br/>
                <strong>+${upg.bonus} Max ${upg.track.toUpperCase()}</strong> (${curCap} &rarr; ${nextCap})
              </p>
              <p style="font-size:11.5px; margin:0;">${escapeHtml(choice.success.description)}</p>
            </div>
            <button class="btn-primary" data-action="nc-choice" data-choice-id="${choice.id}">
              Choose ${escapeHtml(upg.label)}
            </button>
          </div>
        `;
      })
      .join('');

    return `
      <div class="encounter-panel victory">
        <div class="pane-heading">
          <span>${escapeHtml(zone?.name ?? active.zoneId)} &mdash; LEVEL 5 SIDE QUEST</span>
          <span class="tag boss">ONE-TIME CHOICE</span>
        </div>
        <h2 style="margin:6px 0 8px;">${escapeHtml(nc.title)}</h2>
        <p style="margin:0 0 8px;">${escapeHtml(nc.description)}</p>
        <div class="toast-banner" style="margin-bottom:8px;">
          Pick <strong>exactly ONE</strong> contraband organ upgrade for the rest of this run!
        </div>
        <div class="organ-upgrade-grid">
          ${upgradeCards}
        </div>
      </div>
    `;
  }

  const choicesHtml = nc.choices
    .map((choice) => {
      const req = checkNonCombatChoiceRequirement(state, choice, content);
      const reqNote = !req.allowed && req.reason
        ? ` <span class="tag el-perfume">${escapeHtml(req.reason)}</span>`
        : choice.requiredResistance || choice.requiredItemId
          ? ` <span class="tag teal">READY</span>`
          : '';
      return `
        <button
          class="choice-btn"
          data-action="nc-choice"
          data-choice-id="${choice.id}"
          ${req.allowed ? '' : 'disabled'}
        >
          &rarr; ${escapeHtml(choice.label)}${reqNote}
        </button>
      `;
    })
    .join('');

  return `
    <div class="encounter-panel">
      <div class="pane-heading">
        <span>${escapeHtml(zone?.name ?? active.zoneId)}</span>
        <span class="tag teal">NON-COMBAT</span>
      </div>
      <h2 style="margin:6px 0 8px;">${escapeHtml(nc.title)}</h2>
      <p style="margin:0 0 10px;">${escapeHtml(nc.description)}</p>
      <div class="choice-list">
        ${choicesHtml}
      </div>
    </div>
  `;
}

export function renderCampaignEndScreen(
  state: GameState,
  content: ContentRegistry,
  confirmNewRun = false,
): string {
  const comp = state.activeCompanionId
    ? state.companions[state.activeCompanionId]
    : null;
  const compName = state.activeCompanionId
    ? content.companions[state.activeCompanionId]?.name ?? 'Companion'
    : 'None';
  const upgradeLabel =
    state.organUpgradeChosen === 'stomach'
      ? 'Stretch-Waist Khakis (+3 Stomach)'
      : state.organUpgradeChosen === 'liver'
        ? 'Laminated Fake ID (+3 Liver)'
        : state.organUpgradeChosen === 'jitters'
          ? 'Cracked Surge Cooler (+3 Jitters)'
          : 'None chosen';

  const totalClues = Object.values(content.quests).filter((q) => Boolean(q.clue)).length;
  const cluesFound = state.caseFileEntries.length;
  const questsCleared = Object.values(state.quests).filter(
    (q) => q.status === 'completed',
  ).length;
  const ending =
    state.revealSeen || state.quests.dethrone_the_wisher?.status === 'completed'
      ? content.reveal?.ending
      : undefined;

  const epilogueHtml = ending
    ? `
      <div class="pa-closing-banner" role="status">
        &ldquo;${escapeHtml(ending.paAnnouncement)}&rdquo;
      </div>
      <p style="margin:0 0 8px; font-size:13px;">${escapeHtml(ending.epilogueIntro)}</p>
      <div class="epilogue-list">
        ${ending.epilogueLines
          .map(
            (ep) => `
              <div class="epilogue-card">
                <strong>${escapeHtml(ep.npcName)} <span class="tag">${escapeHtml(ep.role)}</span></strong>
                <span>${escapeHtml(ep.line)}</span>
              </div>
            `,
          )
          .join('')}
      </div>
    `
    : '';

  const rewindBoothHtml = `
    <div class="rewind-teaser-card">
      <div class="item-row-name">
        <span class="tag teal">COMING SOON</span>
        <strong>The Rewind Booth (coming soon)</strong>
      </div>
      <p style="margin:4px 0 0; font-size:12.5px;">
        ${escapeHtml(
          ending?.rewindBoothTeaser ??
            'An unplugged kiosk near Video Rental hums softly—Ascension and permanent skill perming are coming soon.',
        )}
      </p>
    </div>
  `;

  const newRunControlsHtml = confirmNewRun
    ? `
      <div class="confirm-box" style="margin-top:12px;">
        <strong>Start a brand-new run?</strong> This clears your saved Anchor Store '97 progress and returns to character creation.
        <div class="confirm-actions">
          <button class="btn-danger" data-action="confirm-new-run">Yes, Reset &amp; Start New Run</button>
          <button data-action="cancel-new-run">Cancel</button>
        </div>
      </div>
    `
    : `
      <div class="combat-actions" style="margin-top:12px;">
        <button class="btn-primary" data-action="request-new-run">
          Start a New Run
        </button>
        <button data-action="dismiss-campaign-end">
          Keep Exploring Anchor Store
        </button>
      </div>
    `;

  return `
    <div class="encounter-panel victory">
      <div class="pane-heading">
        <span>ANCHOR STORE '97 &mdash; CLOSING TIME</span>
        <span class="tag boss">CAMPAIGN COMPLETE</span>
      </div>
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:14px; margin:8px 0;">
        <div>
          ${renderHeroSvg({
            playerClass: state.playerClass,
            equipment: state.equipment,
            content,
            size: 112,
          })}
        </div>
        <div style="flex:1 1 240px;">
          <h2 style="margin:0 0 6px;">THE CURSED SILVER DOLLAR SHATTERS!</h2>
          <p style="margin:0;">
            ${escapeHtml(
              ending?.silverDollarText ??
                'The cursed silver dollar shatters into ordinary pocket change, and the concourse clocks finally roll past 8:47 PM.',
            )}
          </p>
        </div>
      </div>

      ${epilogueHtml}

      <div class="section-subhead" style="margin-top:10px;">Final Run Receipt</div>
      <div class="campaign-summary-grid">
        <div class="summary-stat-box">
          <small>Shopper</small>
          <strong>${escapeHtml(state.name)}</strong>
        </div>
        <div class="summary-stat-box">
          <small>Class &amp; Level</small>
          <strong>Lvl ${state.level} ${formatClassName(state.playerClass)}</strong>
        </div>
        <div class="summary-stat-box">
          <small>In-Game Days</small>
          <strong>${state.day} Day${state.day === 1 ? '' : 's'}</strong>
        </div>
        <div class="summary-stat-box">
          <small>Total Minutes</small>
          <strong>${state.totalMinutesSpent} Min</strong>
        </div>
        <div class="summary-stat-box">
          <small>Clues Found</small>
          <strong>${cluesFound} / ${totalClues}</strong>
        </div>
        <div class="summary-stat-box">
          <small>Quests Cleared</small>
          <strong>${questsCleared} / ${Object.keys(content.quests).length}</strong>
        </div>
        <div class="summary-stat-box">
          <small>Organ Upgrade</small>
          <strong>${escapeHtml(upgradeLabel)}</strong>
        </div>
        <div class="summary-stat-box">
          <small>Companion</small>
          <strong>${escapeHtml(compName)}${comp ? ` (${comp.weight} lb)` : ''}</strong>
        </div>
      </div>

      ${rewindBoothHtml}
      ${newRunControlsHtml}
    </div>
  `;
}

function renderResolutionView(props: CenterViewProps): string {
  const { state, content, lastResolution } = props;
  const res = lastResolution!;
  const zone = content.zones[res.zoneId];
  const canAgain = canAdventure(state, res.zoneId, content);
  const lowHp = isCriticallyLowHp(state, content);
  const canRest = canRestAtFountain(state, content);
  const derived = getDerivedStats(state, content);
  const panelClass =
    res.kind === 'defeat'
      ? 'defeat'
      : res.kind === 'victory'
        ? 'victory'
        : '';

  let actionButtons = '';
  if (state.passedOut) {
    actionButtons = `<button class="btn-yellow" data-action="rollover">Simulate Rollover (Next Day &gt;&gt;)</button>`;
  } else if (lowHp) {
    actionButtons = `
      <button class="btn-primary" data-action="rest-fountain" ${canRest.allowed ? '' : 'disabled'} title="${escapeHtml(canRest.reason ?? '')}">
        Sit on Fountain Rim (1m &mdash; Heal HP/MP)
      </button>
      <button class="btn-yellow" data-action="switch-tab" data-tab="inventory">
        Open Inventory (Heal)
      </button>
      <button disabled title="Heal up first before adventuring again">
        Adventure Again (Heal up first &mdash; HP ${state.hp}/${derived.maxHp})
      </button>
      ${
        !state.beatenUp && state.hp > 1 && canAgain.allowed
          ? `<button class="btn-danger btn-small" data-action="adventure-zone-force" data-zone-id="${res.zoneId}">Venture Anyway (Low HP)</button>`
          : ''
      }
    `;
  } else {
    actionButtons = `
      <button
        class="btn-primary"
        data-action="adventure-zone"
        data-zone-id="${res.zoneId}"
        ${canAgain.allowed ? '' : 'disabled'}
        title="${escapeHtml(canAgain.reason ?? '')}"
      >
        <span class="kbd">Space</span> Adventure Again in ${escapeHtml(zone?.name ?? 'Zone')}
      </button>
    `;
  }

  const monsterDef = res.monsterId ? content.monsters[res.monsterId] : undefined;
  const isCombatResult = res.kind !== 'noncombat';
  const stampClass =
    res.kind === 'victory' ? 'win' : res.kind === 'defeat' ? 'loss' : res.kind === 'ran' ? 'ran' : 'nc';
  const artHtml = monsterDef
    ? `<div class="resolution-art ${res.kind === 'victory' ? 'knocked-out' : ''}">${renderMonsterSvg(
        monsterDef.visualKey ?? 'pigeon',
        monsterDef.name,
        84,
        false,
      )}</div>`
    : '';

  return `
    <div class="encounter-panel ${panelClass}">
      <div class="pane-heading">
        <span>${isCombatResult ? escapeHtml(monsterDef?.name ?? 'Encounter') : escapeHtml(res.title)}</span>
        <span>${escapeHtml(zone?.name ?? '')}</span>
      </div>
      ${
        isCombatResult
          ? `<div class="resolution-hero">
              ${artHtml}
              <div class="resolution-hero-text">
                <span class="result-stamp ${stampClass}">${escapeHtml(res.title)}</span>
                ${renderRewardChips(res.rewards, content)}
              </div>
            </div>`
          : renderRewardChips(res.rewards, content)
      }
      <div class="combat-log-box" style="max-height:240px;">
        ${res.messages.map((m) => `<p class="${isCombatResult ? classifyCombatLogLine(m) : ''}">${escapeHtml(m)}</p>`).join('')}
      </div>
      ${
        state.passedOut
          ? `<div class="passed-out-badge">You are 86'd / Passed Out in the Ball Pit! Click [Dev: Next Day &gt;&gt;] to sleep it off.</div>`
          : lowHp
            ? `<div class="toast-banner error">Low HP (${state.hp}/${derived.maxHp})! Sit on the Fountain Rim (1 Min), eat Food, or click Next Day before diving back into combat.</div>`
            : ''
      }
      <div class="combat-actions">
        ${actionButtons}
        <button data-action="clear-resolution">Back to Directory</button>
      </div>
    </div>
  `;
}

function renderDirectoryTab(props: CenterViewProps): string {
  const { state, content } = props;
  const zones = Object.values(content.zones);
  const derived = getDerivedStats(state, content);
  const lowHp = isCriticallyLowHp(state, content);
  const restCheck = canRestAtFountain(state, content);

  const lockedBanner = state.passedOut
    ? `<div class="passed-out-badge">86'd / PASSED OUT IN THE BALL PIT! Adventuring is locked until Rollover. <button class="btn-yellow btn-small" style="margin-left:8px;" data-action="rollover">Next Day &gt;&gt;</button></div>`
    : state.minutes < 1
      ? `<div class="toast-banner error">Out of Minutes! Eat Food, drink Booze/Buzz in [Inventory], or click [Dev: Next Day &gt;&gt;].</div>`
      : lowHp
        ? `<div class="toast-banner error">You are Beaten Up / critically low on HP (${state.hp}/${derived.maxHp})! Rest on the Fountain Rim (1m) or eat Food before entering combat.</div>`
        : '';

  const restBar = !state.passedOut
    ? `
      <div class="fountain-rest-bar">
        <div>
          <strong>Fountain Rim Bench</strong> &mdash;
          <small>Catch your breath to smooth jazz for 1 Minute (restores 50% HP &amp; MP, clears Beaten Up).</small>
        </div>
        <button
          class="btn-yellow btn-small"
          data-action="rest-fountain"
          ${restCheck.allowed ? '' : 'disabled'}
          title="${escapeHtml(restCheck.reason ?? 'Restore HP and MP for 1 Minute')}"
        >
          Sit on Fountain Rim (1m)
        </button>
      </div>
    `
    : '';

  const zoneCards = zones
    .map((zone) => {
      const unlocked = state.unlockedZoneIds.includes(zone.id);
      const check = canAdventure(state, zone.id, content);
      const blockedByBeatenUp = state.beatenUp || state.hp <= 1;
      const quest = zone.questId ? content.quests[zone.questId] : undefined;
      const qState = zone.questId ? state.quests[zone.questId] : undefined;

      let statusNote = '';
      if (!unlocked) {
        statusNote = `<span class="tag">LOCKED &mdash; Complete previous Info Desk quest</span>`;
      } else if (
        quest?.bossMonsterId &&
        qState?.status === 'active' &&
        qState.progress >= quest.targetProgress &&
        !qState.bossDefeated
      ) {
        const prep = checkBossRequirement(state, quest, content);
        if (prep.met) {
          const bossDef = content.monsters[quest.bossMonsterId];
          const bossLabel =
            bossDef?.isFinalBoss && state.revealSeen && content.reveal?.villainDisplayName
              ? content.reveal.villainDisplayName
              : bossDef?.isFinalBoss && !state.revealSeen
                ? 'OPEN MANAGEMENT OFFICE DOOR'
                : `BOSS WAITING: ${bossDef?.name ?? 'Boss'}`;
          statusNote = `<span class="tag boss">${escapeHtml(bossLabel)}</span>`;
        } else {
          const parts: string[] = [];
          if (prep.itemProgress && prep.itemProgress.have < prep.itemProgress.need) {
            const kName = content.items[prep.itemProgress.itemId]?.name ?? prep.itemProgress.itemId;
            parts.push(`${kName} ${prep.itemProgress.have}/${prep.itemProgress.need}`);
          }
          if (prep.missingResistance) {
            parts.push(
              `${formatElementLabel(prep.missingResistance.element)} Res ${prep.missingResistance.have}/${prep.missingResistance.need}`,
            );
          }
          statusNote = `<span class="tag el-perfume">STEP 2 PREP: ${escapeHtml(parts.join(' • ') || (prep.hint ?? 'Check Info Desk'))}</span>`;
        }
      } else if (qState?.status === 'active' && quest?.requiresAllShutters) {
        statusNote = `<span class="tag teal">Shutters: ${state.openedShutters.length}/5 Opened</span>`;
      } else if (qState?.status === 'active' && quest) {
        statusNote = `<span class="tag teal">Quest: ${qState.progress}/${quest.targetProgress}</span>`;
      } else if (qState?.status === 'completed') {
        statusNote = `<span class="tag el-grease">CLEARED</span>`;
      }

      return `
        <div class="zone-card ${unlocked ? '' : 'locked'}">
          <div>${renderZoneIconSvg(zone.id, 48)}</div>
          <div>
            <h3 class="zone-card-title">
              ${escapeHtml(zone.name)}
              <span class="tag">Lvl ${zone.level}</span>
              ${
                zone.id === 'escalator_tower' || zone.id === 'management_office'
                  ? '<span class="tag el-static">All 5 Elements</span>'
                  : `<span class="tag el-${zone.dominantElement}">${formatElementLabel(zone.dominantElement)}</span>`
              }
              ${statusNote}
            </h3>
            <p class="zone-card-desc">${escapeHtml(zone.description)}</p>
          </div>
          <div class="zone-card-action">
            <button
              class="${unlocked ? 'btn-primary' : ''}"
              data-action="adventure-zone"
              data-zone-id="${zone.id}"
              ${check.allowed && !blockedByBeatenUp ? '' : 'disabled'}
              title="${escapeHtml(blockedByBeatenUp ? 'Heal up first (HP is 1 / Beaten Up)' : (check.reason ?? 'Spend 1 Minute to explore'))}"
            >
              ${!unlocked ? 'Locked' : blockedByBeatenUp ? 'Heal Up First' : 'Adventure (1m)'}
            </button>
          </div>
        </div>
      `;
    })
    .join('');

  const officeTeaserCard = !content.zones.management_office
    ? `
    <div class="zone-card locked">
      <div>${renderZoneIconSvg('management_office', 48)}</div>
      <div>
        <h3 class="zone-card-title">
          The Locked Management Office
          <span class="tag">Lvl 10</span>
          <span class="tag el-static">All 5 Elements</span>
          <span class="tag boss">COMING SOON</span>
        </h3>
        <p class="zone-card-desc">
          A humming mahogany office perched atop the Escalator Tower behind banks of CRT security monitors.
        </p>
      </div>
      <div class="zone-card-action">
        <button disabled title="Unlocks after opening all 5 shutters">Locked</button>
      </div>
    </div>
  `
    : '';

  return `
    <div class="directory-header">
      <div>
        <span class="you-are-here-pin">YOU ARE HERE</span>
        <strong style="margin-left:6px;">ANCHOR STORE MALL DIRECTORY &mdash; WINGS 1&ndash;${Object.keys(content.zones).length}</strong>
      </div>
      <small class="kbd-hint">Tip: Press <span class="kbd">Space</span> after an encounter to Adventure Again.</small>
    </div>
    ${lockedBanner}
    ${restBar}
    <div class="zone-grid">
      ${zoneCards}
      ${officeTeaserCard}
    </div>
  `;
}

function renderInventoryTab(props: CenterViewProps): string {
  const { state, content, pendingOverdrinkItemId } = props;

  // 8-slot Equipped Loadout
  const slotCards = (Object.keys(SLOT_LABELS) as EquipmentSlot[])
    .map((slot) => {
      const eqId = state.equipment[slot];
      const item = eqId ? content.items[eqId] : null;
      const mods = item?.equipment
        ? formatModifiersSummary(item.equipment.modifiers).join(', ')
        : '';
      const slotIconKind: ItemIconKind = slot.startsWith('acc') ? 'accessory' : (slot as ItemIconKind);
      return `
        <div class="slot-card ${item ? 'filled' : 'empty'}">
          <div class="slot-card-body">
            ${renderItemIconSvg(slotIconKind, 30, item ? '' : 'slot-ghost')}
            <div>
              <small><strong>${SLOT_LABELS[slot]}</strong></small>
              <div>${item ? escapeHtml(item.name) : '<em>Empty</em>'}</div>
              ${mods ? `<small>${escapeHtml(mods)}</small>` : ''}
            </div>
          </div>
          ${
            item
              ? `<button class="btn-small" data-action="unequip-slot" data-slot="${slot}">Unequip</button>`
              : ''
          }
        </div>
      `;
    })
    .join('');

  const owned = Object.entries(state.inventory)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ item: content.items[id], qty }))
    .filter((x): x is { item: ItemDef; qty: number } => Boolean(x.item));

  const gearItems = owned.filter((x) => x.item.category === 'equipment');
  const consumables = owned.filter((x) => Boolean(x.item.consumable));
  const combatAndIng = owned.filter(
    (x) =>
      x.item.category === 'combat' ||
      x.item.category === 'ingredient' ||
      x.item.category === 'quest',
  );

  const gearHtml =
    gearItems.length > 0
      ? gearItems
          .map(({ item, qty }) => {
            const eq = item.equipment!;
            const mods = formatModifiersSummary(eq.modifiers);
            if (eq.weaponPower) {
              mods.unshift(
                `Power ${eq.weaponPower} (${eq.weaponKind ?? 'melee'}, ${formatElementLabel(eq.weaponElement ?? 'neutral')})`,
              );
            }
            return `
              <div class="item-row">
                ${renderItemIconFor(item)}
                <div class="item-row-info">
                  <div class="item-row-name">
                    ${escapeHtml(item.name)} <span class="tag">x${qty}</span>
                    <span class="tag teal">${eq.slot}</span>
                  </div>
                  <p class="item-row-desc">${escapeHtml(item.description)}</p>
                  <div class="mod-pills">${mods.map((m) => `<span class="tag">${escapeHtml(m)}</span>`).join('')}</div>
                </div>
                <button class="btn-primary btn-small" data-action="equip-item" data-item-id="${item.id}">Equip</button>
              </div>
            `;
          })
          .join('')
      : `<p><em>No unequipped gear in your backpack.</em></p>`;

  const consumablesHtml =
    consumables.length > 0
      ? consumables
          .map(({ item, qty }) => {
            const c = item.consumable!;
            const check = canConsumeItem(state, item);
            const verb =
              c.track === 'stomach'
                ? 'Eat'
                : c.track === 'liver'
                  ? 'Drink'
                  : 'Chug';
            const trackLabel =
              c.track === 'stomach'
                ? 'Food'
                : c.track === 'liver'
                  ? 'Booze'
                  : 'Buzz';
            const organName =
              c.track === 'stomach'
                ? 'Stomach'
                : c.track === 'liver'
                  ? 'Liver'
                  : 'Jitters';
            const extras: string[] = [
              formatMinutesRange(c.minutesMin, c.minutesMax),
              `Cost: ${c.size} ${organName}`,
            ];
            if (c.healHp) extras.push(`+${c.healHp} HP`);
            if (c.healMp) extras.push(`+${c.healMp} MP`);

            const buffEffectsText = c.buff
              ? formatModifiersSummary(c.buff.modifiers).join(', ') || c.buff.description
              : '';
            const buffBoxHtml = c.buff
              ? `<div class="consumable-buff-box"><strong>Buff:</strong> ${escapeHtml(c.buff.name)} (${c.buff.durationMinutes} Min) &mdash; ${escapeHtml(buffEffectsText)}</div>`
              : '';

            const isPendingOverdrink = pendingOverdrinkItemId === item.id;

            return `
              <div class="item-row">
                ${renderItemIconFor(item)}
                <div class="item-row-info">
                  <div class="item-row-name">
                    ${escapeHtml(item.name)} <span class="tag">x${qty}</span>
                    <span class="tag ${c.track === 'liver' ? 'el-perfume' : c.track === 'jitters' ? 'teal' : 'el-grease'}">${trackLabel}</span>
                  </div>
                  <p class="item-row-desc">${escapeHtml(item.description)}</p>
                  <div class="mod-pills">${extras.map((e) => `<span class="tag">${escapeHtml(e)}</span>`).join('')}</div>
                  ${buffBoxHtml}
                </div>
                <button
                  class="${check.willOverdrink ? 'btn-danger' : 'btn-yellow'} btn-small"
                  data-action="consume-item"
                  data-item-id="${item.id}"
                  ${check.allowed ? '' : 'disabled'}
                  title="${escapeHtml(check.reason ?? '')}"
                >
                  ${check.willOverdrink ? `${verb} (Overdrink!)` : verb}
                </button>
                ${
                  isPendingOverdrink
                    ? `
                      <div class="overdrink-warning">
                        <span><strong>OVERDRINK WARNING:</strong> Drinking this pushes Liver past your cap and leaves you <strong>86'd / Passed Out in the Ball Pit</strong> until rollover!</span>
                        <div style="display:flex; gap:6px;">
                          <button class="btn-yellow btn-small" data-action="confirm-overdrink" data-item-id="${item.id}">Confirm Nightcap</button>
                          <button class="btn-small" data-action="cancel-overdrink">Cancel</button>
                        </div>
                      </div>
                    `
                    : ''
                }
              </div>
            `;
          })
          .join('')
      : `<p><em>No Food, Booze, or Buzz on hand. Visit the Kiosk Shop or clear a zone!</em></p>`;

  const miscHtml =
    combatAndIng.length > 0
      ? combatAndIng
          .map(({ item, qty }) => {
            const combatLine = item.combatEffect
              ? describeCombatItemOneLiner(item)
              : '';
            return `
            <div class="item-row">
                ${renderItemIconFor(item)}
              <div class="item-row-info">
                <div class="item-row-name">
                  ${escapeHtml(item.name)} <span class="tag">x${qty}</span>
                  <span class="tag">${item.category}</span>
                </div>
                <p class="item-row-desc">${escapeHtml(item.description)}</p>
                ${
                  combatLine
                    ? `<div class="mod-pills"><span class="tag teal">${escapeHtml(combatLine)}</span></div>`
                    : ''
                }
              </div>
            </div>
          `;
          })
          .join('')
      : `<p><em>No combat items or ingredients yet.</em></p>`;

  return `
    <div class="section-subhead">Equipped Loadout (8 Slots)</div>
    <div class="equip-grid">${slotCards}</div>

    <div class="section-subhead">Food, Booze &amp; Buzz Consumables</div>
    <div class="item-list">${consumablesHtml}</div>

    <div class="section-subhead">Backpack Equipment</div>
    <div class="item-list">${gearHtml}</div>

    <div class="section-subhead">Combat Items &amp; Crafting Ingredients</div>
    <div class="item-list">${miscHtml}</div>
  `;
}

function renderSkillsTab(props: CenterViewProps): string {
  const { state, content } = props;
  const derived = getDerivedStats(state, content);
  const classSkills = Object.values(content.skills)
    .filter((sk) => sk.playerClass === state.playerClass)
    .sort((a, b) => a.unlockLevel - b.unlockLevel);

  const cardsHtml = classSkills
    .map((sk) => {
      const unlocked = state.learnedSkillIds.includes(sk.id);
      const formulaText = describeSkillFormula(sk, derived);
      const statusBadge = unlocked
        ? '<span class="tag teal">LEARNED</span>'
        : `<span class="tag">Unlocks at Level ${sk.unlockLevel}</span>`;
      const effectiveCost = getSkillMpCost(sk, derived.maxMp);
      const costBadge =
        sk.type === 'combat'
          ? `<span class="tag el-grease">${effectiveCost} MP</span>`
          : sk.type === 'buff'
            ? `<span class="tag teal">BUFF &bull; ${effectiveCost} MP</span>`
            : '<span class="tag">PASSIVE</span>';
      const castBtnHtml =
        unlocked && sk.type === 'buff' && sk.buff
          ? `
            <div style="margin-top:6px;">
              <button
                class="btn-primary btn-small"
                data-action="cast-buff-skill"
                data-skill-id="${sk.id}"
                ${state.mp >= effectiveCost && !state.activeCombat ? '' : 'disabled'}
              >
                Cast ${escapeHtml(sk.name)} (${effectiveCost} MP)
              </button>
            </div>
          `
          : '';

      return `
        <div class="skill-card ${unlocked ? '' : 'locked'}">
          <div class="item-row-name">
            ${escapeHtml(sk.name)}
            <span class="tag">Lvl ${sk.unlockLevel}</span>
            ${costBadge}
            ${statusBadge}
          </div>
          <p class="skill-formula"><strong>Effect:</strong> ${escapeHtml(formulaText)}</p>
          <p class="item-row-desc"><em>${escapeHtml(sk.description)}</em></p>
          ${castBtnHtml}
        </div>
      `;
    })
    .join('');

  const classPerks = Object.values(content.mallPerks ?? {})
    .filter((p) => p.playerClass === state.playerClass)
    .sort((a, b) => a.unlockLevel - b.unlockLevel);

  const perksHtml =
    classPerks.length > 0
      ? `
        <div class="section-subhead" style="margin-top:16px;">Mall Perks (Levels 3, 5, 7 &amp; 9)</div>
        <div class="item-list">
          ${classPerks
            .map((perk) => {
              const unlocked = state.level >= perk.unlockLevel;
              const bonusText = describeModifiersPlain(perk.modifiers).join(', ');
              return `
                <div class="skill-card ${unlocked ? '' : 'locked'}">
                  <div class="item-row-name">
                    ${escapeHtml(perk.name)}
                    <span class="tag">Lvl ${perk.unlockLevel}</span>
                    <span class="tag el-grease">MALL PERK</span>
                    ${
                      unlocked
                        ? '<span class="tag teal">ACTIVE</span>'
                        : `<span class="tag">Unlocks at Level ${perk.unlockLevel}</span>`
                    }
                  </div>
                  <p class="skill-formula"><strong>Permanent Bonus:</strong> ${escapeHtml(bonusText)}</p>
                  <p class="item-row-desc"><em>${escapeHtml(perk.description)}</em></p>
                </div>
              `;
            })
            .join('')}
        </div>
      `
      : '';

  return `
    <div class="section-subhead">${formatClassName(state.playerClass)} Skills &amp; Formulas</div>
    <p style="margin-top:0; font-size:12.5px;">
      Every skill for your class, generated directly from live combat &amp; stat rules. New skills unlock automatically as you level up.
    </p>
    <div class="item-list">${cardsHtml}</div>
    ${perksHtml}
  `;
}

function renderCraftTab(props: CenterViewProps): string {
  const { state, content } = props;
  const statuses = listRecipesWithStatus(state, content).sort(
    (a, b) => a.recipe.tier - b.recipe.tier,
  );

  const rows = statuses
    .map((st) => {
      const { recipe } = st;
      const ingHtml = recipe.ingredients
        .map((ing) => {
          const have = state.inventory[ing.itemId] ?? 0;
          const name = content.items[ing.itemId]?.name ?? ing.itemId;
          const ok = have >= ing.quantity;
          return `<span class="tag ${ok ? 'teal' : ''}">${escapeHtml(name)}: ${have}/${ing.quantity}</span>`;
        })
        .join(' ');

      const lockTag = !st.unlocked
        ? `<span class="tag el-perfume">LOCKED &mdash; ${escapeHtml(st.reason ?? 'Requires Lvl 2 Skill')}</span>`
        : `<span class="tag el-grease">Tier ${recipe.tier}</span>`;

      return `
        <div class="item-row">
          ${content.items[recipe.outputItemId] ? renderItemIconFor(content.items[recipe.outputItemId]) : renderItemIconSvg('ingredient')}
          <div class="item-row-info">
            <div class="item-row-name">
              ${escapeHtml(recipe.name)}
              ${lockTag}
            </div>
            <p class="item-row-desc">${escapeHtml(recipe.description)}</p>
            <div class="mod-pills">${ingHtml}</div>
          </div>
          <button
            class="btn-primary btn-small"
            data-action="craft-recipe"
            data-recipe-id="${recipe.id}"
            ${st.canCraft ? '' : 'disabled'}
            title="${escapeHtml(st.reason ?? 'Craft item')}"
          >
            Craft
          </button>
        </div>
      `;
    })
    .join('');

  return `
    <div class="section-subhead">Breakroom &amp; Back-Alley Crafting</div>
    <p style="margin-top:0; font-size:12.5px;">
      Tier 1 recipes are open to all shoppers. Tier 2 and Tier 3 specialty recipes unlock via your class's Level 2 skill.
    </p>
    <div class="item-list">${rows}</div>
  `;
}

export function renderNewMonsterCardBody(
  monsterId: string,
  content: ContentRegistry,
  state?: GameState,
): string {
  const m = content.monsters[monsterId];
  if (!m) return '';
  const zoneName = content.zones[m.zoneId]?.name ?? m.zoneId;
  const displayName =
    m.isFinalBoss && state?.revealSeen && content.reveal?.villainDisplayName
      ? content.reveal.villainDisplayName
      : m.name;
  return `
    <div class="new-monster-card">
      <div class="new-monster-card-header">
        <span class="new-stamp">NEW!</span>
        <div>
          <h2 style="margin:0 0 4px;">${escapeHtml(displayName)}</h2>
          <div style="display:flex; flex-wrap:wrap; gap:5px; align-items:center;">
            <span class="tag">${escapeHtml(zoneName)}</span>
            ${m.isBoss ? '<span class="tag boss">ZONE BOSS</span>' : `<span class="tag">Lvl ${m.level}</span>`}
            <span class="tag el-${m.element}">${formatElementLabel(m.element)}</span>
          </div>
        </div>
      </div>
      <div class="new-monster-art">
        ${renderMonsterSvg(m.visualKey ?? 'pigeon', displayName, m.isBoss ? 148 : 124, m.isBoss)}
      </div>
      <p class="new-monster-card-desc">${escapeHtml(m.description)}</p>
      <div class="new-monster-card-hint">
        <strong>Field Note:</strong> ${escapeHtml(getMonsterPracticalHint(m))}
      </div>
    </div>
  `;
}

function renderBestiarySection(state: GameState, content: ContentRegistry): string {
  const zones = Object.values(content.zones).sort((a, b) => a.level - b.level);
  const allMonsterIds: string[] = [];
  for (const z of zones) {
    for (const id of z.monsterIds) {
      if (!allMonsterIds.includes(id)) allMonsterIds.push(id);
    }
    if (z.bossMonsterId && !allMonsterIds.includes(z.bossMonsterId)) {
      allMonsterIds.push(z.bossMonsterId);
    }
  }

  const seenCount = allMonsterIds.filter((id) => state.seenMonsterIds.includes(id)).length;
  const totalDefeated = Object.values(state.defeatedCounts).reduce((sum, n) => sum + n, 0);

  const cardsHtml = allMonsterIds
    .map((monsterId) => {
      const m = content.monsters[monsterId];
      if (!m) return '';
      const zoneName = content.zones[m.zoneId]?.name ?? m.zoneId;
      const isSeen = state.seenMonsterIds.includes(monsterId);
      if (!isSeen) {
        return `
          <div class="bestiary-card unseen">
            <div class="bestiary-silhouette" aria-hidden="true">?</div>
            <div class="bestiary-info">
              <div class="item-row-name">
                ???
                ${m.isBoss ? '<span class="tag boss">BOSS</span>' : ''}
                <span class="tag">${escapeHtml(zoneName)}</span>
              </div>
              <p class="item-row-desc">
                <em>Unrecorded entity. Encounter in ${escapeHtml(zoneName)} to file this sighting.</em>
              </p>
            </div>
          </div>
        `;
      }

      const defeated = state.defeatedCounts[monsterId] ?? 0;
      const displayName =
        m.isFinalBoss && state.revealSeen && content.reveal?.villainDisplayName
          ? content.reveal.villainDisplayName
          : m.name;
      return `
        <div class="bestiary-card">
          <div class="bestiary-doodle">
            ${renderMonsterSvg(m.visualKey ?? 'pigeon', displayName, 74, m.isBoss)}
          </div>
          <div class="bestiary-info">
            <div class="item-row-name">
              ${escapeHtml(displayName)}
              ${m.isBoss ? '<span class="tag boss">BOSS</span>' : ''}
              <span class="tag el-${m.element}">${formatElementLabel(m.element)}</span>
              <span class="tag">${escapeHtml(zoneName)}</span>
              <span class="tag teal">Defeated: ${defeated}</span>
            </div>
            <p class="item-row-desc">${escapeHtml(m.description)}</p>
            <p class="bestiary-hint"><strong>Tip:</strong> ${escapeHtml(getMonsterPracticalHint(m))}</p>
          </div>
        </div>
      `;
    })
    .join('');

  return `
    <div class="section-subhead" style="margin-top:16px;">
      Mall Directory of Horrors (Bestiary &mdash; ${seenCount}/${allMonsterIds.length} Seen &bull; ${totalDefeated} Defeated)
    </div>
    <div class="bestiary-grid">${cardsHtml}</div>
  `;
}

function renderCaseFileSection(state: GameState, content: ContentRegistry): string {
  const totalClues = Object.values(content.quests).filter((q) => Boolean(q.clue)).length;
  const activeOrDoneQuests = Object.values(content.quests).filter((q) =>
    Boolean(state.quests[q.id]),
  );

  if (activeOrDoneQuests.length === 0 && state.caseFileEntries.length === 0) {
    return `
      <div class="section-subhead" style="margin-top:16px;">
        Case File &mdash; Mystery of the Wisher (0/${totalClues} Clues)
      </div>
      <p style="margin:0; font-size:12.5px;">
        <em>No case entries filed yet. Talk to Marlene Novak at the Information Desk to start breaking locks.</em>
      </p>
    `;
  }

  const rows = activeOrDoneQuests
    .map((q) => {
      const qs = state.quests[q.id];
      const entry = state.caseFileEntries.find((e) => e.questId === q.id);
      const isDone = qs?.status === 'completed';
      const offerLines =
        entry?.offerLines ??
        q.story?.offerLines.map((l) => `${l.speaker}: ${l.text}`) ??
        [];
      const turnInLines = isDone
        ? (entry?.turnInLines ??
            q.story?.turnInLines.map((l) => `${l.speaker}: ${l.text}`) ??
            [])
        : [];

      const sceneHtml = `
        <details class="case-file-details">
          <summary>Re-read Desk Transcript (${offerLines.length + turnInLines.length} lines)</summary>
          <div class="dialogue-box" style="margin-top:6px;">
            ${offerLines
              .map((line) => `<p class="dialogue-line">${escapeHtml(line)}</p>`)
              .join('')}
            ${
              turnInLines.length > 0
                ? `<div style="border-top:1.5px dashed var(--ink); margin:6px 0; padding-top:6px;">
                    <strong>Turn-In Payoff:</strong>
                    ${turnInLines
                      .map((line) => `<p class="dialogue-line">${escapeHtml(line)}</p>`)
                      .join('')}
                   </div>`
                : ''
            }
          </div>
        </details>
      `;

      return `
        <div class="case-file-card">
          <div class="item-row-name">
            ${escapeHtml(entry?.title ?? q.name)}
            ${
              isDone && entry
                ? `<span class="tag teal">CLUE FILED &bull; Day ${entry.discoveredDay}</span>`
                : '<span class="tag">IN PROGRESS</span>'
            }
          </div>
          ${
            q.story
              ? `<p class="item-row-desc"><strong>Person:</strong> ${escapeHtml(q.story.npcName)} &mdash; ${escapeHtml(q.story.problemSummary)}</p>`
              : ''
          }
          ${
            entry
              ? `<p class="item-row-desc"><strong>Clue:</strong> ${escapeHtml(entry.clue)}</p>`
              : ''
          }
          ${offerLines.length > 0 ? sceneHtml : ''}
        </div>
      `;
    })
    .join('');

  return `
    <div class="section-subhead" style="margin-top:16px;">
      Case File &mdash; Mystery of the Wisher (${state.caseFileEntries.length}/${totalClues} Clues)
    </div>
    <div class="item-list">${rows}</div>
  `;
}

function renderInfoDeskTab(props: CenterViewProps): string {
  const { state, content } = props;
  const quests = Object.values(content.quests);
  const allDone = state.quests.dethrone_the_wisher?.status === 'completed';

  const victoryBanner = allDone
    ? renderCampaignEndScreen(state, content)
    : '';

  const questCards = quests
    .map((q) => {
      const qs = state.quests[q.id];
      const prereqMet =
        !q.prerequisiteQuestId ||
        state.quests[q.prerequisiteQuestId]?.status === 'completed';
      const levelMet = state.level >= q.unlockLevel;
      const canAccept = !qs && prereqMet && levelMet;

      let badge = '<span class="tag">LOCKED</span>';
      let actionHtml = '';
      if (qs?.status === 'completed') {
        badge = '<span class="tag el-grease">COMPLETED</span>';
      } else if (qs?.status === 'active') {
        const bossReady =
          Boolean(q.bossMonsterId) &&
          qs.progress >= q.targetProgress &&
          !qs.bossDefeated;
        badge = bossReady
          ? '<span class="tag boss">BOSS READY</span>'
          : `<span class="tag teal">ACTIVE (${qs.progress}/${q.targetProgress})</span>`;
      } else if (canAccept) {
        badge = '<span class="tag el-perfume">AVAILABLE</span>';
        actionHtml = `<button class="btn-primary btn-small" data-action="accept-quest" data-quest-id="${q.id}">Accept Quest</button>`;
      } else if (!prereqMet) {
        badge = '<span class="tag">FINISH PREVIOUS QUEST</span>';
      } else if (!levelMet) {
        badge = `<span class="tag">REQUIRES LEVEL ${q.unlockLevel}</span>`;
      }

      const personLine = q.story
        ? `<p class="item-row-desc" style="margin-bottom:3px;"><strong>Helping:</strong> ${escapeHtml(q.story.npcName)} (${escapeHtml(q.story.npcRole)}) &mdash; ${escapeHtml(q.story.problemSummary)}</p>`
        : '';

      return `
        <div class="item-row">
          ${renderItemIconSvg('quest')}
          <div class="item-row-info">
            <div class="item-row-name">
              ${escapeHtml(q.name)} <span class="tag">Lvl ${q.unlockLevel}</span> ${badge}
            </div>
            ${personLine}
            <p class="item-row-desc">${escapeHtml(q.description)}</p>
          </div>
          ${actionHtml}
        </div>
      `;
    })
    .join('');

  return `
    ${victoryBanner}
    <div class="section-subhead">The Information Desk</div>
    <div class="npc-desk-header">
      ${renderInfoDeskClerkSvg(84)}
      <div>
        <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center; margin-bottom:4px;">
          <strong>${escapeHtml(INFO_DESK_NPC.name)}</strong>
          <span class="tag teal">${escapeHtml(INFO_DESK_NPC.nameTag)}</span>
        </div>
        <p style="margin:0 0 4px; font-size:12.5px;">&ldquo;${escapeHtml(INFO_DESK_NPC.greeting)}&rdquo;</p>
        <p style="margin:0; font-size:12px;"><em>${escapeHtml(INFO_DESK_NPC.throughline)}</em></p>
      </div>
    </div>
    <div class="item-list">${questCards}</div>
    ${renderCaseFileSection(state, content)}
    ${renderBestiarySection(state, content)}
  `;
}

function renderShopTab(props: CenterViewProps): string {
  const { state, content } = props;
  const shops = Object.values(content.shops);

  const sections = shops
    .map((shop) => {
      const unlocked =
        !shop.unlockZoneId || state.unlockedZoneIds.includes(shop.unlockZoneId);
      if (!unlocked) {
        const zName = content.zones[shop.unlockZoneId!]?.name ?? shop.unlockZoneId;
        return `
          <div class="section-subhead">${escapeHtml(shop.name)} <span class="tag">LOCKED</span></div>
          <p style="margin-top:0; font-size:12.5px;">
            <em>Unlocks once you reach <strong>${escapeHtml(zName ?? '')}</strong>.</em>
          </p>
        `;
      }

      const rows = shop.items
        .map((entry) => {
          const item = content.items[entry.itemId];
          if (!item) return '';
          const owned = state.inventory[item.id] ?? 0;
          const equipped = Object.values(state.equipment).includes(item.id);
          const canAfford = state.quarters >= entry.price;

          const pills: string[] = [];
          if (item.equipment) {
            if (item.equipment.weaponPower) {
              pills.push(
                `Power ${item.equipment.weaponPower} (${item.equipment.weaponKind}, ${formatElementLabel(item.equipment.weaponElement ?? 'neutral')})`,
              );
            }
            pills.push(...formatModifiersSummary(item.equipment.modifiers));
          } else if (item.consumable) {
            const organName =
              item.consumable.track === 'stomach'
                ? 'Stomach'
                : item.consumable.track === 'liver'
                  ? 'Liver'
                  : 'Jitters';
            pills.push(formatMinutesRange(item.consumable.minutesMin, item.consumable.minutesMax));
            pills.push(`Cost: ${item.consumable.size} ${organName}`);
            if (item.consumable.healHp) pills.push(`+${item.consumable.healHp} HP`);
            if (item.consumable.healMp) pills.push(`+${item.consumable.healMp} MP`);
            if (item.consumable.buff) {
              const bMods = formatModifiersSummary(item.consumable.buff.modifiers).join(', ');
              pills.push(
                `Buff ${item.consumable.buff.name} (${item.consumable.buff.durationMinutes}m): ${bMods || item.consumable.buff.description}`,
              );
            }
          } else if (item.combatEffect) {
            const summary = describeCombatItemOneLiner(item);
            if (summary) pills.push(summary);
          }

          return `
            <div class="item-row">
                ${renderItemIconFor(item)}
              <div class="item-row-info">
                <div class="item-row-name">
                  ${escapeHtml(item.name)}
                  <span class="tag">${item.category}</span>
                  ${equipped ? '<span class="tag teal">EQUIPPED</span>' : ''}
                  ${owned > 0 ? `<span class="tag">Owned: ${owned}</span>` : ''}
                </div>
                <p class="item-row-desc">${escapeHtml(item.description)}</p>
                <div class="mod-pills">${pills.map((p) => `<span class="tag">${escapeHtml(p)}</span>`).join('')}</div>
              </div>
              <button
                class="btn-yellow btn-small"
                data-action="buy-item"
                data-shop-id="${shop.id}"
                data-item-id="${item.id}"
                ${canAfford ? '' : 'disabled'}
              >
                Buy (${entry.price}Q)
              </button>
            </div>
          `;
        })
        .join('');

      return `
        <div class="section-subhead">${escapeHtml(shop.name)} ${shop.unlockZoneId ? '<span class="tag teal">RESTOCK UNLOCKED</span>' : ''} &mdash; You have ${state.quarters} Quarters</div>
        <p style="margin-top:0; font-size:12.5px;">${escapeHtml(shop.description)}</p>
        <div class="item-list">${rows}</div>
      `;
    })
    .join('');

  return sections;
}

export function renderCenterViewport(props: CenterViewProps): string {
  const { state, content, activeTab, toast, lastResolution, showCampaignEndScreen } = props;
  const inEncounter = Boolean(state.activeCombat || state.activeNonCombat);

  let bodyHtml = '';
  if (state.activeCombat) {
    bodyHtml = renderCombatView(props);
  } else if (state.activeNonCombat) {
    bodyHtml = renderNonCombatView(props);
  } else if (showCampaignEndScreen && state.quests.crack_contraband_ring?.status === 'completed') {
    bodyHtml = renderCampaignEndScreen(state, content);
  } else if (lastResolution && activeTab === 'directory') {
    bodyHtml = renderResolutionView(props);
  } else if (activeTab === 'inventory') {
    bodyHtml = renderInventoryTab(props);
  } else if (activeTab === 'skills') {
    bodyHtml = renderSkillsTab(props);
  } else if (activeTab === 'craft') {
    bodyHtml = renderCraftTab(props);
  } else if (activeTab === 'infodesk') {
    bodyHtml = renderInfoDeskTab(props);
  } else if (activeTab === 'shop') {
    bodyHtml = renderShopTab(props);
  } else {
    bodyHtml = renderDirectoryTab(props);
  }

  const toastHtml = toast
    ? `<div class="toast-banner ${toast.tone === 'error' ? 'error' : toast.tone === 'teal' ? 'teal' : ''}">${escapeHtml(toast.text)}</div>`
    : '';

  return `
    <main class="pane pane-center" aria-label="Main Viewport">
      ${renderNavTabs(activeTab, inEncounter)}
      ${toastHtml}
      ${bodyHtml}
    </main>
  `;
}
