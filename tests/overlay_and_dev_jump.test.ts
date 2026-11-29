import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  checkBossRequirement,
  createDevLateGameState,
  createDevOfficeDoorState,
  createDevZone7State,
  performCombatAction,
  startAdventure,
} from '../src/engine/index';
import {
  OverlayQueue,
  decideModalKeydown,
  renderOverlayModal,
} from '../src/ui/overlayQueue';
import { isDevUrlEnabled } from '../src/ui/app';
import { renderCreationScreen } from '../src/ui/renderCreation';
import { renderRightPane } from '../src/ui/renderRightPane';

describe('Overlay Queue, Modal Input Capture & ?dev=1 Late-Game Jump', () => {
  it('enforces single-overlay-at-a-time ordering: NEW monster -> level-up -> quest turn-in -> campaign end', () => {
    const queue = new OverlayQueue();
    expect(queue.isOpen()).toBe(false);
    expect(queue.current()).toBeNull();

    // Enqueue out of order (simulating a single boss kill triggering all post-win overlays together)
    queue.enqueueBatch([
      { kind: 'campaign_complete' },
      { kind: 'quest_turn_in', questId: 'thaw_the_thermostat' },
      { kind: 'level_up', fromLevel: 5, toLevel: 6, unlockedSkillIds: ['polyester_uniform'] },
    ]);

    expect(queue.size()).toBe(3);
    expect(queue.current()?.kind).toBe('level_up');

    queue.dismiss();
    expect(queue.current()?.kind).toBe('quest_turn_in');

    queue.dismiss();
    expect(queue.current()?.kind).toBe('campaign_complete');

    queue.dismiss();
    expect(queue.isOpen()).toBe(false);
    expect(queue.current()).toBeNull();

    // NEW monster card takes highest priority when queued
    queue.enqueue({ kind: 'quest_turn_in', questId: 'clear_the_drain' });
    queue.enqueue({ kind: 'new_monster', monsterId: 'feral_pigeon_mob' });
    expect(queue.current()?.kind).toBe('new_monster');
  });

  it('captures modal keyboard input so Space/Enter dismisses overlay without leaking to gameplay', () => {
    // With overlay open: Space/Enter/Escape dismisses and blocks game input
    expect(decideModalKeydown(' ', true, false)).toEqual({
      handled: true,
      dismissOverlay: true,
      blockGameInput: true,
    });
    expect(decideModalKeydown('Enter', true, false)).toEqual({
      handled: true,
      dismissOverlay: true,
      blockGameInput: true,
    });
    expect(decideModalKeydown('Escape', true, false)).toEqual({
      handled: true,
      dismissOverlay: true,
      blockGameInput: true,
    });
    // Combat shortcut keys '1'-'5' are blocked while overlay is open
    for (const k of ['1', '2', '3', '4', '5']) {
      expect(decideModalKeydown(k, true, false).blockGameInput).toBe(true);
    }

    // With confirmation dialog open (e.g. overdrink confirm): Escape cancels, Space/1-5 blocked
    expect(decideModalKeydown('Escape', false, true)).toEqual({
      handled: true,
      cancelDialog: true,
      blockGameInput: true,
    });
    expect(decideModalKeydown(' ', false, true).blockGameInput).toBe(true);

    // With no modal open: game input flows through
    expect(decideModalKeydown(' ', false, false).blockGameInput).toBe(false);
    expect(decideModalKeydown('1', false, false).blockGameInput).toBe(false);
  });

  it('renders overlay modals cleanly for NEW monster, level-up, quest turn-in, and campaign complete', () => {
    const state = createDevLateGameState(CONTENT, 'security');

    const newHtml = renderOverlayModal(
      { kind: 'new_monster', monsterId: 'thermostat_warden' },
      state,
      CONTENT,
      0,
    );
    expect(newHtml).toContain('role="dialog"');
    expect(newHtml).toContain('NEW!');
    expect(newHtml).toContain('The Lockbox Thermostat Warden');

    const turnInHtml = renderOverlayModal(
      { kind: 'quest_turn_in', questId: 'thaw_the_thermostat' },
      state,
      CONTENT,
      1,
    );
    expect(turnInHtml).toContain('CLUE FILED');
    expect(turnInHtml).toContain('Frost-Rimmed Surge Can');
    expect(turnInHtml).toContain('+1 more');

    state.revealSeen = true;
    const endHtml = renderOverlayModal({ kind: 'campaign_complete' }, state, CONTENT, 0);
    expect(endHtml).toContain('Attention shoppers, the mall is now closing.');
    expect(endHtml).toContain('Rewind Booth (coming soon)');
  });

  it('?dev=1 late-game jump loads Level 6 ready to spawn The Lockbox Thermostat Warden immediately', () => {
    expect(isDevUrlEnabled('')).toBe(false);
    expect(isDevUrlEnabled('?foo=bar')).toBe(false);
    expect(isDevUrlEnabled('?dev=1')).toBe(true);
    expect(isDevUrlEnabled('?foo=1&dev=1')).toBe(true);

    const state = createDevLateGameState(CONTENT, 'security');
    expect(state.level).toBe(6);
    expect(state.unlockedZoneIds).toContain('clearance_basement');
    expect(state.caseFileEntries.length).toBe(5);
    expect(state.quests.thaw_the_thermostat?.status).toBe('active');
    expect(state.quests.thaw_the_thermostat?.progress).toBe(20);
    expect(checkBossRequirement(state, CONTENT.quests.thaw_the_thermostat, CONTENT).met).toBe(true);

    // Very next Adventure in Clearance Basement MUST spawn The Lockbox Thermostat Warden as a NEW monster
    const adv = startAdventure(state, 'clearance_basement', CONTENT);
    expect(adv.ok).toBe(true);
    expect(adv.data?.kind).toBe('combat');
    expect(state.activeCombat?.enemy.monsterId).toBe('thermostat_warden');
    expect(adv.data?.combat?.isNewMonster).toBe(true);

    // Defeating the Warden finishes Thaw the Thermostat and records Clue #6
    state.activeCombat!.enemy.hp = 1;
    const kill = performCombatAction(state, { type: 'item', itemId: 'grease_grenade' }, CONTENT);
    expect(kill.data?.outcome).toBe('victory');
    expect(state.quests.thaw_the_thermostat.status).toBe('completed');
    expect(state.caseFileEntries.length).toBe(6);

    // Dev buttons are hidden by default and only rendered when devMode=true
    expect(renderCreationScreen('', 'security', CONTENT, false)).not.toContain('dev-jump-zone-7');
    expect(renderCreationScreen('', 'security', CONTENT, true)).toContain('dev-jump-zone-7');
    expect(renderCreationScreen('', 'security', CONTENT, false)).not.toContain('dev-jump-office');
    expect(renderCreationScreen('', 'security', CONTENT, true)).toContain('dev-jump-office');
    expect(renderCreationScreen('', 'security', CONTENT, false)).not.toContain('dev-jump-late-game');
    expect(renderCreationScreen('', 'security', CONTENT, true)).toContain('dev-jump-late-game');
    expect(renderRightPane(state, CONTENT, false)).not.toContain('dev-jump-zone-7');
    expect(renderRightPane(state, CONTENT, true)).toContain('dev-jump-zone-7');
    expect(renderRightPane(state, CONTENT, false)).not.toContain('dev-jump-office');
    expect(renderRightPane(state, CONTENT, true)).toContain('dev-jump-office');
    expect(renderRightPane(state, CONTENT, false)).not.toContain('dev-jump-late-game');
    expect(renderRightPane(state, CONTENT, true)).toContain('dev-jump-late-game');
  });

  it('?dev=1 Jump (a) loads Level 6 at the start of Zone 7 with Zones 1-6 cleared and Quest 7 active', () => {
    const z7 = createDevZone7State(CONTENT, 'goth');
    expect(z7.level).toBe(6);
    expect(z7.quests.thaw_the_thermostat?.status).toBe('completed');
    expect(z7.caseFileEntries.length).toBe(6);
    expect(z7.unlockedZoneIds).toContain('novelty_wing');
    expect(z7.quests.banish_lava_lamp_cult?.status).toBe('active');
    expect(z7.quests.banish_lava_lamp_cult?.progress).toBe(0);
    // Zone 7 monsters are unseen so their NEW! cards fire on encounter
    expect(z7.seenMonsterIds).not.toContain('sentient_jnco_jeans');
    const adv = startAdventure(z7, 'novelty_wing', CONTENT);
    expect(adv.ok, adv.error).toBe(true);
  });

  it('?dev=1 Jump (b) loads Level 10 with all 5 shutters open, 9 clues, and revealSeen=false outside Management Office', () => {
    const office = createDevOfficeDoorState(CONTENT, 'goth');
    expect(office.level).toBe(10);
    expect(office.openedShutters).toHaveLength(5);
    expect(office.caseFileEntries).toHaveLength(9);
    expect(office.unlockedZoneIds).toContain('management_office');
    expect(office.quests.climb_the_tower?.status).toBe('completed');
    expect(office.quests.dethrone_the_wisher?.status).toBe('active');
    expect(office.revealSeen).toBe(false);
    expect(office.seenMonsterIds).not.toContain('the_wisher_boss');
    expect(office.learnedSkillIds).toContain('backroom_void');
  });
});
