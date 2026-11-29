import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  CAMPAIGN_MAX_LEVEL,
  SAVE_VERSION,
  awardSubstats,
  canAdventure,
  createNewCharacter,
  deserializeState,
  serializeState,
  startAdventure,
  syncMigratedState,
} from '../src/engine/index';

describe('Save Migration v3 -> v4 & Zone-6 Checkpoint Continuity', () => {
  it('migrates a v3 Zone-6 "To be continued" checkpoint save into v4, raises maxLevel to 10, unlocks Novelty Wing & Quest 7, and preserves all progress', () => {
    const base = createNewCharacter(
      { name: 'CheckpointHero', playerClass: 'goth', seed: 199706, autoAcceptQuests: false },
      CONTENT,
    );
    // Simulate a real v3 save that capped at Level 6 with banked substats (enough for Level 7) and finished Zones 1-6
    awardSubstats(base, { guts: 180, edge: 380, hustle: 180 }, CONTENT);
    base.version = 3;
    base.maxLevel = 6;
    base.level = 6;
    base.day = 4;
    base.minutes = 28;
    base.quarters = 245;
    base.unlockedZoneIds = [
      'wishing_fountain',
      'food_court',
      'dept_store',
      'video_rental',
      'the_arcade',
      'clearance_basement',
    ];
    base.quests = {
      clear_the_drain: { questId: 'clear_the_drain', status: 'completed', progress: 6, bossDefeated: false },
      break_sample_cartel: { questId: 'break_sample_cartel', status: 'completed', progress: 10, bossDefeated: true },
      spritzer_gauntlet: { questId: 'spritzer_gauntlet', status: 'completed', progress: 12, bossDefeated: false },
      rewind_cursed_tape: { questId: 'rewind_cursed_tape', status: 'completed', progress: 15, bossDefeated: true },
      beat_the_high_score: { questId: 'beat_the_high_score', status: 'completed', progress: 18, bossDefeated: true },
      thaw_the_thermostat: { questId: 'thaw_the_thermostat', status: 'completed', progress: 20, bossDefeated: true },
    };
    base.caseFileEntries = [
      { id: 'clue_1', questId: 'clear_the_drain', title: 'Clue #1', clue: 'Gel', discoveredDay: 1 },
      { id: 'clue_2', questId: 'break_sample_cartel', title: 'Clue #2', clue: 'Puka', discoveredDay: 1 },
      { id: 'clue_3', questId: 'spritzer_gauntlet', title: 'Clue #3', clue: 'Jacket', discoveredDay: 2 },
      { id: 'clue_4', questId: 'rewind_cursed_tape', title: 'Clue #4', clue: 'Monitor', discoveredDay: 2 },
      { id: 'clue_5', questId: 'beat_the_high_score', title: 'Clue #5', clue: 'MK2', discoveredDay: 3 },
      { id: 'clue_6', questId: 'thaw_the_thermostat', title: 'Clue #6', clue: 'Surge', discoveredDay: 4 },
    ];

    const rawObj = JSON.parse(serializeState(base)) as Record<string, unknown>;
    delete rawObj.levelStartStats; // simulate pre-levelStartStats v3 save

    const loaded = deserializeState(JSON.stringify(rawObj));
    expect(loaded.version).toBe(SAVE_VERSION);
    expect(loaded.maxLevel).toBe(CAMPAIGN_MAX_LEVEL);
    expect(loaded.maxLevel).toBe(10);
    // Banked 380 Edge substats promote the character straight to Level 7
    expect(loaded.level).toBe(7);
    // Zone 7 unlocked automatically on migration
    expect(loaded.unlockedZoneIds).toContain('novelty_wing');
    // All progress preserved
    expect(loaded.name).toBe('CheckpointHero');
    expect(loaded.day).toBe(4);
    expect(loaded.quarters).toBe(245);
    expect(loaded.caseFileEntries).toHaveLength(6);
    expect(loaded.quests.thaw_the_thermostat?.status).toBe('completed');

    // Syncing activates Quest 7 ("Banish the Lava Lamp Cult") and backfills levelStartStats
    syncMigratedState(loaded, CONTENT);
    expect(loaded.levelStartStats).not.toBeNull();
    expect(loaded.quests.banish_lava_lamp_cult?.status).toBe('active');
    expect(loaded.quests.banish_lava_lamp_cult?.progress).toBe(0);

    // Player can immediately adventure in Zone 7 without losing anything
    expect(canAdventure(loaded, 'novelty_wing', CONTENT).allowed).toBe(true);
    const adv = startAdventure(loaded, 'novelty_wing', CONTENT);
    expect(adv.ok, adv.error).toBe(true);
  });
});
