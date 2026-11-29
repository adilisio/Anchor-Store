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

  // =========================================================================
  // ZONES 4-6 COMBAT RECIPES (TIER 1 — Universal Utility)
  // =========================================================================
  recipe_grease_grenade: {
    id: 'recipe_grease_grenade',
    name: 'Thermos of Sbarro Grease',
    tier: 1,
    track: 'combat',
    outputItemId: 'grease_grenade',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'grease_packet', quantity: 1 },
      { itemId: 'magnetic_tape_spool', quantity: 1 },
    ],
    description:
      'Wrap a pressurized Grease Packet in Degaussed Tape for a 28-damage Grease bomb (2x vs Static and A/C).',
  },
  recipe_static_capacitor: {
    id: 'recipe_static_capacitor',
    name: 'Overcharged 9-Volt Capacitor',
    tier: 1,
    track: 'combat',
    outputItemId: 'static_capacitor',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'static_battery_cell', quantity: 1 },
      { itemId: 'neon_carpet_lint', quantity: 1 },
    ],
    description:
      'Rub Glowing Neon Carpet Lint against a 9-Volt Static Cell for a 28-damage Static zap (2x vs Cringe and A/C).',
  },

  // =========================================================================
  // TIER 3 CLASS RECIPES (Unlocked by Level 2 Class Skills + Zones 4-6 Ingredients)
  // =========================================================================
  recipe_triple_decker_melt: {
    id: 'recipe_triple_decker_melt',
    name: 'Triple-Decker Clearance Melt',
    tier: 3,
    track: 'stomach',
    outputItemId: 'triple_decker_mall_melt',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'microwave_burrito', quantity: 1 },
      { itemId: 'freon_frost_shard', quantity: 1 },
    ],
    requiredSkillId: 'food_court_clearance',
    description:
      'Security Tier 3 specialty: flash-press a Breakroom Burrito with Basement Freon Frost for 10–13 Minutes, +35 HP, +5 Guts, +3 A/C & Static Res.',
  },
  recipe_backroom_long_island: {
    id: 'recipe_backroom_long_island',
    name: 'Backroom Neon Long Island',
    tier: 3,
    track: 'liver',
    outputItemId: 'backroom_neon_long_island',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'arcade_slush_cooler', quantity: 1 },
      { itemId: 'melted_arcade_token', quantity: 1 },
    ],
    requiredSkillId: 'dumpster_mixology',
    description:
      'Hustler Tier 3 specialty: steep a Neon Arcade Slush Cooler with a Superheated Arcade Token for 11–14 Minutes, +5 Hustle, +15% Crit & +25% Quarters.',
  },
  recipe_overclocked_surge_elixir: {
    id: 'recipe_overclocked_surge_elixir',
    name: 'Overclocked 9-Volt Surge Elixir',
    tier: 3,
    track: 'jitters',
    outputItemId: 'overclocked_surge_elixir',
    outputQuantity: 1,
    ingredients: [
      { itemId: 'jolt_cola_tallboy', quantity: 1 },
      { itemId: 'static_battery_cell', quantity: 1 },
    ],
    requiredSkillId: 'caffeinated_alchemy',
    description:
      'Goth Tier 3 specialty: ionize a Jolt Cola Tallboy with a 9-Volt Static Cell for 10–12 Minutes, +35 MP, +5 Edge, +40% Spell Dmg & +3 Static Res.',
  },
};
