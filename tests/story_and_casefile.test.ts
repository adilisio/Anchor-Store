import { describe, expect, it } from 'vitest';
import { CONTENT, INFO_DESK_NPC } from '../src/content/index';
import {
  advanceQuestProgress,
  createNewCharacter,
} from '../src/engine/index';
import { renderInfoDeskClerkSvg } from '../src/ui/art/npcSvg';
import { OverlayQueue, renderOverlayModal } from '../src/ui/overlayQueue';
import { renderCenterViewport } from '../src/ui/renderCenter';
import { renderCreationScreen } from '../src/ui/renderCreation';

describe('Part 1: Info Desk NPC, Quest Story Scenes, Creation Throughline & Case File Journal', () => {
  it('defines Marlene Novak with SVG portrait, name tag, catchphrase, and throughline', () => {
    expect(INFO_DESK_NPC.name).toBe('Marlene Novak');
    expect(INFO_DESK_NPC.nameTag).toContain('MARLENE');
    expect(INFO_DESK_NPC.catchphrase.length).toBeGreaterThan(5);

    const svg = renderInfoDeskClerkSvg(96);
    expect(svg).toContain('<svg');
    expect(svg).toContain('url(#wobbly-ink)');
    expect(svg).toContain('INFO DESK');

    const creationHtml = renderCreationScreen('', 'security', CONTENT);
    expect(creationHtml).toContain('trapped inside too');
    expect(creationHtml).toContain(INFO_DESK_NPC.nameTag);
    expect(creationHtml).toContain(INFO_DESK_NPC.catchphrase);
  });

  it('gives all 9 quests a named mall person, concrete problem, offer scene, turn-in scene, and clue', () => {
    const questIds = [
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
    const npcNames = new Set<string>();

    for (const id of questIds) {
      const q = CONTENT.quests[id];
      expect(q.story, `${id} missing story`).toBeDefined();
      expect(q.story!.npcName.length).toBeGreaterThan(3);
      expect(q.story!.problemSummary.length).toBeGreaterThan(20);
      expect(q.story!.offerLines.length).toBeGreaterThanOrEqual(2);
      expect(q.story!.turnInLines.length).toBeGreaterThanOrEqual(2);
      expect(q.clue, `${id} missing clue`).toBeDefined();
      npcNames.add(q.story!.npcName);
    }

    expect(npcNames.size).toBe(9);
  });

  it('queues quest_turn_in before quest_offer and renders Marlene dialogue in both overlays and the Case File', () => {
    const state = createNewCharacter({ name: 'Reporter', playerClass: 'goth', seed: 1997 }, CONTENT);
    advanceQuestProgress(state, 'clear_the_drain', 6, CONTENT, false);

    // Completed quest stores re-readable offer & turn-in scenes in Case File
    const entry = state.caseFileEntries.find((e) => e.questId === 'clear_the_drain');
    expect(entry).toBeDefined();
    expect(entry!.offerLines?.length).toBeGreaterThanOrEqual(2);
    expect(entry!.turnInLines?.length).toBeGreaterThanOrEqual(2);

    // OverlayQueue strict order: level_up -> quest_turn_in -> quest_offer -> campaign_complete
    const queue = new OverlayQueue();
    queue.enqueueBatch([
      { kind: 'campaign_complete' },
      { kind: 'quest_offer', questId: 'break_sample_cartel' },
      { kind: 'quest_turn_in', questId: 'clear_the_drain' },
      { kind: 'level_up', fromLevel: 1, toLevel: 2, unlockedSkillIds: ['caffeinated_alchemy'] },
    ]);
    expect(queue.current()?.kind).toBe('level_up');
    queue.dismiss();
    expect(queue.current()?.kind).toBe('quest_turn_in');
    const turnInHtml = renderOverlayModal(queue.current()!, state, CONTENT, queue.size() - 1);
    expect(turnInHtml).toContain('Toby Alvarez');
    expect(turnInHtml).toContain('CLUE FILED');
    queue.dismiss();
    expect(queue.current()?.kind).toBe('quest_offer');
    const offerHtml = renderOverlayModal(queue.current()!, state, CONTENT, queue.size() - 1);
    expect(offerHtml).toContain('Denise Kowalski');
    expect(offerHtml).toContain('MARLENE');
    queue.dismiss();
    expect(queue.current()?.kind).toBe('campaign_complete');

    // Info Desk renders Marlene portrait & re-readable Case File transcript
    const infoHtml = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'infodesk',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: null,
      showCampaignEndScreen: false,
    });
    expect(infoHtml).toContain('Marlene Novak');
    expect(infoHtml).toContain('Re-read Desk Transcript');
    expect(infoHtml).toContain('Clue #1: Frosted-Tip Hair Gel');
  });
});
