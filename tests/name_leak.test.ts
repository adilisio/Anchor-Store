/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  advanceQuestProgress,
  createNewCharacter,
  getItemCount,
} from '../src/engine/index';
import { renderOverlayModal } from '../src/ui/overlayQueue';
import {
  renderCampaignEndScreen,
  renderCenterViewport,
  type MainTab,
} from '../src/ui/renderCenter';
import { renderLeftSidebar, renderMobileStatusStrip } from '../src/ui/renderSidebar';
import { renderRightPane } from '../src/ui/renderRightPane';
import indexHtmlRaw from '../index.html?raw';

const FORBIDDEN_PATTERN = /brad|sterling/i;

const SOURCE_FILES = import.meta.glob('../src/**/*.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function collectStrings(
  value: unknown,
  prefix: string,
  out: Array<{ path: string; text: string }>,
): void {
  if (typeof value === 'string') {
    out.push({ path: prefix, text: value });
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((v, i) => collectStrings(v, `${prefix}[${i}]`, out));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      collectStrings(v, prefix ? `${prefix}.${k}` : k, out);
    }
  }
}

describe('Villain Mystery Name-Leak Guard, Pre-Office Spoiler Check & Ending Epilogue', () => {
  it('contains zero occurrences of the villain name in CONTENT strings outside CONTENT.reveal', () => {
    const { reveal: _ignored, ...nonRevealContent } = CONTENT;
    const strings: Array<{ path: string; text: string }> = [];
    collectStrings(nonRevealContent, 'CONTENT', strings);
    const leaks = strings.filter((s) => FORBIDDEN_PATTERN.test(s.text));
    expect(
      leaks,
      `Found villain name leak in CONTENT outside CONTENT.reveal: ${leaks.map((l) => `${l.path}: ${l.text}`).join(' | ')}`,
    ).toEqual([]);
    expect(CONTENT.reveal).toBeDefined();
    expect(FORBIDDEN_PATTERN.test(CONTENT.reveal!.villainName)).toBe(true);
  });

  it('contains zero occurrences of the villain name in src/** (except src/content/reveal.ts) and index.html', () => {
    const fileEntries: Array<[string, string]> = [
      ['index.html', indexHtmlRaw],
      ...Object.entries(SOURCE_FILES).filter(
        ([file]) => !file.endsWith('/content/reveal.ts'),
      ),
    ];
    expect(fileEntries.length).toBeGreaterThan(20);

    const leaks: string[] = [];
    for (const [file, source] of fileEntries) {
      if (FORBIDDEN_PATTERN.test(source)) {
        leaks.push(file);
      }
    }
    expect(leaks, `Villain name leaked in: ${leaks.join(', ')}`).toEqual([]);
  });

  it('awards a distinct clue item and Case File entry upon completing all 9 investigation quests (Zones 1-9)', () => {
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
    const seenClueItems = new Set<string>();
    const state = createNewCharacter({ name: 'Detective', playerClass: 'goth', seed: 1997 }, CONTENT);
    state.level = 9;
    state.openedShutters = ['grease', 'ac', 'static', 'perfume', 'cringe'];

    for (const qId of questIds) {
      const def = CONTENT.quests[qId];
      expect(def.clue, `Quest ${qId} must define a clue`).toBeDefined();
      expect(CONTENT.items[def.clue!.itemId], `Clue item ${def.clue!.itemId} must exist`).toBeDefined();
      seenClueItems.add(def.clue!.itemId);

      if (!state.unlockedZoneIds.includes(def.zoneId)) {
        state.unlockedZoneIds.push(def.zoneId);
      }
      if (!state.quests[qId]) {
        state.quests[qId] = { questId: qId, status: 'active', progress: 0, bossDefeated: false };
      }
      advanceQuestProgress(state, qId, def.targetProgress, CONTENT, Boolean(def.bossMonsterId));

      expect(getItemCount(state, def.clue!.itemId)).toBeGreaterThanOrEqual(1);
      expect(
        state.caseFileEntries.some((e) => e.questId === qId && e.clueItemId === def.clue!.itemId),
      ).toBe(true);
    }

    expect(seenClueItems.size).toBe(9);
    expect(state.caseFileEntries.length).toBe(9);
  });

  it('PRE-OFFICE SPOILER GUARD: renders zero occurrences of the villain name at Level 9 with all 5 shutters open before entering the Office', () => {
    const state = createNewCharacter({ name: 'PreOffice', playerClass: 'security', seed: 1997 }, CONTENT);
    state.level = 9;
    state.substats = { guts: 700, edge: 400, hustle: 400 };
    state.openedShutters = ['grease', 'ac', 'static', 'perfume', 'cringe'];
    state.revealSeen = false;

    const priorQuests = [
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
    for (const qId of priorQuests) {
      const def = CONTENT.quests[qId];
      if (!state.unlockedZoneIds.includes(def.zoneId)) {
        state.unlockedZoneIds.push(def.zoneId);
      }
      state.quests[qId] = { questId: qId, status: 'active', progress: 0, bossDefeated: false };
      advanceQuestProgress(state, qId, def.targetProgress, CONTENT, Boolean(def.bossMonsterId));
    }

    expect(state.unlockedZoneIds).toContain('management_office');
    expect(state.revealSeen).toBe(false);

    const tabs: MainTab[] = ['directory', 'inventory', 'skills', 'craft', 'infodesk', 'shop'];
    const renderedSurfaces: string[] = [
      renderLeftSidebar(state, CONTENT, false),
      renderMobileStatusStrip(state, CONTENT),
      renderRightPane(state, CONTENT, true),
      renderOverlayModal({ kind: 'quest_turn_in', questId: 'climb_the_tower' }, state, CONTENT, 0),
      renderOverlayModal({ kind: 'quest_offer', questId: 'dethrone_the_wisher' }, state, CONTENT, 0),
      ...tabs.map((tab) =>
        renderCenterViewport({
          state,
          content: CONTENT,
          activeTab: tab,
          lastZoneId: 'escalator_tower',
          toast: null,
          combatItemTrayOpen: false,
          pendingOverdrinkItemId: null,
          lastResolution: null,
          showCampaignEndScreen: false,
        }),
      ),
    ];

    const combinedHtml = renderedSurfaces.join('\n');
    expect(FORBIDDEN_PATTERN.test(combinedHtml)).toBe(false);

    // Post-reveal: ONLY once the reveal scene triggers does the name appear
    state.revealSeen = true;
    const revealHtml = renderOverlayModal({ kind: 'reveal_scene', step: 1 }, state, CONTENT, 0);
    expect(FORBIDDEN_PATTERN.test(revealHtml)).toBe(true);
  });

  it('renders the full closing-time ending: PA announcement, every helped NPC epilogue, final stats, Rewind Booth teaser, and Start a New Run confirmation', () => {
    const state = createNewCharacter({ name: 'Closer', playerClass: 'hustler', seed: 1997 }, CONTENT);
    state.level = 10;
    state.day = 6;
    state.totalMinutesSpent = 435;
    state.revealSeen = true;
    state.openedShutters = ['grease', 'ac', 'static', 'perfume', 'cringe'];
    state.unlockedZoneIds = Object.keys(CONTENT.zones);

    const allQuests = Object.values(CONTENT.quests);
    for (const q of allQuests) {
      state.quests[q.id] = { questId: q.id, status: 'active', progress: 0, bossDefeated: false };
      advanceQuestProgress(state, q.id, q.targetProgress, CONTENT, Boolean(q.bossMonsterId));
    }

    const endHtml = renderCampaignEndScreen(state, CONTENT, false);
    expect(endHtml).toContain('Attention shoppers, the mall is now closing.');
    expect(endHtml).toContain('Rewind Booth (coming soon)');
    expect(endHtml).toContain('6 Days');
    expect(endHtml).toContain('435 Min');
    expect(endHtml).toContain('Lvl 10 Hustler');
    expect(endHtml).toContain('9 / 9');
    expect(endHtml).toContain('10 / 10');
    expect(endHtml).toContain('data-action="request-new-run"');

    // Every single helped NPC + Marlene gets an epilogue line
    const expectedNpcs = [
      'Toby Alvarez',
      'Denise Kowalski',
      'Arthur Pendelton',
      'Devon Morales',
      'Keiko Tanaka',
      'Carlotta Reyes',
      'Mitch Callahan',
      'Gloria Vance',
      'Ray Kowalczyk',
      'Marlene Novak',
    ];
    for (const npc of expectedNpcs) {
      expect(endHtml, `Ending epilogue missing ${npc}`).toContain(npc);
    }

    // Confirmation dialog before resetting
    const confirmHtml = renderCampaignEndScreen(state, CONTENT, true);
    expect(confirmHtml).toContain('Start a brand-new run?');
    expect(confirmHtml).toContain('data-action="confirm-new-run"');
    expect(confirmHtml).toContain('data-action="cancel-new-run"');
  });
});
