import { CONTENT } from '../content/index';
import type { EquipmentSlot, PlayerClass } from '../content/types';
import {
  acceptQuest,
  buyShopItem,
  canConsumeItem,
  consumeItem,
  craftRecipe,
  createNewCharacter,
  equipItem,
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
} from './renderCenter';
import { clearGameState, loadGameState, saveGameState } from './storage';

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

  constructor(root: HTMLElement) {
    this.root = root;
    this.state = loadGameState();
    if (this.state) {
      syncMigratedState(this.state, CONTENT);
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
      const target = (e.target as HTMLElement).closest<HTMLElement>('[data-action]');
      if (!target) return;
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

    if (this.state.activeCombat) {
      if (e.key === '1') {
        e.preventDefault();
        this.doCombatAttack();
      } else if (e.key === '2' || e.key === '3') {
        const combatSkills = this.state.learnedSkillIds
          .map((id) => CONTENT.skills[id])
          .filter((s) => s && s.type === 'combat' && s.combat);
        const skill = combatSkills[Number(e.key) - 2];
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
      case 'accept-quest': {
        const questId = el.dataset.questId;
        if (!questId) break;
        const res = acceptQuest(this.state, questId, CONTENT);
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
        this.toast = null;
        this.render();
        break;
    }
  }

  private executeConsume(itemId: string): void {
    if (!this.state) return;
    const res = consumeItem(this.state, itemId, CONTENT);
    if (!res.ok) {
      this.setToast(res.error ?? 'Could not consume.', 'error');
    } else if (res.data?.overdrunk) {
      this.setToast(res.messages.join(' '), 'error');
    } else {
      this.setToast(res.messages.join(' '), 'teal');
    }
    this.persist();
    this.render();
  }

  private doStartAdventure(zoneId: string, allowLowHp = false): void {
    if (!this.state) return;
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

    if (res.data?.kind === 'combat' && res.data.combat?.outcome === 'defeat') {
      this.lastResolution = {
        kind: 'defeat',
        zoneId,
        title: 'BEATEN UP!',
        messages: res.messages,
      };
    } else {
      this.lastResolution = null;
    }

    this.persist();
    this.render();
  }

  private finishCombatStep(
    zoneId: string,
    outcome: 'ongoing' | 'victory' | 'defeat' | 'ran',
    messages: string[],
  ): void {
    this.combatItemTrayOpen = false;
    if (outcome === 'victory') {
      if (
        this.state?.quests.thaw_the_thermostat?.status === 'completed' &&
        !this.campaignEndShownOnce
      ) {
        this.campaignEndShownOnce = true;
        this.showCampaignEndScreen = true;
        this.lastResolution = null;
      } else {
        this.lastResolution = {
          kind: 'victory',
          zoneId,
          title: 'VICTORY!',
          messages,
        };
      }
    } else if (outcome === 'defeat') {
      this.lastResolution = {
        kind: 'defeat',
        zoneId,
        title: 'BEATEN UP!',
        messages,
      };
    } else if (outcome === 'ran') {
      this.lastResolution = {
        kind: 'ran',
        zoneId,
        title: 'ESCAPED!',
        messages,
      };
    }
    this.persist();
    this.render();
  }

  private doCombatAttack(): void {
    if (!this.state?.activeCombat) return;
    const zoneId = this.state.activeCombat.zoneId;
    const res = performCombatAction(this.state, { type: 'attack' }, CONTENT);
    if (!res.ok) {
      this.setToast(res.error ?? 'Attack failed.', 'error');
      this.render();
      return;
    }
    this.toast = null;
    this.finishCombatStep(zoneId, res.data!.outcome, res.messages);
  }

  private doCombatSkill(skillId: string): void {
    if (!this.state?.activeCombat) return;
    const zoneId = this.state.activeCombat.zoneId;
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
    this.finishCombatStep(zoneId, res.data!.outcome, res.messages);
  }

  private doCombatItem(itemId: string): void {
    if (!this.state?.activeCombat) return;
    const zoneId = this.state.activeCombat.zoneId;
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
    this.finishCombatStep(zoneId, res.data!.outcome, res.messages);
  }

  private doCombatRun(): void {
    if (!this.state?.activeCombat) return;
    const zoneId = this.state.activeCombat.zoneId;
    const res = performCombatAction(this.state, { type: 'run' }, CONTENT);
    if (!res.ok) {
      this.setToast(res.error ?? 'Could not run.', 'error');
      this.render();
      return;
    }
    this.toast = null;
    this.finishCombatStep(zoneId, res.data!.outcome, res.messages);
  }

  private doNonCombatChoice(choiceId: string): void {
    if (!this.state?.activeNonCombat) return;
    const zoneId = this.state.activeNonCombat.zoneId;
    const ncTitle =
      CONTENT.nonCombats[this.state.activeNonCombat.nonCombatId]?.title ??
      'Encounter';
    const res = resolveNonCombatChoice(this.state, choiceId, CONTENT);
    if (!res.ok) {
      this.setToast(res.error ?? 'Choice unavailable.', 'error');
      this.render();
      return;
    }
    this.toast = null;
    this.lastResolution = {
      kind: 'noncombat',
      zoneId,
      title: ncTitle,
      messages: res.messages,
    };
    this.persist();
    this.render();
  }

  private render(): void {
    if (!this.state) {
      this.root.innerHTML = `
        ${renderGlobalSvgDefs()}
        <div class="app-shell">
          ${renderCreationScreen(this.draftName, this.draftClass, CONTENT)}
        </div>
      `;
      return;
    }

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
            <span>&bull;</span>
            <span>Keys: <span class="kbd">1</span>-<span class="kbd">5</span> Combat, <span class="kbd">Space</span> Again</span>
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
          ${renderRightPane(this.state, CONTENT)}
        </div>
      </div>
    `;

    const combatLog = this.root.querySelector<HTMLElement>('#combat-log-box');
    if (combatLog) {
      combatLog.scrollTop = combatLog.scrollHeight;
    }
  }
}
