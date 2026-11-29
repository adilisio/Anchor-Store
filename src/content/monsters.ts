import type { MonsterDef } from './types';

export const MONSTERS: Record<string, MonsterDef> = {
  // =========================================================================
  // ZONE 1: THE WISHING FOUNTAIN (Lvl 1 — Neutral)
  // =========================================================================
  feral_pigeon_mob: {
    id: 'feral_pigeon_mob',
    name: 'Feral Mall Pigeon',
    zoneId: 'wishing_fountain',
    level: 1,
    element: 'neutral',
    maxHp: 12,
    attack: 5,
    defense: 3,
    initiative: 6,
    quartersMin: 3,
    quartersMax: 7,
    substats: 5,
    drops: [
      { itemId: 'lukewarm_nugget_cup', chance: 35 },
      { itemId: 'warm_dumpster_malt', chance: 22 },
      { itemId: 'neon_slap_bracelet', chance: 10 },
    ],
    description:
      'Has lived indoors since the skylight cracked in 1994. Subsists entirely on dropped pretzel salt and unguarded eye contact.',
    attackMessages: [
      'The Feral Mall Pigeon dive-bombs your bangs',
      'The Feral Mall Pigeon pecks furiously at your shoelaces',
      'The Feral Mall Pigeon wingslaps you while cooing in 4/4 smooth jazz',
    ],
    defeatMessage:
      'The Feral Mall Pigeon flutters up to the skylight strut and judges you silently.',
    visualKey: 'pigeon',
  },
  coin_fishing_toddler: {
    id: 'coin_fishing_toddler',
    name: 'Coin-Fishing Toddler',
    zoneId: 'wishing_fountain',
    level: 1,
    element: 'neutral',
    maxHp: 14,
    attack: 6,
    defense: 4,
    initiative: 5,
    quartersMin: 5,
    quartersMax: 10,
    substats: 6,
    drops: [
      { itemId: 'crushed_pixy_dust', chance: 35 },
      { itemId: 'flat_can_of_surge', chance: 25 },
      { itemId: 'velour_bucket_hat', chance: 10 },
    ],
    description:
      'Armed with a plastic dinosaur grabber claw and zero parental supervision since 7:15 PM. Has already claimed the east rim of the fountain.',
    attackMessages: [
      'The Coin-Fishing Toddler clacks you in the shin with a plastic T-Rex claw',
      'The Coin-Fishing Toddler splashes chlorinated wish-water into your eyes',
      'The Coin-Fishing Toddler screeches a pitch that rattles nearby storefront glass',
    ],
    defeatMessage:
      'The Coin-Fishing Toddler drops a fistful of damp change and waddles toward the toy store.',
    visualKey: 'toddler',
  },
  soggy_penny_elemental: {
    id: 'soggy_penny_elemental',
    name: 'Soggy Penny Elemental',
    zoneId: 'wishing_fountain',
    level: 1,
    element: 'neutral',
    maxHp: 16,
    attack: 6,
    defense: 4,
    initiative: 3,
    quartersMin: 6,
    quartersMax: 12,
    substats: 7,
    drops: [
      { itemId: 'warm_dumpster_malt', chance: 30 },
      { itemId: 'mall_nurse_bandage', chance: 25 },
      { itemId: 'mall_keyring', chance: 12 },
    ],
    description:
      'A sloshing humanoid mound of oxidized copper, wishing-well algae, and forgotten teenage wishes for a Sega Saturn.',
    attackMessages: [
      'The Soggy Penny Elemental hurls a handful of slimy 1989 pennies',
      'The Soggy Penny Elemental slams a damp, metallic fist into your ribs',
      'The Soggy Penny Elemental sprays you with pressurized fountain foam',
    ],
    defeatMessage:
      'The Soggy Penny Elemental collapses back into the grate with an expensive clatter.',
    visualKey: 'penny_elemental',
  },

  // =========================================================================
  // ZONE 2: THE FOOD COURT (Lvl 2 — Grease)
  // =========================================================================
  toothpick_ambusher: {
    id: 'toothpick_ambusher',
    name: 'Toothpick Ambusher',
    zoneId: 'food_court',
    level: 2,
    element: 'grease',
    maxHp: 21,
    attack: 8,
    defense: 6,
    initiative: 7,
    quartersMin: 7,
    quartersMax: 13,
    substats: 9,
    drops: [
      { itemId: 'mystery_meat_sample', chance: 45 },
      { itemId: 'lime_syrup', chance: 30 },
      { itemId: 'puka_shell_necklace', chance: 12 },
    ],
    description:
      'Lunges out from behind a potted ficus waving a silver tray of glossy bourbon chicken. Will not take "I just ate" for an answer.',
    attackMessages: [
      'The Toothpick Ambusher jabs a sizzling skewer at your collar',
      'The Toothpick Ambusher flicks scalding teriyaki glaze across your sleeve',
      'The Toothpick Ambusher aggressively shouts "FREE SAMPLE!" inches from your ear',
    ],
    defeatMessage:
      'The Toothpick Ambusher retreats behind the sneeze guard, muttering about quota.',
    visualKey: 'toothpick_ambusher',
  },
  sbarro_oil_slime: {
    id: 'sbarro_oil_slime',
    name: 'Sbarro Oil Slime',
    zoneId: 'food_court',
    level: 2,
    element: 'grease',
    maxHp: 24,
    attack: 9,
    defense: 6,
    initiative: 4,
    quartersMin: 8,
    quartersMax: 14,
    substats: 10,
    drops: [
      { itemId: 'grease_packet', chance: 55 },
      { itemId: 'cold_soft_pretzel', chance: 35 },
      { itemId: 'jnco_jeans', chance: 10 },
    ],
    description:
      'Congealed from ten thousand folded slices of pepperoni pizza blotted with insufficient napkins. Translucent, orange, and deeply hostile.',
    attackMessages: [
      'The Sbarro Oil Slime splatters boiling oregano-tinted grease onto your shoes',
      'The Sbarro Oil Slime oozes over your ankle, threatening permanent dry-cleaning fees',
      'The Sbarro Oil Slime belches a cloud of heat-lamp marinara vapor',
    ],
    defeatMessage:
      'The Sbarro Oil Slime flattens into an unnervingly glossy puddle beneath Table 12.',
    visualKey: 'oil_slime',
  },
  rogue_pretzel_roller: {
    id: 'rogue_pretzel_roller',
    name: 'Rogue Pretzel Roller',
    zoneId: 'food_court',
    level: 2,
    element: 'grease',
    maxHp: 23,
    attack: 9,
    defense: 7,
    initiative: 6,
    quartersMin: 8,
    quartersMax: 14,
    substats: 10,
    drops: [
      { itemId: 'cold_soft_pretzel', chance: 50 },
      { itemId: 'grease_packet', chance: 35 },
      { itemId: 'lime_syrup', chance: 25 },
      { itemId: 'crushed_pixy_dust', chance: 25 },
    ],
    description:
      'A flour-dusted dough artisan who snapped after the eleventh consecutive hour of twisting cinnamon knots to Kenny G.',
    attackMessages: [
      'The Rogue Pretzel Roller whips a three-foot rope of raw dough at your knees',
      'The Rogue Pretzel Roller flings a blinding handful of coarse pretzel salt',
      'The Rogue Pretzel Roller swings a butter-slicked aluminum baking sheet',
    ],
    defeatMessage:
      'The Rogue Pretzel Roller tosses down his paper hat and storms into the walk-in cooler.',
    visualKey: 'pretzel_roller',
  },
  sample_cartel_don: {
    id: 'sample_cartel_don',
    name: 'The Sample Cartel Don',
    zoneId: 'food_court',
    level: 2,
    element: 'grease',
    maxHp: 42,
    attack: 11,
    defense: 8,
    initiative: 7,
    quartersMin: 25,
    quartersMax: 35,
    substats: 22,
    isBoss: true,
    drops: [
      { itemId: 'frozen_pretzel_club', chance: 100 },
      { itemId: 'double_buttered_pretzel', chance: 100 },
      { itemId: 'grease_packet', chance: 100 },
    ],
    description:
      'Ruler of the central Food Court seating ring. Wears a pleated chef toque tilted at a gangster angle and dual-wields chrome warming trays.',
    attackMessages: [
      'The Sample Cartel Don hurls a barrage of flaming bourbon-chicken toothpicks',
      'The Sample Cartel Don slams a gleaming buffet tray straight into your sternum',
      'The Sample Cartel Don snaps his fingers and splashes you with VIP fryer oil',
    ],
    defeatMessage:
      'The Sample Cartel Don drops his velvet-lined sample tray and concedes the entire Food Court.',
    visualKey: 'sample_cartel_don',
  },

  // =========================================================================
  // ZONE 3: DEPARTMENT STORE GROUND FLOOR (Lvl 3 — Perfume/Cologne)
  // =========================================================================
  drakkar_noir_phantom: {
    id: 'drakkar_noir_phantom',
    name: 'Drakkar Noir Phantom',
    zoneId: 'dept_store',
    level: 3,
    element: 'perfume',
    maxHp: 30,
    attack: 11,
    defense: 9,
    initiative: 8,
    quartersMin: 11,
    quartersMax: 18,
    substats: 14,
    drops: [
      { itemId: 'cologne_bomb', chance: 40 },
      { itemId: 'kiosk_espresso_shot', chance: 30 },
      { itemId: 'anti_skip_walkman', chance: 12 },
    ],
    description:
      'A translucent purple-black haze coalesced from ten thousand aggressive cologne demonstrations near the cosmetics island. Smells like senior prom.',
    attackMessages: [
      'The Drakkar Noir Phantom envelops you in an eye-watering cloud of spicy lavender',
      'The Drakkar Noir Phantom lashes out with a tendril of 1997 aerosol musk',
      'The Drakkar Noir Phantom blasts your sinuses with Concentrated Tester No. 5',
    ],
    defeatMessage:
      'The Drakkar Noir Phantom dissipates into the return air vent, leaving your jacket permanently scented.',
    visualKey: 'drakkar_phantom',
  },
  mannequin_mimic: {
    id: 'mannequin_mimic',
    name: 'Mannequin Mimic',
    zoneId: 'dept_store',
    level: 3,
    element: 'perfume',
    maxHp: 34,
    attack: 12,
    defense: 10,
    initiative: 6,
    quartersMin: 12,
    quartersMax: 20,
    substats: 15,
    drops: [
      { itemId: 'frosted_tip_wig', chance: 18 },
      { itemId: 'cologne_tester_shield', chance: 18 },
      { itemId: 'crushed_pixy_dust', chance: 35 },
      { itemId: 'lime_syrup', chance: 30 },
    ],
    description:
      'Stands perfectly frozen in an autumn-sweater display until you check the price tag, then swivels its fiberglass torso with an audible crack.',
    attackMessages: [
      'The Mannequin Mimic swings a detachable fiberglass arm like a baseball bat',
      'The Mannequin Mimic trips you with a trailing scarf drenched in Cucumber Melon',
      'The Mannequin Mimic strikes a devastatingly rigid catalog pose straight into your jaw',
    ],
    defeatMessage:
      'The Mannequin Mimic topples into a pile of folded khakis, limbs popping neatly off at the sockets.',
    visualKey: 'mannequin_mimic',
  },
  aggressive_fragrance_clerk: {
    id: 'aggressive_fragrance_clerk',
    name: 'Aggressive Fragrance Clerk',
    zoneId: 'dept_store',
    level: 3,
    element: 'perfume',
    maxHp: 32,
    attack: 12,
    defense: 9,
    initiative: 9,
    quartersMin: 13,
    quartersMax: 22,
    substats: 16,
    drops: [
      { itemId: 'cologne_bomb', chance: 45 },
      { itemId: 'icee_slush_bomb', chance: 25 },
      { itemId: 'cologne_tester_shield', chance: 15 },
      { itemId: 'price_gun_repeater', chance: 10 },
    ],
    description:
      'Dual-wields crystal atomizer bottles with tactical holsters clipped to a crisp black blazer. Has never missed a spritz since October 1997 began.',
    attackMessages: [
      'The Aggressive Fragrance Clerk double-taps your collarbone with Cool Water mist',
      'The Aggressive Fragrance Clerk fans a weaponized scent card directly into your nostrils',
      'The Aggressive Fragrance Clerk blocks the aisle and demands to know who you are shopping for',
    ],
    defeatMessage:
      'The Aggressive Fragrance Clerk runs out of tester strips and retreats behind the marble counter.',
    visualKey: 'fragrance_clerk',
  },
};
