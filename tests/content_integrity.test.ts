import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import type { EquipableItemSlot, PlayerClass } from '../src/content/types';

describe('Content Registry Integrity (Vertical Slice)', () => {
  it('has valid cross-references across zones, monsters, non-combats, quests, recipes, and shops', () => {
    // Zones -> Monsters, Boss, Non-Combats, Quests
    for (const zone of Object.values(CONTENT.zones)) {
      expect(zone.name.trim().length).toBeGreaterThan(0);
      expect(zone.description.trim().length).toBeGreaterThan(10);
      const isBossOnlyFinale = zone.id === 'management_office';
      if (isBossOnlyFinale) {
        expect(zone.bossMonsterId).toBeDefined();
      } else {
        expect(zone.monsterIds.length).toBeGreaterThanOrEqual(3);
        expect(zone.nonCombatIds.length).toBeGreaterThanOrEqual(2);
      }

      for (const mId of zone.monsterIds) {
        const m = CONTENT.monsters[mId];
        expect(m, `Missing monster ${mId} in zone ${zone.id}`).toBeDefined();
        expect(m.zoneId).toBe(zone.id);
      }
      if (zone.bossMonsterId) {
        const boss = CONTENT.monsters[zone.bossMonsterId];
        expect(boss, `Missing boss ${zone.bossMonsterId}`).toBeDefined();
        expect(boss.isBoss).toBe(true);
        expect(boss.zoneId).toBe(zone.id);
      }
      for (const ncId of zone.nonCombatIds) {
        const nc = CONTENT.nonCombats[ncId];
        expect(nc, `Missing non-combat ${ncId} in zone ${zone.id}`).toBeDefined();
        expect(nc.zoneId).toBe(zone.id);
      }
      if (zone.questId) {
        expect(CONTENT.quests[zone.questId]).toBeDefined();
      }
    }

    // Monsters -> Zones & Drops
    for (const m of Object.values(CONTENT.monsters)) {
      expect(CONTENT.zones[m.zoneId]).toBeDefined();
      expect(m.description.trim().length).toBeGreaterThan(10);
      expect(m.attackMessages && m.attackMessages.length > 0).toBe(true);
      expect(m.defeatMessage && m.defeatMessage.length > 5).toBe(true);
      expect(m.maxHp).toBeGreaterThan(0);
      expect(m.quartersMax).toBeGreaterThanOrEqual(m.quartersMin);
      for (const drop of m.drops) {
        expect(
          CONTENT.items[drop.itemId],
          `Monster ${m.id} references missing item ${drop.itemId}`,
        ).toBeDefined();
        expect(drop.chance).toBeGreaterThan(0);
        expect(drop.chance).toBeLessThanOrEqual(100);
      }
    }

    // Non-Combats -> Choices -> Outcomes
    for (const nc of Object.values(CONTENT.nonCombats)) {
      expect(CONTENT.zones[nc.zoneId]).toBeDefined();
      expect(nc.description.trim().length).toBeGreaterThan(10);
      expect(nc.choices.length).toBeGreaterThanOrEqual(2);
      for (const choice of nc.choices) {
        expect(choice.label.trim().length).toBeGreaterThan(0);
        const outcomes = choice.failure
          ? [choice.success, choice.failure]
          : [choice.success];
        for (const out of outcomes) {
          expect(out.description.trim().length).toBeGreaterThan(10);
          if (out.items) {
            for (const item of out.items) {
              expect(CONTENT.items[item.itemId]).toBeDefined();
              expect(item.quantity).toBeGreaterThan(0);
            }
          }
          if (out.unlockCompanionId) {
            expect(CONTENT.companions[out.unlockCompanionId]).toBeDefined();
          }
          if (out.questProgress) {
            expect(CONTENT.quests[out.questProgress.questId]).toBeDefined();
          }
        }
      }
    }

    // Recipes -> Outputs, Ingredients, Required Skills
    for (const recipe of Object.values(CONTENT.recipes)) {
      expect(CONTENT.items[recipe.outputItemId]).toBeDefined();
      expect(recipe.outputQuantity).toBeGreaterThanOrEqual(1);
      expect(recipe.ingredients.length).toBeGreaterThanOrEqual(1);
      for (const ing of recipe.ingredients) {
        expect(CONTENT.items[ing.itemId]).toBeDefined();
        expect(ing.quantity).toBeGreaterThanOrEqual(1);
      }
      if (recipe.requiredSkillId) {
        expect(CONTENT.skills[recipe.requiredSkillId]).toBeDefined();
      }
    }

    // Quests -> Zones, Bosses, Prerequisites, Rewards, Companions
    for (const quest of Object.values(CONTENT.quests)) {
      expect(CONTENT.zones[quest.zoneId]).toBeDefined();
      if (quest.bossMonsterId) {
        expect(CONTENT.monsters[quest.bossMonsterId]).toBeDefined();
      }
      if (quest.bossRequirement?.requiredItemId) {
        const keyId = quest.bossRequirement.requiredItemId;
        expect(CONTENT.items[keyId], `Missing boss key item ${keyId}`).toBeDefined();
        const zoneNcs = CONTENT.zones[quest.zoneId].nonCombatIds.map(
          (id) => CONTENT.nonCombats[id],
        );
        const obtainableInZone = zoneNcs.some((nc) =>
          nc?.choices.some(
            (c) =>
              c.success.items?.some((it) => it.itemId === keyId) ||
              c.failure?.items?.some((it) => it.itemId === keyId),
          ),
        );
        expect(
          obtainableInZone,
          `Boss key item ${keyId} is not obtainable via non-combats in ${quest.zoneId}`,
        ).toBe(true);
      }
      if (quest.prerequisiteQuestId) {
        expect(CONTENT.quests[quest.prerequisiteQuestId]).toBeDefined();
      }
      if (quest.unlocksZoneIds) {
        for (const zId of quest.unlocksZoneIds) {
          expect(CONTENT.zones[zId]).toBeDefined();
        }
      }
      if (quest.rewardItems) {
        for (const reward of quest.rewardItems) {
          expect(CONTENT.items[reward.itemId]).toBeDefined();
        }
      }
      if (quest.unlocksCompanionId) {
        expect(CONTENT.companions[quest.unlocksCompanionId]).toBeDefined();
      }
    }

    // Shops -> Items
    expect(Object.keys(CONTENT.shops).length).toBeGreaterThanOrEqual(1);
    for (const shop of Object.values(CONTENT.shops)) {
      expect(shop.items.length).toBeGreaterThan(0);
      for (const entry of shop.items) {
        expect(CONTENT.items[entry.itemId]).toBeDefined();
        expect(entry.price).toBeGreaterThan(0);
      }
    }

    // Starter kits -> every class has a valid starter weapon + items
    expect(CONTENT.starterKits).toBeDefined();
    for (const cls of ['security', 'goth', 'hustler'] as const) {
      const kit = CONTENT.starterKits![cls];
      expect(kit.weaponId).toBeDefined();
      expect(CONTENT.items[kit.weaponId!]?.equipment?.slot).toBe('weapon');
      expect(kit.items && kit.items.length).toBeGreaterThanOrEqual(2);
      for (const entry of kit.items ?? []) {
        expect(CONTENT.items[entry.itemId]).toBeDefined();
        expect(entry.quantity).toBeGreaterThan(0);
      }
    }
  });

  it('meets all Zones 1-10 campaign requirements from GDD & Milestone 9 spec', () => {
    // All 10 zones + 7 bosses (including 3-phase final boss)
    expect(Object.keys(CONTENT.zones).sort()).toEqual([
      'clearance_basement',
      'dept_store',
      'escalator_tower',
      'food_court',
      'management_office',
      'novelty_wing',
      'service_corridors',
      'the_arcade',
      'video_rental',
      'wishing_fountain',
    ]);
    expect(CONTENT.monsters.sample_cartel_don?.isBoss).toBe(true);
    expect(CONTENT.monsters.late_fee_lich?.isBoss).toBe(true);
    expect(CONTENT.monsters.arcade_high_score_king?.isBoss).toBe(true);
    expect(CONTENT.monsters.thermostat_warden?.isBoss).toBe(true);
    expect(CONTENT.monsters.lava_lamp_hierophant?.isBoss).toBe(true);
    expect(CONTENT.monsters.dockmaster_pallet_king?.isBoss).toBe(true);
    expect(CONTENT.monsters.the_wisher_boss?.isBoss).toBe(true);
    expect(CONTENT.monsters.the_wisher_boss?.isFinalBoss).toBe(true);
    expect(CONTENT.zones.novelty_wing.nonCombatIds.length).toBeGreaterThanOrEqual(4);
    expect(CONTENT.zones.service_corridors.nonCombatIds.length).toBeGreaterThanOrEqual(4);
    expect(CONTENT.zones.escalator_tower.nonCombatIds.length).toBeGreaterThanOrEqual(5);

    // Every zone is reachable via quest unlocks from default-unlocked zones
    const reachableZones = new Set(
      Object.values(CONTENT.zones)
        .filter((z) => z.unlockedByDefault)
        .map((z) => z.id),
    );
    const completedQuests = new Set<string>();
    let changed = true;
    while (changed) {
      changed = false;
      for (const quest of Object.values(CONTENT.quests)) {
        if (completedQuests.has(quest.id)) continue;
        const zoneOpen = reachableZones.has(quest.zoneId);
        const prereqDone =
          !quest.prerequisiteQuestId ||
          completedQuests.has(quest.prerequisiteQuestId);
        if (zoneOpen && prereqDone) {
          completedQuests.add(quest.id);
          changed = true;
          for (const zId of quest.unlocksZoneIds ?? []) {
            reachableZones.add(zId);
          }
        }
      }
    }
    for (const zId of Object.keys(CONTENT.zones)) {
      expect(reachableZones.has(zId), `Zone ${zId} is unreachable`).toBe(true);
    }
    expect(completedQuests.has('thaw_the_thermostat')).toBe(true);
    expect(completedQuests.has('banish_lava_lamp_cult')).toBe(true);
    expect(completedQuests.has('crack_contraband_ring')).toBe(true);
    expect(completedQuests.has('climb_the_tower')).toBe(true);
    expect(completedQuests.has('dethrone_the_wisher')).toBe(true);

    // All 18 GDD skills (Levels 1, 2, 4, 6, 8, 10 per class)
    const classes: PlayerClass[] = ['security', 'goth', 'hustler'];
    expect(Object.keys(CONTENT.skills)).toHaveLength(18);
    for (const cls of classes) {
      const levels = Object.values(CONTENT.skills)
        .filter((s) => s.playerClass === cls)
        .map((s) => s.unlockLevel)
        .sort((a, b) => a - b);
      expect(levels).toEqual([1, 2, 4, 6, 8, 10]);
    }

    // 5+ equipment items per visible slot (original 3 + 2+ new) + 9 accessories
    const slots: EquipableItemSlot[] = [
      'hat',
      'weapon',
      'offhand',
      'shirt',
      'pants',
      'accessory',
    ];
    for (const slot of slots) {
      const count = Object.values(CONTENT.items).filter(
        (i) => i.category === 'equipment' && i.equipment?.slot === slot,
      ).length;
      expect(count, `Expected >= 5 items for slot ${slot}`).toBeGreaterThanOrEqual(5);
    }

    // Food, Booze, and Buzz consumables with valid Minute ranges
    for (const track of ['stomach', 'liver', 'jitters'] as const) {
      const items = Object.values(CONTENT.items).filter(
        (i) => i.consumable?.track === track,
      );
      expect(items.length).toBeGreaterThanOrEqual(5);
      for (const item of items) {
        expect(item.consumable!.size).toBeGreaterThanOrEqual(1);
        expect(item.consumable!.minutesMin).toBeGreaterThanOrEqual(1);
        expect(item.consumable!.minutesMax).toBeGreaterThanOrEqual(
          item.consumable!.minutesMin,
        );
      }
    }

    // Tier 1, Tier 2, and Tier 3 recipes present (all 3 class Tier 2 & Tier 3 recipes)
    const tier1 = Object.values(CONTENT.recipes).filter((r) => r.tier === 1);
    const tier2 = Object.values(CONTENT.recipes).filter((r) => r.tier === 2);
    const tier3 = Object.values(CONTENT.recipes).filter((r) => r.tier === 3);
    expect(tier1.length).toBeGreaterThanOrEqual(5);
    expect(tier2.length).toBeGreaterThanOrEqual(3);
    expect(tier3.length).toBeGreaterThanOrEqual(3);
    for (const r of [...tier2, ...tier3]) {
      expect(r.requiredSkillId).toBeDefined();
    }

    // Level 5 Organ Upgrade non-combat exists in Arcade with all 3 choices
    const organNc = CONTENT.nonCombats.propped_service_door;
    expect(organNc).toBeDefined();
    expect(organNc.zoneId).toBe('the_arcade');
    expect(organNc.minLevel).toBe(5);
    expect(organNc.oncePerRun).toBe(true);
    expect(organNc.choices.map((c) => c.success.organUpgrade?.track).sort()).toEqual([
      'jitters',
      'liver',
      'stomach',
    ]);

    // Three shops (Concourse Kiosk + Video Rental Electronics Counter + Novelty/Dock Surplus)
    expect(Object.keys(CONTENT.shops).sort()).toEqual([
      'concourse_kiosk',
      'electronics_counter',
      'novelty_surplus',
    ]);

    // Feral Mall Pigeon + remaining 4 GDD companions present as data
    expect(CONTENT.companions.feral_mall_pigeon).toBeDefined();
    expect(Object.keys(CONTENT.companions)).toHaveLength(5);
  });
});
