import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  addItem,
  advanceQuestProgress,
  createNewCharacter,
  performCombatAction,
  startCombat,
} from '../src/engine/index';
import {
  OverlayQueue,
  REVEAL_TOTAL_STEPS,
  renderOverlayModal,
} from '../src/ui/overlayQueue';
import { renderCenterViewport } from '../src/ui/renderCenter';

function makeBossReadyState() {
  const state = createNewCharacter(
    { name: 'FinalHero', playerClass: 'security', seed: 199705 },
    CONTENT,
  );
  state.level = 10;
  state.substats = { guts: 900, edge: 600, hustle: 600 };
  state.learnedSkillIds = [
    'maglite_bonk',
    'food_court_clearance',
    'write_a_citation',
    'polyester_uniform',
    'mall_walker_pace',
    'citizens_arrest',
  ];
  state.hp = 260;
  state.mp = 140;
  state.unlockedZoneIds = Object.keys(CONTENT.zones);
  state.openedShutters = ['grease', 'ac', 'static', 'perfume', 'cringe'];
  state.quests.dethrone_the_wisher = {
    questId: 'dethrone_the_wisher',
    status: 'active',
    progress: 0,
    bossDefeated: false,
  };
  return state;
}

describe('Part B3: Staged Reveal Scene & 3-Phase Final Boss', () => {
  it('renders all 4 staged reveal beats with every collected Case File clue called back and Marlene beat', () => {
    const state = makeBossReadyState();
    // Complete all 9 prior quests to gather all 9 clues
    const clueQuestIds = [
      'clear_the_drain',
      'break_sample_cartel',
      'spritzer_gauntlet',
      'rewind_cursed_tape',
      'beat_the_high_score',
      'thaw_the_thermostat',
      'banish_lava_lamp_cult',
      'crack_contraband_ring',
      'climb_the_tower',
    ];
    for (const qId of clueQuestIds) {
      const def = CONTENT.quests[qId];
      state.quests[qId] = { questId: qId, status: 'active', progress: 0, bossDefeated: false };
      advanceQuestProgress(state, qId, def.targetProgress, CONTENT, Boolean(def.bossMonsterId));
    }
    expect(state.caseFileEntries.length).toBe(9);

    const queue = new OverlayQueue();
    queue.enqueueBatch([
      { kind: 'new_monster', monsterId: 'the_wisher_boss' },
      { kind: 'reveal_scene', step: 0 },
    ]);
    expect(queue.current()?.kind).toBe('reveal_scene');

    // Step 0: CRT monitor wall referencing the player's own climb
    const step0 = renderOverlayModal({ kind: 'reveal_scene', step: 0 }, state, CONTENT, 0);
    expect(step0).toContain('SCENE 1 / 4');
    expect(step0).toContain('FinalHero');
    expect(step0).toContain('Trinitron');

    // Step 1: Chair turns around + bespoke SVG portrait + villain reveal & GDD backstory
    const step1 = renderOverlayModal({ kind: 'reveal_scene', step: 1 }, state, CONTENT, 0);
    expect(step1).toContain('SCENE 2 / 4');
    expect(step1).toContain(CONTENT.reveal!.villainName);
    expect(step1).toContain('frosted tips');
    expect(step1).toContain('puka shell');
    expect(step1).toContain('Mortal Kombat II');
    expect(step1).toContain('boss-reveal-portrait-svg');

    // Step 2: Every collected clue gets its own callback line
    const step2 = renderOverlayModal({ kind: 'reveal_scene', step: 2 }, state, CONTENT, 0);
    expect(step2).toContain('SCENE 3 / 4');
    for (const entry of state.caseFileEntries) {
      expect(step2).toContain(entry.title);
      const callback = CONTENT.reveal!.clueCallbacks[entry.clueItemId!];
      expect(callback).toBeDefined();
      expect(step2).toContain(callback.slice(1, 24));
    }

    // Step 3: Marlene's earned beat
    const step3 = renderOverlayModal({ kind: 'reveal_scene', step: 3 }, state, CONTENT, 0);
    expect(step3).toContain(`SCENE ${REVEAL_TOTAL_STEPS} / ${REVEAL_TOTAL_STEPS}`);
    expect(step3).toContain('Marlene Novak');
    expect(step3).toContain('Suncoast');
    expect(step3).toContain('Confront Him!');
  });

  it('runs all 3 final boss phases: Phase 1 element shift, Phase 2 telegraphed MK II Combo + Run disabled + Stun cancel, Phase 3 one-time Surge heal', () => {
    const state = makeBossReadyState();
    state.revealSeen = true;

    const start = startCombat(state, 'management_office', 'the_wisher_boss', CONTENT);
    expect(start.ok).toBe(true);
    const enemy = state.activeCombat!.enemy;
    expect(enemy.isFinalBoss).toBe(true);
    expect(enemy.cannotRun).toBe(true);
    expect(enemy.bossPhase).toBe(1);
    expect(enemy.name).toBe(CONTENT.reveal!.villainDisplayName);

    // Run Away is disabled in combat engine and UI
    const runRes = performCombatAction(state, { type: 'run' }, CONTENT);
    expect(runRes.ok).toBe(false);
    expect(runRes.error).toContain("can't Run Away");

    const combatHtml = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'directory',
      lastZoneId: 'management_office',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: null,
      showCampaignEndScreen: false,
    });
    expect(combatHtml).toContain('Run Locked');
    expect(combatHtml).toContain("Phase 1: Peaked in &#39;97");

    // Phase 1 shifts elements each round
    const seenElements = new Set<string>([enemy.element]);
    addItem(state, 'mall_nurse_bandage', 10);
    for (let r = 0; r < 5; r++) {
      // Use bandage so enemy stays in Phase 1 while attacking & shifting element
      state.hp = 260;
      performCombatAction(state, { type: 'item', itemId: 'mall_nurse_bandage' }, CONTENT);
      seenElements.add(enemy.element);
    }
    expect(seenElements.size).toBe(5);

    // Push into Phase 2 (<= 67% HP) -> triggers Phase 2 & telegraphing
    enemy.hp = Math.floor(enemy.maxHp * 0.65);
    state.hp = 260;
    const p2Step = performCombatAction(state, { type: 'item', itemId: 'mall_nurse_bandage' }, CONTENT);
    expect(enemy.bossPhase).toBe(2);
    expect(enemy.bossTelegraphing).toBe(true);
    expect(p2Step.messages.some((m) => m.includes('PHASE 2'))).toBe(true);

    // Stun cancels telegraphed MK II Combo!
    enemy.stunTurns = 1;
    const stunCancelStep = performCombatAction(
      state,
      { type: 'item', itemId: 'mall_nurse_bandage' },
      CONTENT,
    );
    expect(enemy.bossTelegraphing).toBe(false);
    expect(stunCancelStep.messages.some((m) => m.includes('COMBO BROKEN'))).toBe(true);

    // Push into Phase 3 (<= 34% HP) -> drinks Surge ONCE to heal
    enemy.hp = Math.floor(enemy.maxHp * 0.30);
    const hpBeforeP3 = enemy.hp;
    const p3Step = performCombatAction(state, { type: 'item', itemId: 'mall_nurse_bandage' }, CONTENT);
    expect(enemy.bossPhase).toBe(3);
    expect(enemy.bossHealedOnce).toBe(true);
    expect(enemy.hp).toBeGreaterThan(hpBeforeP3);
    expect(p3Step.messages.some((m) => m.includes('Surge'))).toBe(true);

    // Dropping below 34% a second time does NOT heal again
    enemy.hp = 20;
    const secondLow = performCombatAction(state, { type: 'item', itemId: 'mall_nurse_bandage' }, CONTENT);
    expect(enemy.hp).toBe(20);
    expect(secondLow.messages.some((m) => m.includes('chugs'))).toBe(false);

    // Finishing the boss completes dethrone_the_wisher
    enemy.hp = 1;
    const finish = performCombatAction(state, { type: 'skill', skillId: 'citizens_arrest' }, CONTENT);
    expect(finish.data?.outcome).toBe('victory');
    expect(state.quests.dethrone_the_wisher.status).toBe('completed');
  });

  it('shows a defeat taunt and practical strategy hint when losing to the final boss, and allows retry', () => {
    const state = makeBossReadyState();
    state.revealSeen = true;
    state.hp = 1;
    startCombat(state, 'management_office', 'the_wisher_boss', CONTENT);
    // Ensure defeat happens even if player won initiative
    if (state.activeCombat) {
      state.hp = 1;
      state.substats.hustle = 0; // make sure boss lands
      let outcome = 'ongoing';
      let lastMessages: string[] = [];
      for (let i = 0; i < 6 && outcome === 'ongoing'; i++) {
        const res = performCombatAction(state, { type: 'attack' }, CONTENT);
        outcome = res.data?.outcome ?? 'ongoing';
        lastMessages = res.messages;
      }
      expect(outcome).toBe('defeat');
      expect(state.beatenUp).toBe(true);
      expect(state.hp).toBe(1);
      expect(lastMessages.some((m) => m.includes('Strategy Hint:'))).toBe(true);
    } else {
      // Lost on opening initiative hit
      expect(state.beatenUp).toBe(true);
      expect(state.log.some((l) => l.message.includes('Strategy Hint:'))).toBe(true);
    }

    // Losing to the final boss triggers Marlene's emergency supply drop and Rattled retry debuff
    expect(state.finalBossLosses).toBe(1);
    expect(state.inventory.security_trauma_kit).toBeGreaterThanOrEqual(2);
    expect(state.inventory.fluorescent_static_tube).toBeGreaterThanOrEqual(1);
    state.beatenUp = false;
    state.hp = 260;
    const retry = startCombat(state, 'management_office', 'the_wisher_boss', CONTENT);
    expect(retry.ok).toBe(true);
    expect(state.activeCombat!.enemy.maxHp).toBeLessThan(CONTENT.monsters.the_wisher_boss.maxHp);
    expect(retry.messages.some((m) => m.includes('Rattled'))).toBe(true);
  });

  it('never skips final boss phases or the Phase 3 Surge heal even under massive overkill hits', () => {
    const goth = createNewCharacter(
      { name: 'OverkillGoth', playerClass: 'goth', seed: 199799 },
      CONTENT,
    );
    goth.level = 10;
    // Absurd Edge so a single Backroom Void would deal 1000+ raw damage
    goth.substats = { guts: 900, edge: 250000, hustle: 900 };
    goth.learnedSkillIds = [
      'sarcastic_sigh',
      'caffeinated_alchemy',
      'wallet_chain_lash',
      'dead_inside',
      'blast_bad_muzak',
      'backroom_void',
    ];
    goth.hp = 999;
    goth.mp = 999;
    goth.revealSeen = true;
    goth.unlockedZoneIds = Object.keys(CONTENT.zones);
    goth.openedShutters = ['grease', 'ac', 'static', 'perfume', 'cringe'];
    goth.quests.dethrone_the_wisher = {
      questId: 'dethrone_the_wisher',
      status: 'active',
      progress: 0,
      bossDefeated: false,
    };

    startCombat(goth, 'management_office', 'the_wisher_boss', CONTENT);
    const enemy = goth.activeCombat!.enemy;
    const p2Floor = Math.floor(enemy.maxHp * 0.67);
    const p3Floor = Math.floor(enemy.maxHp * 0.34);

    // Hit 1 in Phase 1: must stop at Phase 2 floor and transition to Phase 2 (cannot jump to Phase 3 or die)
    const r1 = performCombatAction(goth, { type: 'skill', skillId: 'backroom_void' }, CONTENT);
    expect(r1.data?.outcome).toBe('ongoing');
    expect(enemy.hp).toBe(p2Floor);
    expect(enemy.bossPhase).toBe(2);
    expect(enemy.bossHealedOnce).toBe(false);
    expect(r1.messages.some((m) => m.includes('PHASE 2'))).toBe(true);

    // Hit 2 in Phase 2: must stop at Phase 3 floor, transition to Phase 3, and ALWAYS trigger the Surge heal
    goth.hp = 999;
    goth.mp = 999;
    const r2 = performCombatAction(goth, { type: 'skill', skillId: 'backroom_void' }, CONTENT);
    expect(r2.data?.outcome).toBe('ongoing');
    expect(enemy.bossPhase).toBe(3);
    expect(enemy.bossHealedOnce).toBe(true);
    expect(enemy.hp).toBeGreaterThan(p3Floor);
    expect(r2.messages.some((m) => m.includes('Surge'))).toBe(true);

    // Hit 3 in Phase 3: now the boss can finally be defeated
    goth.hp = 999;
    goth.mp = 999;
    const r3 = performCombatAction(goth, { type: 'skill', skillId: 'backroom_void' }, CONTENT);
    expect(r3.data?.outcome).toBe('victory');
    expect(goth.quests.dethrone_the_wisher.status).toBe('completed');
  });
});
