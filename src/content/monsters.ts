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
    maxHp: 10,
    attack: 4,
    defense: 2,
    initiative: 5,
    quartersMin: 4,
    quartersMax: 8,
    substats: 4,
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
    maxHp: 11,
    attack: 4,
    defense: 2,
    initiative: 4,
    quartersMin: 5,
    quartersMax: 10,
    substats: 4,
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
    maxHp: 13,
    attack: 5,
    defense: 3,
    initiative: 3,
    quartersMin: 6,
    quartersMax: 12,
    substats: 5,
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
    substats: 2,
    drops: [
      { itemId: 'mystery_meat_sample', chance: 45 },
      { itemId: 'lime_syrup', chance: 30 },
      { itemId: 'puka_shell_necklace', chance: 14 },
      { itemId: 'shiny_kiosk_vest', chance: 14 },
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
    substats: 4,
    drops: [
      { itemId: 'grease_packet', chance: 55 },
      { itemId: 'cold_soft_pretzel', chance: 35 },
      { itemId: 'jnco_jeans', chance: 16 },
      { itemId: 'security_polo', chance: 14 },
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
    substats: 4,
    drops: [
      { itemId: 'cold_soft_pretzel', chance: 50 },
      { itemId: 'grease_packet', chance: 35 },
      { itemId: 'lime_syrup', chance: 25 },
      { itemId: 'crushed_pixy_dust', chance: 25 },
      { itemId: 'pleated_khakis', chance: 14 },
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
    substats: 12,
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
    substats: 2,
    drops: [
      { itemId: 'cologne_bomb', chance: 40 },
      { itemId: 'kiosk_espresso_shot', chance: 30 },
      { itemId: 'anti_skip_walkman', chance: 14 },
      { itemId: 'oversized_band_tee', chance: 16 },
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
    substats: 3,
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
    substats: 2,
    drops: [
      { itemId: 'cologne_bomb', chance: 45 },
      { itemId: 'icee_slush_bomb', chance: 25 },
      { itemId: 'cologne_tester_shield', chance: 15 },
      { itemId: 'price_gun_repeater', chance: 14 },
      { itemId: 'tear_away_track_pants', chance: 16 },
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

  // =========================================================================
  // ZONE 4: VIDEO RENTAL & ELECTRONICS (Lvl 4 — Static)
  // =========================================================================
  unrewound_vhs_wraith: {
    id: 'unrewound_vhs_wraith',
    name: 'Unrewound VHS Wraith',
    zoneId: 'video_rental',
    level: 4,
    element: 'static',
    maxHp: 42,
    attack: 19,
    defense: 11,
    initiative: 10,
    quartersMin: 18,
    quartersMax: 26,
    substats: 2,
    drops: [
      { itemId: 'magnetic_tape_spool', chance: 55 },
      { itemId: 'jolt_cola_tallboy', chance: 30 },
      { itemId: 'radioshack_headset', chance: 22 },
      { itemId: 'spiked_wallet_chain', chance: 18 },
      { itemId: 'mall_nurse_bandage', chance: 24 },
    ],
    description:
      'A shrieking tangle of loose magnetic cassette ribbon trailing out of an empty "Independence Day" clam-shell case. Despises anyone who skips the FBI warning.',
    attackMessages: [
      'The Unrewound VHS Wraith whips a razor-thin strand of tracking distortion across your shins',
      'The Unrewound VHS Wraith blasts deafening end-credits static directly into your ears',
      'The Unrewound VHS Wraith tangles your ankles in unrewound tape',
    ],
    defeatMessage:
      'The Unrewound VHS Wraith clicks loudly, auto-rewinds into its plastic case, and drops into the return slot.',
    visualKey: 'vhs_wraith',
  },
  crt_snow_golem: {
    id: 'crt_snow_golem',
    name: 'CRT Snow Golem',
    zoneId: 'video_rental',
    level: 4,
    element: 'static',
    maxHp: 46,
    attack: 20,
    defense: 12,
    initiative: 8,
    quartersMin: 20,
    quartersMax: 28,
    substats: 3,
    drops: [
      { itemId: 'static_battery_cell', chance: 45 },
      { itemId: 'microwave_burrito', chance: 30 },
      { itemId: 'crt_glass_buckler', chance: 22 },
      { itemId: 'fryer_skimmer_mace', chance: 20 },
    ],
    description:
      'Three stacked 27-inch Trinitron floor models fused together by channel-3 snow. Smells intensely of warm ozone and dust.',
    attackMessages: [
      'The CRT Snow Golem discharges a crackling blue arc of degaussing static',
      'The CRT Snow Golem slams a 90-pound curved glass tube into your shoulder',
      'The CRT Snow Golem hums at 15.7 kHz until your fillings vibrate',
    ],
    defeatMessage:
      'The CRT Snow Golem collapses into a white horizontal line and blinks out with a tiny pop.',
    visualKey: 'crt_golem',
  },
  radioshack_battery_hoarder: {
    id: 'radioshack_battery_hoarder',
    name: 'RadioShack Battery Hoarder',
    zoneId: 'video_rental',
    level: 4,
    element: 'static',
    maxHp: 44,
    attack: 19,
    defense: 11,
    initiative: 11,
    quartersMin: 20,
    quartersMax: 30,
    substats: 2,
    drops: [
      { itemId: 'static_battery_cell', chance: 55 },
      { itemId: 'magnetic_tape_spool', chance: 35 },
      { itemId: 'gold_clip_pager', chance: 22 },
      { itemId: 'mega_bass_walkman', chance: 16 },
    ],
    description:
      'Clutching a lifetime supply of Battery-of-the-Month punch cards and demanding your phone number and ZIP code before you even buy a fuse.',
    attackMessages: [
      'The RadioShack Battery Hoarder pelts you with leaking D-cell blister packs',
      'The RadioShack Battery Hoarder zaps your knuckles with a daisy-chained 9-volt baton',
      'The RadioShack Battery Hoarder demands your home ZIP code at painful volume',
    ],
    defeatMessage:
      'The RadioShack Battery Hoarder retreats behind the solder-wick display clutching his punch cards.',
    visualKey: 'battery_hoarder',
  },
  late_fee_lich: {
    id: 'late_fee_lich',
    name: 'The Late-Fee Lich',
    zoneId: 'video_rental',
    level: 4,
    element: 'static',
    maxHp: 74,
    attack: 22,
    defense: 12,
    initiative: 11,
    quartersMin: 50,
    quartersMax: 65,
    substats: 8,
    isBoss: true,
    drops: [
      { itemId: 'crt_degaussing_wand', chance: 100 },
      { itemId: 'static_battery_cell', chance: 100 },
      { itemId: 'security_trauma_kit', chance: 100 },
    ],
    description:
      'An undead blue-vested shift manager levitating above the drop-box behind a glowing barcode scanner and a 40-foot dot-matrix ledger of compounded $3.50 rewind penalties.',
    attackMessages: [
      'The Late-Fee Lich scans your forehead with a blistering red laser for $147.50 in overdue static',
      'The Late-Fee Lich lashes you with a spectral whip of tractor-feed receipt paper',
      'The Late-Fee Lich summons a howling vortex of unrewound "Titanic" two-tape sets',
    ],
    defeatMessage:
      'The Late-Fee Lich stamps "WAIVED — ONE TIME COURTESY" across his own forehead and dissolves into blue snow.',
    visualKey: 'late_fee_lich',
  },

  // =========================================================================
  // ZONE 5: THE ARCADE & NEON CARPET (Lvl 5 — Static / Cringe)
  // =========================================================================
  sticky_joystick_lurker: {
    id: 'sticky_joystick_lurker',
    name: 'Sticky-Joystick Lurker',
    zoneId: 'the_arcade',
    level: 5,
    element: 'static',
    maxHp: 50,
    attack: 22,
    defense: 13,
    initiative: 12,
    quartersMin: 24,
    quartersMax: 34,
    substats: 2,
    drops: [
      { itemId: 'neon_carpet_lint', chance: 55 },
      { itemId: 'jolt_cola_tallboy', chance: 30 },
      { itemId: 'ripstop_cargo_pants', chance: 22 },
      { itemId: 'security_trauma_kit', chance: 20 },
    ],
    description:
      'A hunched creature fused permanently to a Street Fighter II control panel by seventeen layers of spilled cherry ICEE and static grime.',
    attackMessages: [
      'The Sticky-Joystick Lurker mashes a frantic quarter-circle shock straight through the coin door',
      'The Sticky-Joystick Lurker flings a glob of glowing neon-carpet soda sludge',
      'The Sticky-Joystick Lurker yells "MY QUARTER WAS UP NEXT!" with ear-splitting static',
    ],
    defeatMessage:
      'The Sticky-Joystick Lurker loses its combo rhythm and slinks behind the Cruis’n USA cabinet.',
    visualKey: 'joystick_lurker',
  },
  token_goblin: {
    id: 'token_goblin',
    name: 'Token Goblin',
    zoneId: 'the_arcade',
    level: 5,
    element: 'cringe',
    maxHp: 52,
    attack: 23,
    defense: 13,
    initiative: 13,
    quartersMin: 28,
    quartersMax: 40,
    substats: 3,
    drops: [
      { itemId: 'melted_arcade_token', chance: 55 },
      { itemId: 'arcade_slush_cooler', chance: 32 },
      { itemId: 'blacklight_puka_shells', chance: 22 },
    ],
    description:
      'A twitchy gremlin in an oversized change-machine apron who hovers inches behind players waiting to snatch forgotten prize tickets.',
    attackMessages: [
      'The Token Goblin whips a braided ribbon of 200 Skee-Ball tickets across your face',
      'The Token Goblin tries to sell you a slightly chewed slap bracelet for four tokens',
      'The Token Goblin pelts you with scorching-hot brass arcade tokens',
    ],
    defeatMessage:
      'The Token Goblin drops a jingling handful of prize tokens and dives under the coin-pusher.',
    visualKey: 'token_goblin',
  },
  laser_tag_tryhard: {
    id: 'laser_tag_tryhard',
    name: 'Laser-Tag Tryhard',
    zoneId: 'the_arcade',
    level: 5,
    element: 'cringe',
    maxHp: 54,
    attack: 23,
    defense: 14,
    initiative: 14,
    quartersMin: 26,
    quartersMax: 38,
    substats: 2,
    drops: [
      { itemId: 'neon_carpet_lint', chance: 45 },
      { itemId: 'melted_arcade_token', chance: 40 },
      { itemId: 'neon_arcade_windbreaker', chance: 22 },
      { itemId: 'overclocked_laser_phaser', chance: 18 },
    ],
    description:
      'Twenty-four years old, wearing tactical fingerless gloves, combat-rolling across blacklight carpet to tag ten-year-olds. Radiates unbearable Cringe.',
    attackMessages: [
      'The Laser-Tag Tryhard performs an unnecessary tuck-and-roll and yells "TANGO DOWN!"',
      'The Laser-Tag Tryhard blinds you with his glowing neon chest harness while quoting action movies',
      'The Laser-Tag Tryhard fires a triple-burst of aggressively awkward sportsmanship',
    ],
    defeatMessage:
      'The Laser-Tag Tryhard blames lag on the arena fog machine and storms toward the snack counter.',
    visualKey: 'laser_tryhard',
  },
  arcade_high_score_king: {
    id: 'arcade_high_score_king',
    name: 'A.S.S. (The High-Score Monarch)',
    zoneId: 'the_arcade',
    level: 5,
    element: 'cringe',
    maxHp: 94,
    attack: 26,
    defense: 15,
    initiative: 14,
    quartersMin: 65,
    quartersMax: 85,
    substats: 10,
    isBoss: true,
    drops: [
      { itemId: 'arcade_strategy_guide', chance: 100 },
      { itemId: 'melted_arcade_token', chance: 100 },
      { itemId: 'security_trauma_kit', chance: 100 },
    ],
    description:
      'Reigning holder of the top ten slots on every cabinet in the Arcade. Wears a backlit crown of prize tickets, twin sweatbands, and an aura of weaponized 1997 bragging.',
    attackMessages: [
      'A.S.S. executes a frame-perfect sweep kick while explaining frame data nobody asked about',
      'A.S.S. blinds you with an unsolicited demonstration of his 1996 regional trophy',
      'A.S.S. unleashes a blazing neon combo of pure second-hand embarrassment',
    ],
    defeatMessage:
      'The cabinet chimes "NEW HIGH SCORE!" as A.S.S.’s glowing crown flickers out and drops to the neon carpet.',
    visualKey: 'high_score_king',
  },

  // =========================================================================
  // ZONE 6: ANCHOR STORE CLEARANCE BASEMENT (Lvl 6 — A/C)
  // =========================================================================
  blasting_vent_specter: {
    id: 'blasting_vent_specter',
    name: 'Blasting Vent Specter',
    zoneId: 'clearance_basement',
    level: 6,
    element: 'ac',
    maxHp: 62,
    attack: 26,
    defense: 16,
    initiative: 14,
    quartersMin: 30,
    quartersMax: 44,
    substats: 8,
    drops: [
      { itemId: 'freon_frost_shard', chance: 55 },
      { itemId: 'microwave_burrito', chance: 32 },
      { itemId: 'clearance_fleece_beanie', chance: 24 },
      { itemId: 'security_trauma_kit', chance: 22 },
    ],
    description:
      'A howling column of sub-zero conditioned air pouring endlessly from a rusted basement ceiling louver. Freezes hairspray solid in 1.4 seconds.',
    attackMessages: [
      'The Blasting Vent Specter blasts you with a gale of 48-degree retail air conditioning',
      'The Blasting Vent Specter rattles frozen ceiling tiles straight down onto your head',
      'The Blasting Vent Specter chills your spine with whistling ductwork reverb',
    ],
    defeatMessage:
      'The Blasting Vent Specter shrieks up the galvanized shaft and bangs the damper shut.',
    visualKey: 'vent_specter',
  },
  animatronic_mall_santa: {
    id: 'animatronic_mall_santa',
    name: 'Animatronic Mall Santa',
    zoneId: 'clearance_basement',
    level: 6,
    element: 'ac',
    maxHp: 68,
    attack: 27,
    defense: 17,
    initiative: 12,
    quartersMin: 32,
    quartersMax: 46,
    substats: 9,
    drops: [
      { itemId: 'freon_frost_shard', chance: 45 },
      { itemId: 'clearance_tag_roll', chance: 50 },
      { itemId: 'basement_thermal_pants', chance: 24 },
      { itemId: 'clearance_down_parka', chance: 18 },
    ],
    description:
      'Stored prematurely in the Clearance Basement since January 1997. Its frost-rimed pneumatic jaw still clicks "HO... HO... HO..." at half speed.',
    attackMessages: [
      'The Animatronic Mall Santa swings a frost-crusted velvet sack full of display bricks',
      'The Animatronic Mall Santa exhales a pneumatic puff of liquid-cold peppermint mist',
      'The Animatronic Mall Santa locks onto you with twitching fiberglass eyes and delivers an icy high-five',
    ],
    defeatMessage:
      'The Animatronic Mall Santa slumps sideways into a cardboard sleigh, its cassette loop winding down to a groan.',
    visualKey: 'animatronic_santa',
  },
  frostbitten_stock_clerk: {
    id: 'frostbitten_stock_clerk',
    name: 'Frostbitten Stock Clerk',
    zoneId: 'clearance_basement',
    level: 6,
    element: 'ac',
    maxHp: 64,
    attack: 26,
    defense: 16,
    initiative: 15,
    quartersMin: 32,
    quartersMax: 46,
    substats: 9,
    drops: [
      { itemId: 'clearance_tag_roll', chance: 55 },
      { itemId: 'freon_frost_shard', chance: 40 },
      { itemId: 'master_basement_keyring', chance: 24 },
      { itemId: 'space_heater_cannon', chance: 18 },
    ],
    description:
      'Sent downstairs on October 17, 1997 to "check the back for a size 10" and never seen again. Wields an ice-encrusted box cutter and an endless pallet jack.',
    attackMessages: [
      'The Frostbitten Stock Clerk rams a frost-rimmed pallet jack straight at your ankles',
      'The Frostbitten Stock Clerk pelts you with rock-hard clearance wool sweaters',
      'The Frostbitten Stock Clerk whispers "Let me check the back..." in a bone-chilling draft',
    ],
    defeatMessage:
      'The Frostbitten Stock Clerk mutters "We’re out of stock" and glides back behind the shelving units.',
    visualKey: 'stock_clerk',
  },
  thermostat_warden: {
    id: 'thermostat_warden',
    name: 'The Lockbox Thermostat Warden',
    zoneId: 'clearance_basement',
    level: 6,
    element: 'ac',
    maxHp: 118,
    attack: 30,
    defense: 17,
    initiative: 15,
    quartersMin: 80,
    quartersMax: 100,
    substats: 24,
    isBoss: true,
    drops: [
      { itemId: 'clearance_down_parka', chance: 100 },
      { itemId: 'master_basement_keyring', chance: 100 },
      { itemId: 'freon_frost_shard', chance: 100 },
    ],
    description:
      'A towering galvanized-steel HVAC sentinel guarding the basement master dial behind a yellowed plastic tamper-proof lockbox bolted at 54°F by decree of the Locked Management Office.',
    attackMessages: [
      'The Lockbox Thermostat Warden unleashes a hurricane of Arctic Freon exhaust',
      'The Lockbox Thermostat Warden slams you with a frosted copper condenser coil',
      'The Lockbox Thermostat Warden clicks the dial down to 49°F, coating the floor in razor-sharp rime',
    ],
    defeatMessage:
      'The plastic lockbox shatters! You crank the Basement Thermostat to a glorious 72°F as warm air floods the Anchor Store.',
    visualKey: 'thermostat_warden',
  },
};
