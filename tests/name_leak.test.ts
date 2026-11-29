/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  advanceQuestProgress,
  createNewCharacter,
  getItemCount,
} from '../src/engine/index';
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

describe('Villain Mystery Name-Leak Guard & Case File Clue Items', () => {
  it('contains zero occurrences of the villain name in CONTENT strings outside CONTENT.reveal', () => {
    const { reveal: _ignored, ...nonRevealContent } = CONTENT;
    const strings: Array<{ path: string; text: string }> = [];
    collectStrings(nonRevealContent, 'CONTENT', strings);
    const leaks = strings.filter((s) => FORBIDDEN_PATTERN.test(s.text));
    expect(
      leaks,
      `Found villain name leak in CONTENT outside CONTENT.reveal: ${leaks.map((l) => `${l.path}: ${l.text}`).join(' | ')}`,
    ).toEqual([]);
    // Sanity: CONTENT.reveal itself actually contains the isolated reveal text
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

  it('awards a distinct clue item and Case File entry upon completing each of the 6 quests', () => {
    const questIds = [
      'clear_the_drain',
      'break_sample_cartel',
      'spritzer_gauntlet',
      'rewind_cursed_tape',
      'beat_the_high_score',
      'thaw_the_thermostat',
    ];
    const seenClueItems = new Set<string>();
    const state = createNewCharacter({ name: 'Detective', playerClass: 'goth', seed: 1997 }, CONTENT);
    state.level = 6;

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

    expect(seenClueItems.size).toBe(6);
    expect(state.caseFileEntries.length).toBe(6);
  });
});
