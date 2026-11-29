import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  SAVE_VERSION,
  createNewCharacter,
  deserializeState,
  performCombatAction,
  resolveNonCombatChoice,
  serializeState,
  syncMigratedState,
} from '../src/engine/index';
import { LIVE_V2_MID_COMBAT_SAVE_JSON } from './fixtures';

describe('Save Migration v2 -> v3 & Individual Field Backfill', () => {
  it('migrates the real live v2 mid-combat save fixture to v3 and marks the active enemy as seen', () => {
    const loaded = deserializeState(LIVE_V2_MID_COMBAT_SAVE_JSON);

    expect(SAVE_VERSION).toBe(4);
    expect(loaded.version).toBe(SAVE_VERSION);
    expect(loaded.name).toBe('Online');
    expect(loaded.playerClass).toBe('security');
    expect(loaded.minutes).toBe(39);
    expect(loaded.activeCombat).not.toBeNull();
    expect(loaded.activeCombat!.enemy.monsterId).toBe('feral_pigeon_mob');

    // v3 fields backfilled cleanly
    expect(loaded.seenMonsterIds).toEqual(['feral_pigeon_mob']);
    expect(loaded.defeatedCounts).toEqual({});
    expect(loaded.pityCounters).toEqual({});
    expect(loaded.lastNonCombatByZone).toEqual({});
    expect(loaded.caseFileEntries).toEqual([]);
    expect(loaded.muted).toBe(false);

    // Syncing and continuing the mid-combat fight works without error
    syncMigratedState(loaded, CONTENT);
    const res = performCombatAction(loaded, { type: 'attack' }, CONTENT);
    expect(res.ok).toBe(true);
  });

  it('migrates a v2 mid-non-combat save cleanly and allows resolving the encounter', () => {
    const base = createNewCharacter({ name: 'MidNC', playerClass: 'goth', seed: 42 }, CONTENT);
    base.activeNonCombat = {
      zoneId: 'wishing_fountain',
      nonCombatId: 'coin_fountain_standoff',
    };
    const raw = JSON.parse(serializeState(base)) as Record<string, unknown>;
    raw.version = 2;
    delete raw.seenMonsterIds;
    delete raw.defeatedCounts;
    delete raw.pityCounters;
    delete raw.lastNonCombatByZone;
    delete raw.caseFileEntries;
    delete raw.muted;

    const loaded = deserializeState(JSON.stringify(raw));
    expect(loaded.version).toBe(SAVE_VERSION);
    expect(loaded.activeNonCombat).toEqual({
      zoneId: 'wishing_fountain',
      nonCombatId: 'coin_fountain_standoff',
    });
    expect(loaded.seenMonsterIds).toEqual([]);
    expect(loaded.pityCounters).toEqual({});

    syncMigratedState(loaded, CONTENT);
    const res = resolveNonCombatChoice(loaded, 'adopt_pigeon', CONTENT);
    expect(res.ok).toBe(true);
    expect(loaded.activeNonCombat).toBeNull();
    expect(loaded.companions.feral_mall_pigeon).toBeDefined();
  });

  it('fills defaults for every missing field individually even when version is already 3', () => {
    const base = createNewCharacter({ name: 'PartialV3', playerClass: 'hustler', seed: 99 }, CONTENT);
    const fields = [
      'seenMonsterIds',
      'defeatedCounts',
      'pityCounters',
      'lastNonCombatByZone',
      'caseFileEntries',
      'muted',
      'organUpgradeChosen',
      'completedNonCombatIds',
    ] as const;

    for (const field of fields) {
      const raw = JSON.parse(serializeState(base)) as Record<string, unknown>;
      expect(raw.version).toBe(SAVE_VERSION);
      delete raw[field];
      const loaded = deserializeState(JSON.stringify(raw));
      expect(loaded.version).toBe(SAVE_VERSION);
      expect(loaded[field]).toBeDefined();
    }
  });
});
