import type { RecipeDef } from './types';

/**
 * Vertical Slice Tier 1 & Tier 2 crafting recipes.
 * Tier 2 class recipes match the GDD Section 10 sample table exactly.
 */
export const RECIPES: Record<string, RecipeDef> = {
  // =========================================================================
  // TIER 1 RECIPES (Available to all classes)
  // =========================================================================
  recipe_food_court_combo: {
    id: 'recipe_food_court_combo',
    name: 'Food Court Combo #4',
    tier: 1,
    track: 'stomach',
    outputItemId: 'food_court_combo',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'cold_soft_pretzel', quantity: 1 },
      { itemId: 'mystery_meat_sample', quantity: 1 },
    ],
    description:
      'Skewer a Mystery Meat Sample straight through a Cold Soft Pretzel for a hearty all-stat combo.',
  },
  recipe_fountain_punch: {
    id: 'recipe_fountain_punch',
    name: 'Back-Room Fountain Punch',
    tier: 1,
    track: 'liver',
    outputItemId: 'fountain_punch',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'warm_dumpster_malt', quantity: 1 },
      { itemId: 'crushed_pixy_dust', quantity: 1 },
    ],
    description:
      'Dissolve neon sugar dust into Warm Dumpster Malt until it fizzes ominously.',
  },
  recipe_hyper_slush: {
    id: 'recipe_hyper_slush',
    name: 'Blue-Raspberry Static Slush',
    tier: 1,
    track: 'jitters',
    outputItemId: 'hyper_slush_mix',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'flat_can_of_surge', quantity: 1 },
      { itemId: 'lime_syrup', quantity: 1 },
    ],
    description:
      'Whisk Lime Syrup into flat Surge until it achieves brain-freeze potency.',
  },
  recipe_icee_slush_bomb: {
    id: 'recipe_icee_slush_bomb',
    name: 'Weaponized ICEE Cup',
    tier: 1,
    track: 'combat',
    outputItemId: 'icee_slush_bomb',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'lime_syrup', quantity: 1 },
      { itemId: 'crushed_pixy_dust', quantity: 1 },
    ],
    description:
      'Shake concentrated syrup and Pixy dust in a dome-lid cup for an endothermic A/C combat grenade.',
  },
  recipe_cologne_bomb: {
    id: 'recipe_cologne_bomb',
    name: 'Cologne Bomb',
    tier: 1,
    track: 'combat',
    outputItemId: 'cologne_bomb',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'warm_dumpster_malt', quantity: 1 },
      { itemId: 'grease_packet', quantity: 1 },
    ],
    description:
      'Emulsify fermented malt with industrial fryer runoff into a volatile Perfume-element canister.',
  },

  // =========================================================================
  // TIER 2 CLASS RECIPES (GDD Section 10 Table — Gated by Level 2 Skills)
  // =========================================================================
  recipe_double_buttered_pretzel: {
    id: 'recipe_double_buttered_pretzel',
    name: 'Double-Buttered Auntie-Matter Pretzel',
    tier: 2,
    track: 'stomach',
    outputItemId: 'double_buttered_pretzel',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'cold_soft_pretzel', quantity: 1 },
      { itemId: 'grease_packet', quantity: 1 },
    ],
    requiredSkillId: 'food_court_clearance',
    description:
      'Security Level 2 specialty: glaze a Cold Soft Pretzel in pure Grease Packet runoff for 7–9 Minutes, +3 Guts, and +1 Grease Res.',
  },
  recipe_contraband_margarita: {
    id: 'recipe_contraband_margarita',
    name: 'Contraband Food-Court Margarita',
    tier: 2,
    track: 'liver',
    outputItemId: 'contraband_margarita',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'warm_dumpster_malt', quantity: 1 },
      { itemId: 'lime_syrup', quantity: 1 },
    ],
    requiredSkillId: 'dumpster_mixology',
    description:
      'Hustler Level 2 specialty: blend Warm Dumpster Malt with Lime Syrup for 8–10 Minutes and +15% Quarters.',
  },
  recipe_pixy_surge_reduction: {
    id: 'recipe_pixy_surge_reduction',
    name: 'Pixy-Infused Surge Reduction',
    tier: 2,
    track: 'jitters',
    outputItemId: 'pixy_surge_reduction',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'flat_can_of_surge', quantity: 1 },
      { itemId: 'crushed_pixy_dust', quantity: 1 },
    ],
    requiredSkillId: 'caffeinated_alchemy',
    description:
      'Goth Level 2 specialty: reduce Flat Can of Surge with Crushed Pixy Dust for 7–8 Minutes, +20 MP, and +25% Spell Damage.',
  },
};
