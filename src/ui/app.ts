import { CONTENT } from '../content/index';
import type { EquipmentSlot, PlayerClass } from '../content/types';
import {
  acceptQuest,
  buyShopItem,
  canConsumeItem,
  captureLevelStatSnapshot,
  castBuffSkill,
  consumeItem,
  craftRecipe,
  createDevLateGameState,
  createDevOfficeDoorState,
  createDevZone7State,
  createNewCharacter,
  equipItem,
  estimateLevelStartStats,
  getLevelXpProgress,
  getMallPerksForLevelRange,
  isCriticallyLowHp,
  performCombatAction,
  performRollover,
  resolveNonCombatChoice,
  restAtFountain,
  startAdventure,
  syncMigratedState,
  unequipItem,
  type GameState,
} from '../engine/index';
import { renderGlobalSvgDefs } from './art/svgDefs';
import { renderCreationScreen } from './renderCreation';
import { renderLeftSidebar, renderMobileStatusStrip } from './renderSidebar';
import { renderRightPane } from './renderRightPane';
import {
  renderCenterViewport,
  type MainTab,
  type ResolutionBanner,
  type ResolutionRewards,
} from './renderCenter';
import {
  OverlayQueue,
  REVEAL_TOTAL_STEPS,
  decideModalKeydown,
  renderInfoPopover,
  renderOverlayModal,
  type InfoPopover,
  type LevelUpStatSnapshot,
  type OverlayItem,
} from './overlayQueue';
import { playLevelUpJingle } from './audio';
import { clearGameState, loadGameState, saveGameState } from './storage';

export function isDevUrlEnabled(search?: string): boolean {
  const qs = search ?? (typeof window !== 'undefined' ? window.location.search : '');
  return new URLSearchParams(qs).get('dev') === '1';
}

export class AnchorStoreApp {
  private root: HTMLElement;
  private state: GameState | null = null;
  private draftName = '';
  private draftClass: PlayerClass = 'security';
  private activeTab: MainTab = 'directory';
  private lastZoneId = 'wishing_fountain';
  private toast: { text: string; tone: 'info' | 'error' | 'teal' } | null = null;
  private combatItemTrayOpen = false;
  private pendingOverdrinkItemId: string | null = null;
  private confirmNewRun = false;
  private lastResolution: ResolutionBanner | null = null;
  private showCampaignEndScreen = false;
  private campaignEndShownOnce = false;
  private overlayQueue = new OverlayQueue();
  private activePopover: InfoPopover | null = null;
  private devMode = isDevUrlEnabled();
  private lastPlayedLevelUpKey: string | null = null;
  /** UI-only baseline captured when an encounter starts, used for the result card's reward chips. */
  private encounterBaseline: {
    monsterId: string | null;
    quarters: number;
    primeSubstats: number;
    inventory: Record<string, number>;
  } | null = null;
  /** Last rendered combat HP values, used to fire one-shot hit/heal feedback only when they change. */
  private lastCombatHp: { monsterId: string; enemy: number; hero: number } | null = null;
  /** Encounter/result shown at the previous render (for the phone-width auto-scroll). */
  private lastEncounterKey: string | null = null;

  constructor(root: HTMLElement) {
    this.root = root;
    this.state = loadGameState();
    if (this.state) {
      syncMigratedState(this.state, CONTENT);
      // If migration unlocked a new zone quest whose Marlene offer hasn't been seen yet, show it right away
      for (const qs of Object.values(this.state.quests)) {
        if (
          qs.status === 'active' &&
          qs.progress === 0 &&
          CONTENT.quests[qs.questId]?.story &&
          !this.state.seenQuestOfferIds.includes(qs.questId)
        ) {
          this.state.seenQuestOfferIds.push(qs.questId);
          this.overlayQueue.enqueue({ kind: 'quest_offer', questId: qs.questId });
        }
      }
      saveGameState(this.state);
    }
    this.bindEvents();
    this.render();
  }

  private setToast(text: string, tone: 'info' | 'error' | 'teal' = 'info'): void {
    this.toast = { text, tone };
  }

  private persist(): void {
    if (this.state) {
      saveGameState(this.state);
    }
  }

  private bindEvents(): void {
    this.root.addEventListener('click', (e) => {
      const clickedEl = e.target as HTMLElement;
      const target = clickedEl.closest<HTMLElement>('[data-action]');
      if (!target) return;
      if (target.classList.contains('modal-backdrop') && clickedEl !== target) {
        return;
      }
      const action = target.dataset.action;
      if (!action) return;
      this.handleAction(action, target);
    });

    this.root.addEventListener('submit', (e) => {
      const form = e.target as HTMLFormElement;
      if (form.id === 'creation-form') {
        e.preventDefault();
        this.startNewCharacter();
      }
    });

    this.root.addEventListener('input', (e) => {
      const target = e.target as HTMLInputElement;
      if (target.id === 'hero-name-input') {
        this.draftName = target.value;
      }
    });

    this.root.addEventListener('keydown', (e) => {
      const target = e.target as HTMLElement;
      if (
        target.dataset.action === 'select-class' &&
        (e.key === 'Enter' || e.key === ' ')
      ) {
        e.preventDefault();
        this.handleAction('select-class', target);
      }
    });

    window.addEventListener('keydown', (e) => this.handleGlobalKeydown(e));
  }

  private handleGlobalKeydown(e: KeyboardEvent): void {
    if (!this.state) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    // Modal input capture: overlays, info popovers & dialogs swallow all game shortcuts
    const modalDecision = decideModalKeydown(
      e.key,
      this.activePopover !== null || this.overlayQueue.isOpen(),
      this.pendingOverdrinkItemId !== null || this.confirmNewRun,
    );
    if (modalDecision.blockGameInput) {
      if (modalDecision.dismissOverlay) {
        e.preventDefault();
        e.stopPropagation();
        if (this.activePopover !== null) {
          this.activePopover = null;
          this.render();
        } else if (this.confirmNewRun) {
          if (e.key === 'Escape') {
            this.confirmNewRun = false;
            this.render();
          }
        } else if (this.overlayQueue.current()?.kind === 'reveal_scene') {
          if (e.key === 'Escape') {
            this.overlayQueue.dismiss();
            this.render();
          } else {
            this.advanceRevealScene();
          }
        } else {
          this.overlayQueue.dismiss();
          this.maybePlayOverlayAudio();
          this.render();
        }
      } else if (modalDecision.cancelDialog) {
        e.preventDefault();
        e.stopPropagation();
        this.pendingOverdrinkItemId = null;
        this.confirmNewRun = false;
        this.render();
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
      }
      return;
    }

    if (this.state.activeCombat) {
      if (e.key === '1') {
        e.preventDefault();
        this.doCombatAttack();
      } else if (e.key === '2' || e.key === '3' || e.key === '6' || e.key === '7') {
        const keySlots = ['2', '3', '6', '7'];
        const combatSkills = this.state.learnedSkillIds
          .map((id) => CONTENT.skills[id])
          .filter((s) => s && s.type === 'combat' && s.combat);
        const skill = combatSkills[keySlots.indexOf(e.key)];
        if (skill) {
          e.preventDefault();
          this.doCombatSkill(skill.id);
        }
      } else if (e.key === '4') {
        e.preventDefault();
        this.combatItemTrayOpen = !this.combatItemTrayOpen;
        this.render();
      } else if (e.key === '5') {
        e.preventDefault();
        this.doCombatRun();
      }
      return;
    }

    if (
      !this.state.activeNonCombat &&
      e.key === ' ' &&
      (this.lastResolution || this.activeTab === 'directory')
    ) {
      e.preventDefault();
      if (isCriticallyLowHp(this.state, CONTENT)) {
        this.setToast(
          'Heal up first! Sit on the Fountain Rim (1m), eat Food, or click Next Day before adventuring again.',
          'error',
        );
        this.render();
        return;
      }
      this.doStartAdventure(this.lastResolution?.zoneId ?? this.lastZoneId);
    }
  }

  private startNewCharacter(): void {
    const input = this.root.querySelector<HTMLInputElement>('#hero-name-input');
    const name = (input?.value ?? this.draftName).trim() || 'Mallrat';
    this.state = createNewCharacter(
      {
        name,
        playerClass: this.draftClass,
        seed: Date.now() & 0xffffffff,
      },
      CONTENT,
    );
    this.activeTab = 'directory';
    this.lastZoneId = 'wishing_fountain';
    this.lastResolution = null;
    this.combatItemTrayOpen = false;
    this.pendingOverdrinkItemId = null;
    this.confirmNewRun = false;
    this.overlayQueue.clear();
    if (this.state.quests.clear_the_drain?.status === 'active') {
      if (!this.state.seenQuestOfferIds.includes('clear_the_drain')) {
        this.state.seenQuestOfferIds.push('clear_the_drain');
      }
      this.overlayQueue.enqueue({ kind: 'quest_offer', questId: 'clear_the_drain' });
    }
    this.setToast(
      `Welcome, ${this.state.name}! "Clear the Drain" is active and your starter weapon & Band-Aids are ready.`,
      'teal',
    );
    this.persist();
    this.render();
  }

  private handleAction(action: string, el: HTMLElement): void {
    if (action === 'select-class') {
      const cls = el.dataset.class as PlayerClass | undefined;
      if (cls) {
        this.draftClass = cls;
        this.render();
      }
      return;
    }

    if (action === 'dev-jump-zone-7' && this.devMode) {
      const cls = this.state?.playerClass ?? this.draftClass;
      this.state = createDevZone7State(CONTENT, cls);
      this.activeTab = 'directory';
      this.lastZoneId = 'novelty_wing';
      this.lastResolution = null;
      this.combatItemTrayOpen = false;
      this.pendingOverdrinkItemId = null;
      this.confirmNewRun = false;
      this.showCampaignEndScreen = false;
      this.campaignEndShownOnce = false;
      this.overlayQueue.clear();
      if (!this.state.seenQuestOfferIds.includes('banish_lava_lamp_cult')) {
        this.state.seenQuestOfferIds.push('banish_lava_lamp_cult');
      }
      this.overlayQueue.enqueue({ kind: 'quest_offer', questId: 'banish_lava_lamp_cult' });
      this.setToast(
        '[DEV] Jump (a): Level 6 at the start of Zone 7 (The Back-Corner Novelty Wing)!',
        'teal',
      );
      this.persist();
      this.render();
      return;
    }

    if (action === 'dev-jump-office' && this.devMode) {
      const cls = this.state?.playerClass ?? this.draftClass;
      this.state = createDevOfficeDoorState(CONTENT, cls);
      this.activeTab = 'directory';
      this.lastZoneId = 'management_office';
      this.lastResolution = null;
      this.combatItemTrayOpen = false;
      this.pendingOverdrinkItemId = null;
      this.confirmNewRun = false;
      this.showCampaignEndScreen = false;
      this.campaignEndShownOnce = false;
      this.overlayQueue.clear();
      if (!this.state.seenQuestOfferIds.includes('dethrone_the_wisher')) {
        this.state.seenQuestOfferIds.push('dethrone_the_wisher');
      }
      this.overlayQueue.enqueue({ kind: 'quest_offer', questId: 'dethrone_the_wisher' });
      this.setToast(
        '[DEV] Jump (b): Level 10 with all 5 shutters open! Enter The Locked Management Office to trigger the reveal.',
        'teal',
      );
      this.persist();
      this.render();
      return;
    }

    if (action === 'dev-jump-late-game' && this.devMode) {
      const cls = this.state?.playerClass ?? this.draftClass;
      this.state = createDevLateGameState(CONTENT, cls);
      this.activeTab = 'directory';
      this.lastZoneId = 'clearance_basement';
      this.lastResolution = null;
      this.combatItemTrayOpen = false;
      this.pendingOverdrinkItemId = null;
      this.confirmNewRun = false;
      this.showCampaignEndScreen = false;
      this.campaignEndShownOnce = false;
      this.overlayQueue.clear();
      this.setToast(
        '[DEV] Jumped to Level 6! Adventure in Clearance Basement to spawn The Lockbox Thermostat Warden.',
        'teal',
      );
      this.persist();
      this.render();
      return;
    }

    if (action === 'advance-reveal') {
      this.advanceRevealScene();
      return;
    }

    if (action === 'dismiss-overlay') {
      this.overlayQueue.dismiss();
      this.maybePlayOverlayAudio();
      this.render();
      return;
    }

    if (action === 'dismiss-popover') {
      this.activePopover = null;
      this.render();
      return;
    }

    if (action === 'inspect-buff') {
      const buffId = el.dataset.buffId;
      if (buffId) {
        this.activePopover = { kind: 'buff', buffId };
        this.render();
      }
      return;
    }

    if (action === 'inspect-skill') {
      const skillId = el.dataset.skillId;
      if (skillId) {
        this.activePopover = { kind: 'skill', skillId };
        this.render();
      }
      return;
    }

    if (action === 'inspect-item') {
      const itemId = el.dataset.itemId;
      if (itemId) {
        this.activePopover = { kind: 'item', itemId };
        this.render();
      }
      return;
    }

    if (action === 'toggle-mute' && this.state) {
      this.state.muted = !this.state.muted;
      this.persist();
      this.render();
      return;
    }

    if (!this.state) return;

    switch (action) {
      case 'switch-tab': {
        const tab = el.dataset.tab as MainTab | undefined;
        if (tab && !this.state.activeCombat && !this.state.activeNonCombat) {
          this.activeTab = tab;
          this.lastResolution = null;
          this.showCampaignEndScreen = false;
          this.pendingOverdrinkItemId = null;
          this.toast = null;
          this.render();
        }
        break;
      }
      case 'dismiss-campaign-end':
        this.showCampaignEndScreen = false;
        if (this.overlayQueue.current()?.kind === 'campaign_complete') {
          this.overlayQueue.dismiss();
        }
        this.lastResolution = null;
        this.activeTab = 'directory';
        this.render();
        break;
      case 'adventure-zone': {
        const zoneId = el.dataset.zoneId;
        if (zoneId) this.doStartAdventure(zoneId, false);
        break;
      }
      case 'adventure-zone-force': {
        const zoneId = el.dataset.zoneId;
        if (zoneId) this.doStartAdventure(zoneId, true);
        break;
      }
      case 'rest-fountain': {
        const res = restAtFountain(this.state, CONTENT);
        if (!res.ok) {
          this.setToast(res.error ?? 'Cannot rest right now.', 'error');
        } else {
          this.lastResolution = null;
          this.activeTab = 'directory';
          this.setToast(res.messages.join(' '), 'teal');
        }
        this.persist();
        this.render();
        break;
      }
      case 'clear-resolution': {
        this.lastResolution = null;
        this.activeTab = 'directory';
        this.render();
        break;
      }
      case 'combat-attack':
        this.doCombatAttack();
        break;
      case 'combat-skill': {
        const skillId = el.dataset.skillId;
        if (skillId) this.doCombatSkill(skillId);
        break;
      }
      case 'toggle-combat-items':
        this.combatItemTrayOpen = !this.combatItemTrayOpen;
        this.render();
        break;
      case 'combat-item': {
        const itemId = el.dataset.itemId;
        if (itemId) this.doCombatItem(itemId);
        break;
      }
      case 'combat-run':
        this.doCombatRun();
        break;
      case 'nc-choice': {
        const choiceId = el.dataset.choiceId;
        if (choiceId) this.doNonCombatChoice(choiceId);
        break;
      }
      case 'equip-item': {
        const itemId = el.dataset.itemId;
        if (!itemId) break;
        const res = equipItem(this.state, itemId, CONTENT);
        this.setToast(res.ok ? res.messages.join(' ') : (res.error ?? 'Cannot equip'), res.ok ? 'teal' : 'error');
        this.persist();
        this.render();
        break;
      }
      case 'unequip-slot': {
        const slot = el.dataset.slot as EquipmentSlot | undefined;
        if (!slot) break;
        const res = unequipItem(this.state, slot, CONTENT);
        this.setToast(res.ok ? res.messages.join(' ') : (res.error ?? 'Cannot unequip'), res.ok ? 'info' : 'error');
        this.persist();
        this.render();
        break;
      }
      case 'consume-item': {
        const itemId = el.dataset.itemId;
        if (!itemId) break;
        const item = CONTENT.items[itemId];
        if (!item) break;
        const check = canConsumeItem(this.state, item);
        if (!check.allowed) {
          this.setToast(check.reason ?? 'Cannot consume.', 'error');
          this.render();
          break;
        }
        if (check.willOverdrink) {
          this.pendingOverdrinkItemId = itemId;
          this.render();
          break;
        }
        this.executeConsume(itemId);
        break;
      }
      case 'confirm-overdrink': {
        const itemId = el.dataset.itemId;
        this.pendingOverdrinkItemId = null;
        if (itemId) this.executeConsume(itemId);
        break;
      }
      case 'cancel-overdrink':
        this.pendingOverdrinkItemId = null;
        this.render();
        break;
      case 'craft-recipe': {
        const recipeId = el.dataset.recipeId;
        if (!recipeId) break;
        const res = craftRecipe(this.state, recipeId, CONTENT);
        this.setToast(res.ok ? res.messages.join(' ') : (res.error ?? 'Cannot craft'), res.ok ? 'teal' : 'error');
        this.persist();
        this.render();
        break;
      }
      case 'cast-buff-skill': {
        const skillId = el.dataset.skillId;
        if (!skillId) break;
        const res = castBuffSkill(this.state, skillId, CONTENT);
        this.setToast(res.ok ? res.messages.join(' ') : (res.error ?? 'Cannot cast buff'), res.ok ? 'teal' : 'error');
        this.persist();
        this.render();
        break;
      }
      case 'accept-quest': {
        const questId = el.dataset.questId;
        if (!questId) break;
        const res = acceptQuest(this.state, questId, CONTENT);
        if (res.ok && CONTENT.quests[questId]?.story) {
          if (!this.state.seenQuestOfferIds.includes(questId)) {
            this.state.seenQuestOfferIds.push(questId);
          }
          this.overlayQueue.enqueue({ kind: 'quest_offer', questId });
        }
        this.setToast(res.ok ? res.messages.join(' ') : (res.error ?? 'Cannot accept quest'), res.ok ? 'teal' : 'error');
        this.persist();
        this.render();
        break;
      }
      case 'buy-item': {
        const shopId = el.dataset.shopId;
        const itemId = el.dataset.itemId;
        if (!shopId || !itemId) break;
        const res = buyShopItem(this.state, shopId, itemId, 1, CONTENT);
        this.setToast(res.ok ? res.messages.join(' ') : (res.error ?? 'Purchase failed'), res.ok ? 'teal' : 'error');
        this.persist();
        this.render();
        break;
      }
      case 'rollover': {
        const res = performRollover(this.state, CONTENT);
        this.lastResolution = null;
        this.combatItemTrayOpen = false;
        this.pendingOverdrinkItemId = null;
        this.setToast(res.messages.join(' '), 'teal');
        this.persist();
        this.render();
        break;
      }
      case 'request-new-run':
        this.confirmNewRun = true;
        this.render();
        break;
      case 'cancel-new-run':
        this.confirmNewRun = false;
        this.render();
        break;
      case 'confirm-new-run':
        clearGameState();
        this.state = null;
        this.confirmNewRun = false;
        this.lastResolution = null;
        this.showCampaignEndScreen = false;
        this.campaignEndShownOnce = false;
        this.overlayQueue.clear();
        this.toast = null;
        this.render();
        break;
    }
  }

  private executeConsume(itemId: string): void {
    if (!this.state) return;
    const snap = this.captureProgressionSnapshot();
    const res = consumeItem(this.state, itemId, CONTENT);
    if (!res.ok) {
      this.setToast(res.error ?? 'Could not consume.', 'error');
    } else if (res.data?.overdrunk) {
      this.setToast(res.messages.join(' '), 'error');
    } else {
      this.enqueueProgressionOverlays(snap);
      this.setToast(res.messages.join(' '), 'teal');
    }
    this.persist();
    this.render();
  }

  private doStartAdventure(zoneId: string, allowLowHp = false): void {
    if (!this.state) return;
    // Never start an adventure behind an active overlay (e.g. Marlene's quest offer)
    if (this.overlayQueue.isOpen() || this.activePopover !== null) {
      return;
    }
    // Guarantee Marlene's quest offer ALWAYS precedes the first encounter / NEW monster card in that zone
    const targetZone = CONTENT.zones[zoneId];
    if (targetZone?.questId) {
      const qState = this.state.quests[targetZone.questId];
      const qDef = CONTENT.quests[targetZone.questId];
      if (
        qState?.status === 'active' &&
        qDef?.story &&
        !this.state.seenQuestOfferIds.includes(qDef.id)
      ) {
        this.state.seenQuestOfferIds.push(qDef.id);
        this.overlayQueue.enqueue({ kind: 'quest_offer', questId: qDef.id });
        this.persist();
        this.render();
        return;
      }
    }
    if (this.state.beatenUp || this.state.hp <= 1) {
      this.setToast(
        'You are Beaten Up (1 HP)! Sit on the Fountain Rim (1m), eat Food, or click Next Day to recover first.',
        'error',
      );
      this.render();
      return;
    }
    if (!allowLowHp && isCriticallyLowHp(this.state, CONTENT)) {
      this.setToast(
        'Critically low HP! Sit on the Fountain Rim (1m) or eat Food first (or click "Venture Anyway").',
        'error',
      );
      this.render();
      return;
    }
    // First entry into The Locked Management Office plays the staged reveal scene before combat
    if (zoneId === 'management_office' && !this.state.revealSeen) {
      this.state.revealSeen = true;
      this.overlayQueue.enqueue({ kind: 'reveal_scene', step: 0 });
      this.persist();
      this.render();
      return;
    }
    this.captureEncounterBaseline(null);
    const res = startAdventure(this.state, zoneId, CONTENT);
    if (!res.ok) {
      this.setToast(res.error ?? 'Cannot adventure here.', 'error');
      this.render();
      return;
    }
    this.lastZoneId = zoneId;
    this.activeTab = 'directory';
    this.combatItemTrayOpen = false;
    this.toast = null;

    if (
      res.data?.kind === 'combat' &&
      res.data.combat?.isNewMonster &&
      res.data.combat.monsterId &&
      !CONTENT.monsters[res.data.combat.monsterId]?.isFinalBoss
    ) {
      this.overlayQueue.enqueue({
        kind: 'new_monster',
        monsterId: res.data.combat.monsterId,
      });
    }

    if (this.encounterBaseline && res.data?.kind === 'combat') {
      this.encounterBaseline.monsterId = res.data.combat?.monsterId ?? null;
    }
    if (res.data?.kind === 'combat' && res.data.combat?.outcome === 'defeat') {
      this.lastResolution = {
        kind: 'defeat',
        zoneId,
        title: 'BEATEN UP!',
        messages: res.messages,
        monsterId: this.encounterBaseline?.monsterId ?? undefined,
      };
    } else {
      this.lastResolution = null;
    }

    this.persist();
    this.render();
  }

  private advanceRevealScene(): void {
    const cur = this.overlayQueue.current();
    if (!cur || cur.kind !== 'reveal_scene') return;
    if (cur.step < REVEAL_TOTAL_STEPS - 1) {
      cur.step += 1;
      this.render();
      return;
    }
    this.overlayQueue.dismiss();
    this.maybePlayOverlayAudio();
    if (
      this.state &&
      !this.state.activeCombat &&
      !this.state.activeNonCombat &&
      !this.state.beatenUp &&
      this.state.hp > 1 &&
      this.state.minutes >= 1 &&
      this.state.unlockedZoneIds.includes('management_office')
    ) {
      this.doStartAdventure('management_office', true);
      return;
    }
    this.render();
  }

  private maybePlayOverlayAudio(): void {
    if (!this.state) return;
    const cur = this.overlayQueue.current();
    if (cur?.kind === 'level_up') {
      const key = `${cur.fromLevel}->${cur.toLevel}`;
      if (this.lastPlayedLevelUpKey !== key) {
        this.lastPlayedLevelUpKey = key;
        playLevelUpJingle(this.state.muted);
      }
    }
  }

  private captureProgressionSnapshot(): {
    level: number;
    learnedSkillIds: string[];
    completedQuestIds: Set<string>;
    activeQuestIds: Set<string>;
    levelStartStats: LevelUpStatSnapshot;
  } {
    const s = this.state!;
    const levelStartStats = s.levelStartStats
      ? { ...s.levelStartStats }
      : estimateLevelStartStats(s, CONTENT);
    return {
      level: s.level,
      learnedSkillIds: [...s.learnedSkillIds],
      completedQuestIds: new Set(
        Object.values(s.quests)
          .filter((q) => q.status === 'completed')
          .map((q) => q.questId),
      ),
      activeQuestIds: new Set(
        Object.values(s.quests)
          .filter((q) => q.status === 'active')
          .map((q) => q.questId),
      ),
      levelStartStats,
    };
  }

  private enqueueProgressionOverlays(snap: {
    level: number;
    learnedSkillIds: string[];
    completedQuestIds: Set<string>;
    activeQuestIds: Set<string>;
    levelStartStats: LevelUpStatSnapshot;
  }): void {
    const s = this.state!;
    const batch: OverlayItem[] = [];

    if (s.level > snap.level) {
      const unlockedSkillIds = s.learnedSkillIds.filter(
        (id) => !snap.learnedSkillIds.includes(id),
      );
      const grantedPerks = getMallPerksForLevelRange(
        s.playerClass,
        snap.level,
        s.level,
        CONTENT,
      );
      const afterStats = captureLevelStatSnapshot(s, CONTENT);
      batch.push({
        kind: 'level_up',
        fromLevel: snap.level,
        toLevel: s.level,
        unlockedSkillIds,
        grantedPerks,
        restoredFullHpMp: true,
        beforeStats: snap.levelStartStats,
        afterStats,
      });
    }

    const newlyCompleted = Object.values(s.quests)
      .filter((q) => q.status === 'completed' && !snap.completedQuestIds.has(q.questId))
      .map((q) => q.questId);

    for (const questId of newlyCompleted) {
      batch.push({ kind: 'quest_turn_in', questId });
    }

    const newlyActivated = Object.values(s.quests)
      .filter((q) => q.status === 'active' && !snap.activeQuestIds.has(q.questId))
      .map((q) => q.questId);

    for (const questId of newlyActivated) {
      if (CONTENT.quests[questId]?.story) {
        if (!s.seenQuestOfferIds.includes(questId)) {
          s.seenQuestOfferIds.push(questId);
        }
        batch.push({ kind: 'quest_offer', questId });
      }
    }

    if (
      newlyCompleted.includes('dethrone_the_wisher') &&
      !this.campaignEndShownOnce
    ) {
      this.campaignEndShownOnce = true;
      batch.push({ kind: 'campaign_complete' });
    }

    if (batch.length > 0) {
      this.overlayQueue.enqueueBatch(batch);
      this.maybePlayOverlayAudio();
    }
  }

  private finishCombatStep(
    zoneId: string,
    outcome: 'ongoing' | 'victory' | 'defeat' | 'ran',
    messages: string[],
    snap: {
      level: number;
      learnedSkillIds: string[];
      completedQuestIds: Set<string>;
      activeQuestIds: Set<string>;
      levelStartStats: LevelUpStatSnapshot;
    },
  ): void {
    this.combatItemTrayOpen = false;
    const monsterId = this.encounterBaseline?.monsterId ?? undefined;
    if (outcome === 'victory') {
      this.enqueueProgressionOverlays(snap);
      this.lastResolution = {
        kind: 'victory',
        zoneId,
        title: 'VICTORY!',
        messages,
        monsterId,
        rewards: this.computeEncounterRewards(),
      };
    } else if (outcome === 'defeat') {
      this.lastResolution = {
        kind: 'defeat',
        zoneId,
        title: 'BEATEN UP!',
        messages,
        monsterId,
      };
    } else if (outcome === 'ran') {
      this.lastResolution = {
        kind: 'ran',
        zoneId,
        title: 'ESCAPED!',
        messages,
        monsterId,
        rewards: this.computeEncounterRewards(),
      };
    }
    this.persist();
    this.render();
  }

  private doCombatAttack(): void {
    if (!this.state?.activeCombat) return;
    const zoneId = this.state.activeCombat.zoneId;
    const snap = this.captureProgressionSnapshot();
    const res = performCombatAction(this.state, { type: 'attack' }, CONTENT);
    if (!res.ok) {
      this.setToast(res.error ?? 'Attack failed.', 'error');
      this.render();
      return;
    }
    this.toast = null;
    this.finishCombatStep(zoneId, res.data!.outcome, res.messages, snap);
  }

  private doCombatSkill(skillId: string): void {
    if (!this.state?.activeCombat) return;
    const zoneId = this.state.activeCombat.zoneId;
    const snap = this.captureProgressionSnapshot();
    const res = performCombatAction(
      this.state,
      { type: 'skill', skillId },
      CONTENT,
    );
    if (!res.ok) {
      this.setToast(res.error ?? 'Skill failed.', 'error');
      this.render();
      return;
    }
    this.toast = null;
    this.finishCombatStep(zoneId, res.data!.outcome, res.messages, snap);
  }

  private doCombatItem(itemId: string): void {
    if (!this.state?.activeCombat) return;
    const zoneId = this.state.activeCombat.zoneId;
    const snap = this.captureProgressionSnapshot();
    const res = performCombatAction(
      this.state,
      { type: 'item', itemId },
      CONTENT,
    );
    if (!res.ok) {
      this.setToast(res.error ?? 'Item failed.', 'error');
      this.render();
      return;
    }
    this.toast = null;
    this.finishCombatStep(zoneId, res.data!.outcome, res.messages, snap);
  }

  private doCombatRun(): void {
    if (!this.state?.activeCombat) return;
    const zoneId = this.state.activeCombat.zoneId;
    const snap = this.captureProgressionSnapshot();
    const res = performCombatAction(this.state, { type: 'run' }, CONTENT);
    if (!res.ok) {
      this.setToast(res.error ?? 'Could not run.', 'error');
      this.render();
      return;
    }
    this.toast = null;
    this.finishCombatStep(zoneId, res.data!.outcome, res.messages, snap);
  }

  private doNonCombatChoice(choiceId: string): void {
    if (!this.state?.activeNonCombat) return;
    const zoneId = this.state.activeNonCombat.zoneId;
    const ncTitle =
      CONTENT.nonCombats[this.state.activeNonCombat.nonCombatId]?.title ??
      'Encounter';
    const snap = this.captureProgressionSnapshot();
    const res = resolveNonCombatChoice(this.state, choiceId, CONTENT);
    if (!res.ok) {
      this.setToast(res.error ?? 'Choice unavailable.', 'error');
      this.render();
      return;
    }
    this.toast = null;
    this.enqueueProgressionOverlays(snap);
    this.lastResolution = {
      kind: 'noncombat',
      zoneId,
      title: ncTitle,
      messages: res.messages,
      rewards: this.computeEncounterRewards(),
    };
    this.persist();
    this.render();
  }

  private captureEncounterBaseline(monsterId: string | null): void {
    if (!this.state) return;
    this.encounterBaseline = {
      monsterId,
      quarters: this.state.quarters,
      primeSubstats: getLevelXpProgress(this.state).currentSubstats,
      inventory: { ...this.state.inventory },
    };
  }

  private computeEncounterRewards(): ResolutionRewards | undefined {
    const base = this.encounterBaseline;
    if (!this.state || !base) return undefined;
    const xpInfo = getLevelXpProgress(this.state);
    const items = Object.entries(this.state.inventory)
      .map(([itemId, qty]) => ({ itemId, qty: qty - (base.inventory[itemId] ?? 0) }))
      .filter((x) => x.qty > 0);
    return {
      quarters: Math.max(0, this.state.quarters - base.quarters),
      xp: Math.max(0, xpInfo.currentSubstats - base.primeSubstats),
      xpStatLabel: xpInfo.prime.charAt(0).toUpperCase() + xpInfo.prime.slice(1),
      items,
    };
  }

  /** One-shot hit/heal feedback: floating numbers + shake, only on renders where HP actually changed. */
  private applyCombatFeedback(): void {
    const combat = this.state?.activeCombat;
    if (!combat || !this.state) {
      this.lastCombatHp = null;
      return;
    }
    // A fight resumed after a reload has no baseline yet: start one so the result card still gets its art.
    if (!this.encounterBaseline) this.captureEncounterBaseline(combat.enemy.monsterId);
    else if (!this.encounterBaseline.monsterId) this.encounterBaseline.monsterId = combat.enemy.monsterId;
    const cur = { monsterId: combat.enemy.monsterId, enemy: combat.enemy.hp, hero: this.state.hp };
    const prev = this.lastCombatHp;
    this.lastCombatHp = cur;
    if (!prev || prev.monsterId !== cur.monsterId) return;
    const pop = (who: 'hero' | 'foe', delta: number): void => {
      if (delta === 0) return;
      const box = this.root.querySelector<HTMLElement>(`[data-combatant="${who}"]`);
      if (!box) return;
      const float = document.createElement('span');
      float.className = `dmg-float ${delta < 0 ? 'heal' : who === 'hero' ? 'hurt' : 'dealt'}`;
      float.textContent = delta < 0 ? `+${-delta}` : `-${delta}`;
      float.setAttribute('aria-hidden', 'true');
      box.appendChild(float);
      if (delta > 0) box.classList.add('is-hit');
    };
    pop('foe', prev.enemy - cur.enemy);
    pop('hero', prev.hero - cur.hero);
  }

  /** On phone widths, bring a newly started encounter (or its result) into view under the sticky strip. */
  private autoScrollEncounter(): void {
    const s = this.state;
    const res = this.lastResolution;
    const key = s?.activeCombat
      ? `c:${s.activeCombat.enemy.monsterId}`
      : s?.activeNonCombat
        ? `n:${s.activeNonCombat.nonCombatId}`
        : res
          ? `r:${res.kind}:${res.title}:${res.messages.join('|').length}`
          : null;
    const changed = key !== null && key !== this.lastEncounterKey;
    this.lastEncounterKey = key;
    // The rubber-stamp pop plays once per new result, not on every re-render.
    if (changed) this.root.querySelector('.result-stamp')?.classList.add('stamp-anim');
    if (!changed || typeof window === 'undefined' || !window.matchMedia?.('(max-width: 960px)').matches) return;
    const target = this.root.querySelector<HTMLElement>('.combat-stage, .encounter-panel');
    if (!target) return;
    const strip = this.root.querySelector<HTMLElement>('.mobile-status-strip');
    const stripBottom = strip ? strip.getBoundingClientRect().height + 8 : 0;
    const top = target.getBoundingClientRect().top;
    if (top > window.innerHeight * 0.5 || top < stripBottom) {
      // Instant jump: a smooth scroll can be cut short by the next full re-render.
      window.scrollTo(0, Math.max(0, window.scrollY + top - stripBottom));
    }
  }

  private render(): void {
    if (!this.state) {
      this.root.innerHTML = `
        ${renderGlobalSvgDefs()}
        <div class="app-shell">
          ${renderCreationScreen(this.draftName, this.draftClass, CONTENT, this.devMode)}
        </div>
      `;
      return;
    }

    const activeOverlay = this.overlayQueue.current();
    const overlayHtml = this.activePopover
      ? renderInfoPopover(this.activePopover, this.state, CONTENT)
      : activeOverlay
        ? renderOverlayModal(
            activeOverlay,
            this.state,
            CONTENT,
            Math.max(0, this.overlayQueue.size() - 1),
            this.confirmNewRun,
          )
        : '';

    this.root.innerHTML = `
      ${renderGlobalSvgDefs()}
      <div class="app-shell">
        <header class="mall-banner">
          <div class="mall-banner-title">
            <span>ANCHOR STORE '97</span>
            <span class="banner-stamp">OCT 17, 1997</span>
          </div>
          <div class="banner-meta">
            <span>Day ${this.state.day}</span>
            <span>&bull;</span>
            <span>Total Minutes Spent: ${this.state.totalMinutesSpent}</span>
            <span class="kbd-hint">&bull;</span>
            <span class="kbd-hint">Keys: <span class="kbd">1</span>-<span class="kbd">5</span> Combat, <span class="kbd">Space</span> Again</span>
          </div>
        </header>

        ${renderMobileStatusStrip(this.state, CONTENT)}

        <div class="three-pane">
          ${renderLeftSidebar(this.state, CONTENT, this.confirmNewRun)}
          ${renderCenterViewport({
            state: this.state,
            content: CONTENT,
            activeTab: this.activeTab,
            lastZoneId: this.lastZoneId,
            toast: this.toast,
            combatItemTrayOpen: this.combatItemTrayOpen,
            pendingOverdrinkItemId: this.pendingOverdrinkItemId,
            lastResolution: this.lastResolution,
            showCampaignEndScreen: this.showCampaignEndScreen,
          })}
          ${renderRightPane(this.state, CONTENT, this.devMode)}
        </div>
      </div>
      ${overlayHtml}
    `;

    const combatLog = this.root.querySelector<HTMLElement>('#combat-log-box');
    if (combatLog) {
      combatLog.scrollTop = combatLog.scrollHeight;
    }
    this.applyCombatFeedback();
    this.autoScrollEncounter();
  }
}
