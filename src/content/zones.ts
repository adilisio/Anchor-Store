import type { ZoneDef } from './types';

export const ZONES: Record<string, ZoneDef> = {
  wishing_fountain: {
    id: 'wishing_fountain',
    name: 'The Wishing Fountain',
    level: 1,
    dominantElement: 'neutral',
    description:
      'The tiled heart of the concourse where Brad Sterling’s cursed silver dollar froze October 17, 1997 in place. Chlorine mist, pennies, and territorial pigeons.',
    unlockedByDefault: true,
    baseNonCombatRate: 15,
    monsterIds: [
      'feral_pigeon_mob',
      'coin_fishing_toddler',
      'soggy_penny_elemental',
    ],
    nonCombatIds: ['coin_fountain_standoff', 'janitor_mop_closet'],
    questId: 'clear_the_drain',
  },
  food_court: {
    id: 'food_court',
    name: 'The Food Court',
    level: 2,
    dominantElement: 'grease',
    description:
      'A neon-lit colosseum of fiberglass booths, sizzling Sbarro lamps, and aproned enforcers patrolling for anyone who declines a toothpick.',
    unlockedByDefault: false,
    baseNonCombatRate: 15,
    monsterIds: [
      'toothpick_ambusher',
      'sbarro_oil_slime',
      'rogue_pretzel_roller',
    ],
    bossMonsterId: 'sample_cartel_don',
    nonCombatIds: ['free_sample_ambush', 'sbarro_heat_lamp'],
    questId: 'break_sample_cartel',
  },
  dept_store: {
    id: 'dept_store',
    name: 'Department Store Ground Floor',
    level: 3,
    dominantElement: 'perfume',
    description:
      'An endless marble labyrinth of cosmetics islands, rotating sweater racks, and aerosolized Drakkar Noir thick enough to chew.',
    unlockedByDefault: false,
    baseNonCombatRate: 15,
    monsterIds: [
      'drakkar_noir_phantom',
      'mannequin_mimic',
      'aggressive_fragrance_clerk',
    ],
    nonCombatIds: ['drakkar_noir_fogbank', 'clearance_rack_labyrinth'],
    questId: 'spritzer_gauntlet',
  },
};
