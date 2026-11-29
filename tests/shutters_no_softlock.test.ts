import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import type { MallElement } from '../src/content/types';
import {
  addItem,
  checkNonCombatChoiceRequirement,
  createNewCharacter,
  resolveNonCombatChoice,
} from '../src/engine/index';

const ALL_FIVE_ELEMENTS: readonly MallElement[] = [
  'grease',
  'ac',
  'static',
  'perfume',
  'cringe',
];

describe('Escalator Tower: 5 Elemental Security Shutters & No-Softlock Guarantee', () => {
  it('proves every single Security Shutter requirement (both Resistance and Item path) is obtainable from unlocked Zones 1-8 or shops with zero softlocks', () => {
    const unlockedBeforeTower = new Set([
      'wishing_fountain',
      'food_court',
      'dept_store',
      'video_rental',
      'the_arcade',
      'clearance_basement',
      'novelty_wing',
      'service_corridors',
    ]);

    // Collect every item purchasable from shops unlocked by Zones 1-8
    const shopObtainableItems = new Set<string>();
    for (const shop of Object.values(CONTENT.shops)) {
      if (!shop.unlockZoneId || unlockedBeforeTower.has(shop.unlockZoneId)) {
        for (const entry of shop.items) {
          shopObtainableItems.add(entry.itemId);
        }
      }
    }

    // Also collect every item dropped by monsters in Zones 1-8
    const dropObtainableItems = new Set<string>();
    for (const zId of unlockedBeforeTower) {
      const z = CONTENT.zones[zId];
      for (const mId of z.monsterIds) {
        for (const drop of CONTENT.monsters[mId].drops) {
          dropObtainableItems.add(drop.itemId);
        }
      }
    }

    const towerNcs = CONTENT.zones.escalator_tower.nonCombatIds.map(
      (id) => CONTENT.nonCombats[id],
    );
    const shutters = towerNcs.filter((nc) => Boolean(nc.shutterElement));
    expect(shutters).toHaveLength(5);
    expect(shutters.map((s) => s.shutterElement).sort()).toEqual(
      [...ALL_FIVE_ELEMENTS].sort(),
    );

    for (const shutter of shutters) {
      const el = shutter.shutterElement!;
      const openingChoices = shutter.choices.filter(
        (c) => c.success.opensShutter === el,
      );
      expect(
        openingChoices.length,
        `Shutter ${shutter.id} must have >= 1 opening choice`,
      ).toBeGreaterThanOrEqual(2);

      // Must always have an unconditional fallback/inspect choice so the player can never get stuck in the NC screen
      const unconditionalChoice = shutter.choices.find(
        (c) => !c.requiredResistance && !c.requiredItemId && !c.requiredClass,
      );
      expect(
        unconditionalChoice,
        `Shutter ${shutter.id} needs an unconditional step-back/hint choice`,
      ).toBeDefined();

      // 1. Item path must be purchasable from an unlocked shop (infinitely re-obtainable!)
      const itemChoice = openingChoices.find((c) => Boolean(c.requiredItemId));
      expect(itemChoice, `Shutter ${shutter.id} missing item path`).toBeDefined();
      const itemId = itemChoice!.requiredItemId!;
      expect(
        shopObtainableItems.has(itemId) || dropObtainableItems.has(itemId),
        `Shutter ${shutter.id} item ${itemId} is not obtainable from unlocked shops/zones!`,
      ).toBe(true);
      expect(
        shopObtainableItems.has(itemId),
        `Shutter ${shutter.id} item ${itemId} should be purchasable in an unlocked shop for zero-RNG anti-softlock`,
      ).toBe(true);

      // 2. Resistance path must be achievable purely from shop-obtainable gear across distinct equipment slots
      const resChoice = openingChoices.find((c) => Boolean(c.requiredResistance));
      expect(resChoice, `Shutter ${shutter.id} missing resistance path`).toBeDefined();
      const neededRes = resChoice!.requiredResistance!.amount;
      const bestPerSlot = new Map<string, number>();
      let accCount = 0;
      const accValues: number[] = [];
      for (const id of shopObtainableItems) {
        const eq = CONTENT.items[id]?.equipment;
        if (!eq) continue;
        const r = eq.modifiers.resistances?.[el] ?? 0;
        if (r <= 0) continue;
        if (eq.slot === 'accessory') {
          accValues.push(r);
          accCount++;
        } else {
          bestPerSlot.set(eq.slot, Math.max(bestPerSlot.get(eq.slot) ?? 0, r));
        }
      }
      accValues.sort((a, b) => b - a);
      const maxShopRes =
        [...bestPerSlot.values()].reduce((s, n) => s + n, 0) +
        accValues.slice(0, Math.min(3, accCount)).reduce((s, n) => s + n, 0);
      expect(
        maxShopRes,
        `Shutter ${shutter.id} needs +${neededRes} ${el} Res, max obtainable from unlocked shops is +${maxShopRes}`,
      ).toBeGreaterThanOrEqual(neededRes);
    }
  });

  it('opens all 5 shutters cleanly, completes Climb the Tower, and awards Clue #9', () => {
    const state = createNewCharacter({ name: 'Climber', playerClass: 'security', seed: 901 }, CONTENT);
    state.level = 9;
    state.unlockedZoneIds.push(
      'food_court',
      'dept_store',
      'video_rental',
      'the_arcade',
      'clearance_basement',
      'novelty_wing',
      'service_corridors',
      'escalator_tower',
    );
    state.quests.crack_contraband_ring = {
      questId: 'crack_contraband_ring',
      status: 'completed',
      progress: 22,
      bossDefeated: true,
    };
    state.quests.climb_the_tower = {
      questId: 'climb_the_tower',
      status: 'active',
      progress: 0,
      bossDefeated: false,
    };

    const shutterPlans: Array<{ ncId: string; itemId: string; choiceId: string }> = [
      { ncId: 'shutter_grease', itemId: 'industrial_degreaser_can', choiceId: 'shutter_grease_item' },
      { ncId: 'shutter_ac', itemId: 'grease_grenade', choiceId: 'shutter_ac_item' },
      { ncId: 'shutter_static', itemId: 'static_capacitor', choiceId: 'shutter_static_item' },
      { ncId: 'shutter_perfume', itemId: 'cologne_bomb', choiceId: 'shutter_perfume_item' },
      { ncId: 'shutter_cringe', itemId: 'fluorescent_static_tube', choiceId: 'shutter_cringe_item' },
    ];

    for (const plan of shutterPlans) {
      // Without item or res, item choice is cleanly blocked
      const nc = CONTENT.nonCombats[plan.ncId];
      const choice = nc.choices.find((c) => c.id === plan.choiceId)!;
      expect(checkNonCombatChoiceRequirement(state, choice, CONTENT).allowed).toBe(false);

      // Give 1x counter-item -> succeeds and consumes it
      addItem(state, plan.itemId, 1);
      expect(checkNonCombatChoiceRequirement(state, choice, CONTENT).allowed).toBe(true);
      state.activeNonCombat = { zoneId: 'escalator_tower', nonCombatId: plan.ncId };
      const res = resolveNonCombatChoice(state, plan.choiceId, CONTENT);
      expect(res.ok, res.error).toBe(true);
      expect(state.inventory[plan.itemId] ?? 0).toBe(0);
    }

    expect(state.openedShutters).toHaveLength(5);
    expect(state.quests.climb_the_tower.status).toBe('completed');
    expect(
      state.caseFileEntries.some((e) => e.clueItemId === 'clue_engraved_coin_case'),
    ).toBe(true);
  });
});
