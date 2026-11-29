import type { ItemDef } from './types';

export const ITEMS: Record<string, ItemDef> = {
  // =========================================================================
  // EQUIPMENT — HATS (3)
  // =========================================================================
  clearance_visor: {
    id: 'clearance_visor',
    name: 'Clearance Visor',
    category: 'equipment',
    description:
      'Translucent green plastic visor marked down to $1.97. Shields your eyes from both fluorescent buzz and airborne Drakkar Noir.',
    buyPrice: 28,
    sellPrice: 10,
    equipment: {
      slot: 'hat',
      visualKey: 'visor',
      modifiers: {
        hustle: 1,
        armor: 1,
        resistances: { perfume: 2 },
      },
    },
  },
  velour_bucket_hat: {
    id: 'velour_bucket_hat',
    name: 'Velour Bucket Hat',
    category: 'equipment',
    description:
      'Deep burgundy velour purchased at a kiosk that only accepts cash. Traps stray CRT static like a felt antenna.',
    buyPrice: 26,
    sellPrice: 10,
    equipment: {
      slot: 'hat',
      visualKey: 'bucket_hat',
      modifiers: {
        edge: 2,
        armor: 1,
        resistances: { static: 1, perfume: 1 },
      },
    },
  },
  frosted_tip_wig: {
    id: 'frosted_tip_wig',
    name: 'Frosted-Tip Wig',
    category: 'equipment',
    description:
      'Rigidly gelled synthetic spikes bleached to peak 1997 luminance. Wearing it makes clerks treat you like a manager.',
    sellPrice: 16,
    equipment: {
      slot: 'hat',
      visualKey: 'frosted_wig',
      modifiers: {
        hustle: 2,
        edge: 1,
        armor: 2,
        resistances: { cringe: 2, perfume: 1 },
      },
    },
  },

  // =========================================================================
  // EQUIPMENT — WEAPONS (8: 3 Class Starters + 5 Upgrades)
  // =========================================================================
  plastic_flashlight: {
    id: 'plastic_flashlight',
    name: 'Plastic Security Flashlight',
    category: 'equipment',
    description:
      'Standard-issue yellow Eveready flashlight held together with black electrical tape. Flickers meaningfully when waved at loiterers.',
    sellPrice: 3,
    equipment: {
      slot: 'weapon',
      weaponKind: 'melee',
      weaponPower: 12,
      weaponElement: 'neutral',
      visualKey: 'maglite',
      modifiers: { guts: 1 },
    },
  },
  cheap_wallet_chain: {
    id: 'cheap_wallet_chain',
    name: 'Tarnished Wallet Chain',
    category: 'equipment',
    description:
      'Lightweight novelty chain bought off a spinning rack for $4.99. Clinks with just enough 1997 angst to bruise shins.',
    sellPrice: 3,
    equipment: {
      slot: 'weapon',
      weaponKind: 'occult',
      weaponPower: 12,
      weaponElement: 'cringe',
      visualKey: 'wallet_chain',
      modifiers: { edge: 1, spellDamage: 1 },
    },
  },
  bargain_laser_pen: {
    id: 'bargain_laser_pen',
    name: 'Bargain-Bin Laser Pen',
    category: 'equipment',
    description:
      'A scratched chrome pointer bought from a folding table near RadioShack. Weak battery, razor-sharp Hustle aim.',
    sellPrice: 3,
    equipment: {
      slot: 'weapon',
      weaponKind: 'ranged',
      weaponPower: 12,
      weaponElement: 'neutral',
      visualKey: 'laser_pointer',
      modifiers: { hustle: 1, critChance: 3 },
    },
  },
  d_cell_maglite: {
    id: 'd_cell_maglite',
    name: 'D-Cell Maglite',
    category: 'equipment',
    description:
      'Four pounds of ribbed black aluminum loaded with leaking 1996 batteries. Officially a flashlight; unofficially a medieval mace.',
    buyPrice: 15,
    sellPrice: 6,
    equipment: {
      slot: 'weapon',
      weaponKind: 'melee',
      weaponPower: 18,
      weaponElement: 'neutral',
      visualKey: 'maglite',
      modifiers: { guts: 2 },
    },
  },
  spiked_wallet_chain: {
    id: 'spiked_wallet_chain',
    name: 'Spiked Wallet Chain',
    category: 'equipment',
    description:
      'Forty-two inches of chrome-plated angst anchored to an empty velcro wallet. Channels weaponized second-hand embarrassment.',
    buyPrice: 15,
    sellPrice: 6,
    equipment: {
      slot: 'weapon',
      weaponKind: 'occult',
      weaponPower: 18,
      weaponElement: 'cringe',
      visualKey: 'wallet_chain',
      modifiers: { edge: 2, spellDamage: 2 },
    },
  },
  keychain_laser_pointer: {
    id: 'keychain_laser_pointer',
    name: 'Keychain Laser Pointer',
    category: 'equipment',
    description:
      'Class IIIa red dot menace banned from every multiplex in the tri-county area. Terrifyingly accurate across a food court.',
    buyPrice: 15,
    sellPrice: 6,
    equipment: {
      slot: 'weapon',
      weaponKind: 'ranged',
      weaponPower: 18,
      weaponElement: 'neutral',
      visualKey: 'laser_pointer',
      modifiers: { hustle: 2, critChance: 5 },
    },
  },
  frozen_pretzel_club: {
    id: 'frozen_pretzel_club',
    name: 'Walk-In Freezer Pretzel Club',
    category: 'equipment',
    description:
      'A forgotten Bavarian twist left in the Auntie-Matter deep freeze since Labor Day. Solid A/C frostbite on a salty handle.',
    sellPrice: 18,
    equipment: {
      slot: 'weapon',
      weaponKind: 'melee',
      weaponPower: 24,
      weaponElement: 'ac',
      visualKey: 'frozen_pretzel',
      modifiers: { guts: 2, flatDamage: 2 },
    },
  },
  price_gun_repeater: {
    id: 'price_gun_repeater',
    name: 'Rapid-Fire Price Gun',
    category: 'equipment',
    description:
      'Fires fluorescent yellow $9.99 stickers at 140 RPM. Clerks flinch instinctively when they hear the trigger click.',
    buyPrice: 40,
    sellPrice: 16,
    equipment: {
      slot: 'weapon',
      weaponKind: 'ranged',
      weaponPower: 24,
      weaponElement: 'neutral',
      visualKey: 'price_gun',
      modifiers: { hustle: 3, critChance: 5 },
    },
  },

  // =========================================================================
  // EQUIPMENT — OFF-HAND (3)
  // =========================================================================
  laminated_clipboard: {
    id: 'laminated_clipboard',
    name: 'Laminated Clipboard',
    category: 'equipment',
    description:
      'Carries a blank Mall Incident Report and enough bureaucratic gravity to deflect flying pretzel butter.',
    buyPrice: 20,
    sellPrice: 8,
    equipment: {
      slot: 'offhand',
      visualKey: 'clipboard',
      modifiers: {
        armor: 2,
        guts: 1,
        resistances: { grease: 1 },
      },
    },
  },
  cursed_vhs_tape: {
    id: 'cursed_vhs_tape',
    name: 'Unrewound VHS Tape',
    category: 'equipment',
    description:
      'A Blockbuster rental of "Hackers" with a sticky "Be Kind, Rewind" label. Radiates low-grade electromagnetic dread.',
    buyPrice: 22,
    sellPrice: 9,
    equipment: {
      slot: 'offhand',
      visualKey: 'vhs_tape',
      modifiers: {
        edge: 2,
        spellDamage: 3,
        resistances: { static: 1 },
      },
    },
  },
  cologne_tester_shield: {
    id: 'cologne_tester_shield',
    name: 'Jumbo Cologne Tester',
    category: 'equipment',
    description:
      'A promotional cardboard display bottle the size of a fire hydrant. Surprisingly effective as both buckler and bargaining chip.',
    sellPrice: 14,
    equipment: {
      slot: 'offhand',
      visualKey: 'cologne_tester',
      modifiers: {
        hustle: 2,
        armor: 1,
        quartersPct: 10,
        resistances: { perfume: 2 },
      },
    },
  },

  // =========================================================================
  // EQUIPMENT — SHIRTS (3)
  // =========================================================================
  security_polo: {
    id: 'security_polo',
    name: 'Mustard-Stained Security Polo',
    category: 'equipment',
    description:
      '100% breathable-in-theory polyester with an embroidered gold badge. Repels fryer oil through sheer synthetic stubbornness.',
    buyPrice: 25,
    sellPrice: 10,
    equipment: {
      slot: 'shirt',
      visualKey: 'security_polo',
      modifiers: {
        guts: 2,
        armor: 2,
        maxHp: 4,
        resistances: { grease: 2 },
      },
    },
  },
  oversized_band_tee: {
    id: 'oversized_band_tee',
    name: 'Oversized Band Tee',
    category: 'equipment',
    description:
      'Faded black cotton commemorating a 1996 amphitheater tour you definitely pretended to attend. Smells faintly of clove smoke.',
    buyPrice: 25,
    sellPrice: 10,
    equipment: {
      slot: 'shirt',
      visualKey: 'band_tee',
      modifiers: {
        edge: 2,
        armor: 1,
        maxMp: 5,
        resistances: { perfume: 1, static: 1 },
      },
    },
  },
  shiny_kiosk_vest: {
    id: 'shiny_kiosk_vest',
    name: 'Shiny Kiosk Vest',
    category: 'equipment',
    description:
      'Iridescent teal nylon vest with six pockets optimized for loose quarters and unauthorized sample trays.',
    buyPrice: 28,
    sellPrice: 11,
    equipment: {
      slot: 'shirt',
      visualKey: 'kiosk_vest',
      modifiers: {
        hustle: 2,
        armor: 1,
        dodgeChance: 10,
        quartersPct: 10,
      },
    },
  },

  // =========================================================================
  // EQUIPMENT — PANTS (3)
  // =========================================================================
  pleated_khakis: {
    id: 'pleated_khakis',
    name: 'Stiff Pleated Khakis',
    category: 'equipment',
    description:
      'Starched so aggressively they can stand upright in a locker on their own. Dependable leg armor for mall patrol.',
    buyPrice: 22,
    sellPrice: 9,
    equipment: {
      slot: 'pants',
      visualKey: 'khakis',
      modifiers: {
        guts: 1,
        armor: 2,
        maxHp: 5,
      },
    },
  },
  jnco_jeans: {
    id: 'jnco_jeans',
    name: '40-Inch Leg JNCO Jeans',
    category: 'equipment',
    description:
      'Each pant leg could shelter a small terrier and at least three stolen CD-ROM spindles. Sweeps stray loot off the tile.',
    sellPrice: 15,
    equipment: {
      slot: 'pants',
      visualKey: 'jnco_jeans',
      modifiers: {
        edge: 2,
        armor: 1,
        itemDropPct: 15,
      },
    },
  },
  tear_away_track_pants: {
    id: 'tear_away_track_pants',
    name: 'Tear-Away Track Pants',
    category: 'equipment',
    description:
      'Snap buttons running full length down both seams. Nobody knows why you would tear them off mid-mall, yet everyone fears it.',
    buyPrice: 24,
    sellPrice: 10,
    equipment: {
      slot: 'pants',
      visualKey: 'track_pants',
      modifiers: {
        hustle: 2,
        armor: 1,
        initiative: 15,
        dodgeChance: 5,
      },
    },
  },

  // =========================================================================
  // EQUIPMENT — ACCESSORIES (5)
  // =========================================================================
  translucent_pager: {
    id: 'translucent_pager',
    name: 'Translucent Teal Pager',
    category: 'equipment',
    description:
      'Clips to your waistband and displays cryptic 1997 codes like "143" and "911 SBARRO". Keeps your reflexes razor-sharp.',
    buyPrice: 18,
    sellPrice: 7,
    equipment: {
      slot: 'accessory',
      modifiers: {
        hustle: 1,
        initiative: 10,
      },
    },
  },
  neon_slap_bracelet: {
    id: 'neon_slap_bracelet',
    name: 'Neon Slap Bracelet',
    category: 'equipment',
    description:
      'A razor-thin strip of spring steel wrapped in Jazz-Cup teal fabric. Banned by two middle schools and one mall manager.',
    buyPrice: 18,
    sellPrice: 7,
    equipment: {
      slot: 'accessory',
      modifiers: {
        guts: 1,
        armor: 1,
        critChance: 5,
      },
    },
  },
  puka_shell_necklace: {
    id: 'puka_shell_necklace',
    name: 'Puka Shell Necklace',
    category: 'equipment',
    description:
      'Strung from genuine faux-Pacific shells bought next to the Sunglass Hut. Rumor says whoever made the wish wears three of these at once.',
    sellPrice: 12,
    equipment: {
      slot: 'accessory',
      modifiers: {
        hustle: 1,
        edge: 1,
        quartersPct: 10,
      },
    },
  },
  anti_skip_walkman: {
    id: 'anti_skip_walkman',
    name: 'Anti-Skip Walkman',
    category: 'equipment',
    description:
      'Boasts 10 full seconds of Electronic Shock Protection. Drowns out the cursed smooth-jazz PA loop.',
    sellPrice: 14,
    equipment: {
      slot: 'accessory',
      modifiers: {
        edge: 2,
        maxMp: 5,
        resistances: { perfume: 2 },
      },
    },
  },
  mall_keyring: {
    id: 'mall_keyring',
    name: 'Jangling Mall Keyring',
    category: 'equipment',
    description:
      'Forty-seven brass keys, none of which open the Escalator Tower, but all of which make you sound deeply authoritative.',
    sellPrice: 12,
    equipment: {
      slot: 'accessory',
      modifiers: {
        guts: 1,
        itemDropPct: 10,
        resistances: { grease: 1 },
      },
    },
  },

  // =========================================================================
  // CONSUMABLES — FOOD (STOMACH)
  // =========================================================================
  lukewarm_nugget_cup: {
    id: 'lukewarm_nugget_cup',
    name: 'Lukewarm Nugget Cup',
    category: 'food',
    description:
      'Four ambiguously shaped poultry polygons wedged into a paper Dixie cup. Tastes like Friday night.',
    buyPrice: 6,
    sellPrice: 2,
    consumable: {
      track: 'stomach',
      size: 1,
      minutesMin: 1,
      minutesMax: 1,
      healHp: 8,
    },
  },
  cold_soft_pretzel: {
    id: 'cold_soft_pretzel',
    name: 'Cold Soft Pretzel',
    category: 'food',
    description:
      'A dense knot of mall-kiosk dough dusted in industrial-grade salt crystals. Chewable with determination.',
    buyPrice: 10,
    sellPrice: 4,
    consumable: {
      track: 'stomach',
      size: 2,
      minutesMin: 3,
      minutesMax: 4,
      healHp: 6,
    },
  },
  food_court_combo: {
    id: 'food_court_combo',
    name: 'Food Court Combo #4',
    category: 'food',
    description:
      'A Cold Soft Pretzel jammed straight into stolen bourbon-chicken skewers. Scientifically questionable, calorically heroic.',
    sellPrice: 8,
    consumable: {
      track: 'stomach',
      size: 2,
      minutesMin: 3,
      minutesMax: 4,
      healHp: 14,
      buff: {
        id: 'combo_satisfied',
        name: 'Combo Satisfied',
        description: '+1 Guts, +1 Edge, +1 Hustle',
        durationMinutes: 6,
        modifiers: { guts: 1, edge: 1, hustle: 1 },
      },
    },
  },
  double_buttered_pretzel: {
    id: 'double_buttered_pretzel',
    name: 'Double-Buttered Auntie-Matter Pretzel',
    category: 'food',
    description:
      'Basted twice in translucent yellow butter-flavored oil until it achieves mild luminescence. Security guards swear by it.',
    sellPrice: 14,
    consumable: {
      track: 'stomach',
      size: 3,
      minutesMin: 7,
      minutesMax: 9,
      healHp: 18,
      buff: {
        id: 'auntie_matter_coat',
        name: 'Auntie-Matter Glaze',
        description: '+3 Guts, +1 Grease Resistance',
        durationMinutes: 10,
        modifiers: {
          guts: 3,
          resistances: { grease: 1 },
        },
      },
    },
  },

  // =========================================================================
  // CONSUMABLES — BOOZE (LIVER)
  // =========================================================================
  parking_lot_cooler: {
    id: 'parking_lot_cooler',
    name: 'Clear Malt Cooler',
    category: 'booze',
    description:
      'A suspiciously clear 1997 citrus beverage smuggled past the Sears entrance in a windbreaker pocket.',
    buyPrice: 7,
    sellPrice: 3,
    consumable: {
      track: 'liver',
      size: 1,
      minutesMin: 1,
      minutesMax: 2,
    },
  },
  warm_dumpster_malt: {
    id: 'warm_dumpster_malt',
    name: 'Warm Dumpster Malt',
    category: 'booze',
    description:
      'Sun-baked behind the loading dock in a crinkled brown paper sleeve. High yield, zero dignity.',
    buyPrice: 11,
    sellPrice: 4,
    consumable: {
      track: 'liver',
      size: 2,
      minutesMin: 4,
      minutesMax: 5,
    },
  },
  fountain_punch: {
    id: 'fountain_punch',
    name: 'Back-Room Fountain Punch',
    category: 'booze',
    description:
      'Warm Dumpster Malt cut with confiscated lime syrup and served in a souvenir arcade cup.',
    sellPrice: 9,
    consumable: {
      track: 'liver',
      size: 2,
      minutesMin: 3,
      minutesMax: 4,
      buff: {
        id: 'punch_swagger',
        name: 'Liquid Swagger',
        description: '+10% Dodge, +1 Hustle',
        durationMinutes: 6,
        modifiers: { dodgeChance: 10, hustle: 1 },
      },
    },
  },
  contraband_margarita: {
    id: 'contraband_margarita',
    name: 'Contraband Food-Court Margarita',
    category: 'booze',
    description:
      'Blended in a stolen Orange Julius pitcher with neon-green lime syrup and pretzel salt on the rim. The ultimate nightcap.',
    sellPrice: 15,
    consumable: {
      track: 'liver',
      size: 3,
      minutesMin: 8,
      minutesMax: 10,
      buff: {
        id: 'margarita_hustle',
        name: 'Lime-Salted Hustle',
        description: '+15% Quarters',
        durationMinutes: 10,
        modifiers: { quartersPct: 15 },
      },
    },
  },

  // =========================================================================
  // CONSUMABLES — BUZZ (JITTERS)
  // =========================================================================
  kiosk_espresso_shot: {
    id: 'kiosk_espresso_shot',
    name: 'Burnt Kiosk Espresso',
    category: 'buzz',
    description:
      'Pulled from a machine that has not been descaled since Clinton’s first term. Instant heart palpitations and crisp focus.',
    buyPrice: 7,
    sellPrice: 3,
    consumable: {
      track: 'jitters',
      size: 1,
      minutesMin: 1,
      minutesMax: 1,
      healMp: 8,
      buff: {
        id: 'espresso_twitch',
        name: 'Espresso Twitch',
        description: '+10 Initiative',
        durationMinutes: 5,
        modifiers: { initiative: 10 },
      },
    },
  },
  flat_can_of_surge: {
    id: 'flat_can_of_surge',
    name: 'Flat Can of Surge',
    category: 'buzz',
    description:
      'Radioactive-green citrus soda from a flickering vending machine. Still has enough carbos to jump-start a Dodge Neon.',
    buyPrice: 10,
    sellPrice: 4,
    consumable: {
      track: 'jitters',
      size: 2,
      minutesMin: 3,
      minutesMax: 4,
      healMp: 10,
    },
  },
  hyper_slush_mix: {
    id: 'hyper_slush_mix',
    name: 'Blue-Raspberry Static Slush',
    category: 'buzz',
    description:
      'Flat Surge whisked with lime syrup until it stains your tongue permanently cobalt. Sharpens occult sarcasm.',
    sellPrice: 9,
    consumable: {
      track: 'jitters',
      size: 2,
      minutesMin: 3,
      minutesMax: 4,
      healMp: 14,
      buff: {
        id: 'brain_freeze_focus',
        name: 'Brain-Freeze Focus',
        description: '+2 Edge, +10% Spell Damage',
        durationMinutes: 6,
        modifiers: { edge: 2, spellDamagePct: 10 },
      },
    },
  },
  pixy_surge_reduction: {
    id: 'pixy_surge_reduction',
    name: 'Pixy-Infused Surge Reduction',
    category: 'buzz',
    description:
      'Simmered over a novelty lava lamp until syrupy, then cut with crushed neon sugar dust. Your eyelids stop closing entirely.',
    sellPrice: 15,
    consumable: {
      track: 'jitters',
      size: 3,
      minutesMin: 7,
      minutesMax: 8,
      healMp: 20,
      buff: {
        id: 'surge_buzz',
        name: 'Surge Buzz',
        description: '+25% Spell Damage',
        durationMinutes: 10,
        modifiers: { spellDamagePct: 25 },
      },
    },
  },

  // =========================================================================
  // COMBAT ITEMS
  // =========================================================================
  mall_nurse_bandage: {
    id: 'mall_nurse_bandage',
    name: 'Mall Nurse Band-Aid',
    category: 'combat',
    description:
      'A slightly yellowed plastic strip from the First Aid drawer behind the Info Desk. Fixes anything short of an escalator jam.',
    buyPrice: 8,
    sellPrice: 3,
    combatEffect: {
      healHp: 18,
      flavorUse: 'You slap a Mall Nurse Band-Aid straight over your dignity.',
    },
  },
  cologne_bomb: {
    id: 'cologne_bomb',
    name: 'Cologne Bomb',
    category: 'combat',
    description:
      'A jury-rigged pressurized spritzer filled with 100% pure Drakkar Noir fog. Absolutely melts Grease-element foes.',
    buyPrice: 14,
    sellPrice: 5,
    combatEffect: {
      damage: 18,
      damageElement: 'perfume',
      flavorUse: 'You yank the atomizer pin and hurl the Cologne Bomb!',
    },
  },
  icee_slush_bomb: {
    id: 'icee_slush_bomb',
    name: 'Weaponized ICEE Cup',
    category: 'combat',
    description:
      'Sub-zero cherry-blue sludge in a dome-lid cup. Deals brutal A/C damage—2x effective against both Grease and Perfume.',
    buyPrice: 16,
    sellPrice: 6,
    combatEffect: {
      damage: 16,
      damageElement: 'ac',
      flavorUse: 'You hurl a Weaponized ICEE Cup straight at center mass!',
    },
  },

  // =========================================================================
  // CRAFTING INGREDIENTS
  // =========================================================================
  grease_packet: {
    id: 'grease_packet',
    name: 'Grease Packet',
    category: 'ingredient',
    description:
      'Unlabeled foil pouch of shimmering orange-gold fryer runoff. Essential for Tier 2 Food Court gastronomy.',
    sellPrice: 3,
  },
  lime_syrup: {
    id: 'lime_syrup',
    name: 'Lime Syrup',
    category: 'ingredient',
    description:
      'Thick emerald soda-fountain concentrate liberated from beneath a sticky dispenser nozzle.',
    sellPrice: 3,
  },
  crushed_pixy_dust: {
    id: 'crushed_pixy_dust',
    name: 'Crushed Pixy Dust',
    category: 'ingredient',
    description:
      'Paper-straw sugar powder ground fine on a Hot Topic counter. Vibrates gently when exposed to bass lines.',
    sellPrice: 3,
  },
  mystery_meat_sample: {
    id: 'mystery_meat_sample',
    name: 'Mystery Meat Sample',
    category: 'ingredient',
    description:
      'Glazed, skewered, and aggressively lukewarm. The backbone of the Food Court shadow economy.',
    sellPrice: 3,
  },

  // =========================================================================
  // ZONES 4-6 EQUIPMENT (2+ NEW ITEMS PER VISIBLE SLOT + 4 ACCESSORIES)
  // =========================================================================
  // Hats (+2)
  radioshack_headset: {
    id: 'radioshack_headset',
    name: 'RadioShack Demo Headset',
    category: 'equipment',
    description:
      'Orange-foam headphones wired to an empty cassette deck. Grounds stray CRT discharges right through your sideburns.',
    buyPrice: 48,
    sellPrice: 20,
    equipment: {
      slot: 'hat',
      visualKey: 'demo_headset',
      modifiers: {
        edge: 3,
        armor: 2,
        resistances: { static: 3, cringe: 1 },
      },
    },
  },
  clearance_fleece_beanie: {
    id: 'clearance_fleece_beanie',
    name: 'Clearance Fleece Beanie',
    category: 'equipment',
    description:
      'Marked down from $14.99 to $2.47 in the basement bins. Keeps your skull frost-free under sub-zero HVAC vents.',
    buyPrice: 64,
    sellPrice: 26,
    equipment: {
      slot: 'hat',
      visualKey: 'fleece_beanie',
      modifiers: {
        guts: 2,
        hustle: 2,
        armor: 3,
        maxHp: 6,
        resistances: { ac: 4 },
      },
    },
  },

  // Weapons (+4)
  fryer_skimmer_mace: {
    id: 'fryer_skimmer_mace',
    name: 'Grease-Coated Fryer Skimmer',
    category: 'equipment',
    description:
      'Heavy steel food-court basket caked in thermal shortening. Sizzles straight through Static wraiths and Basement frost.',
    buyPrice: 54,
    sellPrice: 22,
    equipment: {
      slot: 'weapon',
      weaponKind: 'melee',
      weaponPower: 30,
      weaponElement: 'grease',
      visualKey: 'fryer_skimmer',
      modifiers: { guts: 3, flatDamage: 3 },
    },
  },
  crt_degaussing_wand: {
    id: 'crt_degaussing_wand',
    name: 'CRT Degaussing Wand',
    category: 'equipment',
    description:
      'A humming magnetic coil stolen from the Electronics repair bench. Supercharges Goth spells while delivering reliable non-elemental bashes.',
    buyPrice: 58,
    sellPrice: 24,
    equipment: {
      slot: 'weapon',
      weaponKind: 'occult',
      weaponPower: 30,
      weaponElement: 'neutral',
      visualKey: 'degaussing_wand',
      modifiers: { edge: 4, spellDamage: 5 },
    },
  },
  overclocked_laser_phaser: {
    id: 'overclocked_laser_phaser',
    name: 'Overclocked Laser-Tag Phaser',
    category: 'equipment',
    description:
      'Illegally rewired with a pressurized Drakkar Noir mist nozzle strapped under the barrel—2x Perfume damage against Cringe arcade tryhards.',
    buyPrice: 60,
    sellPrice: 24,
    equipment: {
      slot: 'weapon',
      weaponKind: 'ranged',
      weaponPower: 30,
      weaponElement: 'perfume',
      visualKey: 'laser_phaser',
      modifiers: { hustle: 4, critChance: 8 },
    },
  },
  space_heater_cannon: {
    id: 'space_heater_cannon',
    name: 'Basement Space-Heater Launcher',
    category: 'equipment',
    description:
      'A glowing orange coil heater bolted to a leaf blower. Fires concentrated blasts of Grease-warm exhaust across sub-zero aisles.',
    buyPrice: 82,
    sellPrice: 32,
    equipment: {
      slot: 'weapon',
      weaponKind: 'ranged',
      weaponPower: 34,
      weaponElement: 'grease',
      visualKey: 'space_heater',
      modifiers: { hustle: 4, guts: 2, critChance: 6, flatDamage: 3 },
    },
  },

  // Off-Hands (+2)
  crt_glass_buckler: {
    id: 'crt_glass_buckler',
    name: 'Shattered CRT Glass Buckler',
    category: 'equipment',
    description:
      'Two inches of leaded Trinitron curved glass strapped to your forearm. Stops static arcs and freezing drafts cold.',
    buyPrice: 52,
    sellPrice: 20,
    equipment: {
      slot: 'offhand',
      visualKey: 'crt_buckler',
      modifiers: {
        guts: 2,
        armor: 3,
        maxHp: 6,
        resistances: { static: 3, ac: 2 },
      },
    },
  },
  arcade_strategy_guide: {
    id: 'arcade_strategy_guide',
    name: 'Dog-Eared Strategy Guide',
    category: 'equipment',
    description:
      'Every Mortal Kombat II fatality underlined in neon highlighter. Grants uncanny arcade reflexes and occult Edge.',
    buyPrice: 56,
    sellPrice: 22,
    equipment: {
      slot: 'offhand',
      visualKey: 'strategy_guide',
      modifiers: {
        edge: 3,
        hustle: 2,
        spellDamage: 4,
        resistances: { static: 2, cringe: 2 },
      },
    },
  },

  // Shirts (+2)
  neon_arcade_windbreaker: {
    id: 'neon_arcade_windbreaker',
    name: '90s Neon Arcade Windbreaker',
    category: 'equipment',
    description:
      'Crinkles louder than a bag of SunChips with every step. Its Jazz-Cup zigzag pattern confuses both tryhards and CRT golems.',
    buyPrice: 60,
    sellPrice: 24,
    equipment: {
      slot: 'shirt',
      visualKey: 'arcade_windbreaker',
      modifiers: {
        hustle: 3,
        edge: 2,
        armor: 2,
        dodgeChance: 10,
        resistances: { static: 2, cringe: 2 },
      },
    },
  },
  clearance_down_parka: {
    id: 'clearance_down_parka',
    name: 'Clearance Rack Down Parka',
    category: 'equipment',
    description:
      'Puffy winter armor still sporting an anti-theft ink tag on the cuff. Laughs in the face of the Clearance Basement vents.',
    buyPrice: 72,
    sellPrice: 28,
    equipment: {
      slot: 'shirt',
      visualKey: 'down_parka',
      modifiers: {
        guts: 3,
        armor: 4,
        maxHp: 12,
        resistances: { ac: 4, grease: 1 },
      },
    },
  },

  // Pants (+2)
  ripstop_cargo_pants: {
    id: 'ripstop_cargo_pants',
    name: 'Oversized Ripstop Cargo Pants',
    category: 'equipment',
    description:
      'Fourteen velcro pockets stuffed with AA batteries, token receipts, and rubber static straps.',
    buyPrice: 54,
    sellPrice: 22,
    equipment: {
      slot: 'pants',
      visualKey: 'cargo_pants',
      modifiers: {
        guts: 2,
        hustle: 2,
        armor: 2,
        itemDropPct: 15,
        resistances: { static: 2, cringe: 1 },
      },
    },
  },
  basement_thermal_pants: {
    id: 'basement_thermal_pants',
    name: 'Basement Thermal Flannel Pants',
    category: 'equipment',
    description:
      'Double-lined plaid wool rescued from the frozen stockroom. Zero style points, maximum frostbite survival.',
    buyPrice: 66,
    sellPrice: 26,
    equipment: {
      slot: 'pants',
      visualKey: 'thermal_pants',
      modifiers: {
        guts: 2,
        edge: 2,
        armor: 3,
        maxHp: 8,
        resistances: { ac: 3, static: 1 },
      },
    },
  },

  // Accessories (+4 — Pager, Walkman, Puka Shells, Mall Keyring upgrades)
  gold_clip_pager: {
    id: 'gold_clip_pager',
    name: 'Executive Gold-Clip Pager',
    category: 'equipment',
    description:
      'Two-way alphanumeric pager reserved for regional mall managers. Vibrates three seconds before enemies even swing.',
    buyPrice: 46,
    sellPrice: 18,
    equipment: {
      slot: 'accessory',
      modifiers: {
        hustle: 2,
        initiative: 15,
        resistances: { static: 2 },
      },
    },
  },
  mega_bass_walkman: {
    id: 'mega_bass_walkman',
    name: 'Mega-Bass Sports Walkman',
    category: 'equipment',
    description:
      'Bright yellow waterproof cassette player rattling with bass boost cranked to 11. Insulates your brain from static and sub-zero muzak.',
    buyPrice: 50,
    sellPrice: 20,
    equipment: {
      slot: 'accessory',
      modifiers: {
        edge: 3,
        maxMp: 10,
        resistances: { static: 3, ac: 2 },
      },
    },
  },
  blacklight_puka_shells: {
    id: 'blacklight_puka_shells',
    name: 'Blacklight Puka Shells',
    category: 'equipment',
    description:
      'Fluorescent arcade-carpet shells that glow blinding magenta under UV tubes. Token Goblins immediately respect the drip.',
    sellPrice: 22,
    equipment: {
      slot: 'accessory',
      modifiers: {
        hustle: 2,
        edge: 2,
        quartersPct: 15,
        resistances: { cringe: 3 },
      },
    },
  },
  master_basement_keyring: {
    id: 'master_basement_keyring',
    name: 'Master Basement Keyring',
    category: 'equipment',
    description:
      'Sixty-two chilled brass maintenance keys clanking with cold authority. Opens stockroom lockboxes and shields against A/C drafts.',
    sellPrice: 24,
    equipment: {
      slot: 'accessory',
      modifiers: {
        guts: 2,
        armor: 2,
        itemDropPct: 15,
        resistances: { ac: 3 },
      },
    },
  },

  // =========================================================================
  // ZONES 4-6 CONSUMABLES (TIER 1/2 + TIER 3 CLASS RECIPES) & COMBAT ITEMS
  // =========================================================================
  microwave_burrito: {
    id: 'microwave_burrito',
    name: 'Breakroom Microwave Burrito',
    category: 'food',
    description:
      'Molten lava on both ends and solid permafrost in the center. Strangely grounding against Video Rental static.',
    buyPrice: 22,
    sellPrice: 6,
    consumable: {
      track: 'stomach',
      size: 2,
      minutesMin: 3,
      minutesMax: 4,
      healHp: 20,
      buff: {
        id: 'burrito_grounding',
        name: 'Thermal Grounding',
        description: '+2 Static Res, +2 Guts',
        durationMinutes: 8,
        modifiers: { guts: 2, resistances: { static: 2 } },
      },
    },
  },
  triple_decker_mall_melt: {
    id: 'triple_decker_mall_melt',
    name: 'Triple-Decker Clearance Melt',
    category: 'food',
    description:
      'Tier 3 Security feast: a Breakroom Burrito pressed inside a glazed pretzel and flash-chilled with basement frost. Unstoppable bulk.',
    sellPrice: 24,
    consumable: {
      track: 'stomach',
      size: 3,
      minutesMin: 8,
      minutesMax: 10,
      healHp: 35,
      buff: {
        id: 'triple_melt_fortress',
        name: 'Mall-Cop Fortress',
        description: '+5 Guts, +3 A/C Res, +3 Static Res',
        durationMinutes: 12,
        modifiers: {
          guts: 5,
          resistances: { ac: 3, static: 3 },
        },
      },
    },
  },
  arcade_slush_cooler: {
    id: 'arcade_slush_cooler',
    name: 'Neon Arcade Slush Cooler',
    category: 'booze',
    description:
      'Suspiciously bright magenta cocktail smuggled into the Skee-Ball lane in a souvenir cup. Numbs second-hand Cringe.',
    buyPrice: 24,
    sellPrice: 7,
    consumable: {
      track: 'liver',
      size: 2,
      minutesMin: 3,
      minutesMax: 4,
      buff: {
        id: 'neon_buzz_dodge',
        name: 'Neon Swagger',
        description: '+2 Hustle, +2 Cringe Res',
        durationMinutes: 8,
        modifiers: { hustle: 2, resistances: { cringe: 2 } },
      },
    },
  },
  backroom_neon_long_island: {
    id: 'backroom_neon_long_island',
    name: 'Backroom Neon Long Island',
    category: 'booze',
    description:
      'Tier 3 Hustler nightcap: five contraband syrups shaken over a superheated Arcade Token until it glows in the dark.',
    sellPrice: 26,
    consumable: {
      track: 'liver',
      size: 3,
      minutesMin: 9,
      minutesMax: 10,
      buff: {
        id: 'neon_high_roller',
        name: 'High-Score Hustler',
        description: '+5 Hustle, +15% Crit, +25% Quarters',
        durationMinutes: 12,
        modifiers: {
          hustle: 5,
          critChance: 15,
          quartersPct: 25,
        },
      },
    },
  },
  jolt_cola_tallboy: {
    id: 'jolt_cola_tallboy',
    name: 'Jolt Cola Tallboy',
    category: 'buzz',
    description:
      'All the sugar and twice the caffeine, warm from the back of the RadioShack mini-fridge. Restores serious MP.',
    buyPrice: 22,
    sellPrice: 6,
    consumable: {
      track: 'jitters',
      size: 2,
      minutesMin: 3,
      minutesMax: 4,
      healMp: 22,
      buff: {
        id: 'jolt_focus',
        name: 'Double-Caffeine Edge',
        description: '+2 Edge, +15% Spell Dmg',
        durationMinutes: 8,
        modifiers: { edge: 2, spellDamagePct: 15 },
      },
    },
  },
  overclocked_surge_elixir: {
    id: 'overclocked_surge_elixir',
    name: 'Overclocked 9-Volt Surge Elixir',
    category: 'buzz',
    description:
      'Tier 3 Goth concoction: Jolt Cola ionized with a 9-Volt Static Cell. Your hair floats three inches off your forehead.',
    sellPrice: 26,
    consumable: {
      track: 'jitters',
      size: 3,
      minutesMin: 8,
      minutesMax: 9,
      healMp: 35,
      buff: {
        id: 'overclocked_occult',
        name: 'Overclocked Occult',
        description: '+5 Edge, +40% Spell Dmg, +3 Static Res',
        durationMinutes: 12,
        modifiers: {
          edge: 5,
          spellDamagePct: 40,
          resistances: { static: 3 },
        },
      },
    },
  },

  // Zones 4-6 Combat Items
  grease_grenade: {
    id: 'grease_grenade',
    name: 'Thermos of Sbarro Grease',
    category: 'combat',
    description:
      'Pressurized stainless thermos brimming with molten pizza oil. Deals heavy Grease damage—2x effective against Static and A/C.',
    buyPrice: 22,
    sellPrice: 8,
    combatEffect: {
      damage: 28,
      damageElement: 'grease',
      flavorUse: 'You pop the thermos lid and splash blistering Sbarro Grease!',
    },
  },
  static_capacitor: {
    id: 'static_capacitor',
    name: 'Overcharged 9-Volt Capacitor',
    category: 'combat',
    description:
      'Salvaged from a buzzing CRT television. Unleashes a cracking Static arc—2x effective against Cringe and A/C.',
    buyPrice: 22,
    sellPrice: 8,
    combatEffect: {
      damage: 28,
      damageElement: 'static',
      flavorUse: 'You discharge an Overcharged 9-Volt Capacitor with a blinding blue snap!',
    },
  },
  security_trauma_kit: {
    id: 'security_trauma_kit',
    name: 'Security First-Aid Kit',
    category: 'combat',
    description:
      'Industrial-grade metal box stocked with extra-large bandages and smelling salts. Restores 36 HP and 14 MP in combat.',
    buyPrice: 20,
    sellPrice: 8,
    combatEffect: {
      healHp: 36,
      healMp: 14,
      flavorUse: 'You crack open the Security First-Aid Kit and patch yourself up mid-fight.',
    },
  },

  // Zones 4-6 Exclusive Crafting Ingredients
  magnetic_tape_spool: {
    id: 'magnetic_tape_spool',
    name: 'Degaussed Tape Spool',
    category: 'ingredient',
    description:
      'Tangled brown VHS ribbon salvaged from Video Rental. Hums softly with forgotten late-fee energy.',
    sellPrice: 5,
  },
  static_battery_cell: {
    id: 'static_battery_cell',
    name: '9-Volt Static Cell',
    category: 'ingredient',
    description:
      'An aggressively tingling RadioShack battery pack. Key catalyst for Tier 3 Buzz alchemy and static bombs.',
    sellPrice: 6,
  },
  neon_carpet_lint: {
    id: 'neon_carpet_lint',
    name: 'Glowing Neon Carpet Lint',
    category: 'ingredient',
    description:
      'A tuft of magenta-and-teal Arcade carpet fuzz that refuses to stop glowing even in pitch darkness.',
    sellPrice: 5,
  },
  melted_arcade_token: {
    id: 'melted_arcade_token',
    name: 'Superheated Arcade Token',
    category: 'ingredient',
    description:
      'Brass token fused warm by a 14-hour Mortal Kombat II win streak. Key catalyst for Tier 3 Booze mixology.',
    sellPrice: 6,
  },
  freon_frost_shard: {
    id: 'freon_frost_shard',
    name: 'Basement Freon Frost',
    category: 'ingredient',
    description:
      'Crystalline HVAC ice chipped straight off the Clearance Basement ductwork. Keeps Tier 3 feasts absurdly crisp.',
    sellPrice: 6,
  },
  clearance_tag_roll: {
    id: 'clearance_tag_roll',
    name: '90%-Off Clearance Ribbon',
    category: 'ingredient',
    description:
      'A blazing yellow spool of discount stickers rescued from the frozen Anchor Store stockroom.',
    sellPrice: 5,
  },

  // =========================================================================
  // QUEST BOSS-PREP KEY ITEMS (Zones 4-6 — Re-earnable via Zone Non-Combats)
  // =========================================================================
  rewind_override_key: {
    id: 'rewind_override_key',
    name: 'Rewind Override Tape',
    category: 'quest',
    description:
      'A translucent yellow manager-override VHS cassette stamped "NO LATE FEES". Unlocks The Late-Fee Lich’s drop-box vault in Video Rental.',
  },
  vip_arcade_token: {
    id: 'vip_arcade_token',
    name: 'Golden VIP Token',
    category: 'quest',
    description:
      'A heavy brass tournament token engraved "PLAYER 2 READY". Required to drop into A.S.S.’s high-score cabinet in The Arcade.',
  },
  thermostat_prybar: {
    id: 'thermostat_prybar',
    name: 'Heated Lockbox Key',
    category: 'quest',
    description:
      'A brass HVAC maintenance key wrapped in warm defroster wire. Cracks open The Lockbox Thermostat Warden’s chamber in the Clearance Basement.',
  },

  // =========================================================================
  // CASE FILE CLUE ITEMS (Zones 1-6 — Mystery of the Wisher)
  // =========================================================================
  clue_frosted_hair_gel: {
    id: 'clue_frosted_hair_gel',
    name: 'Clump of Frosted-Tip Hair Gel',
    category: 'quest',
    description:
      'Fished straight out of the Wishing Fountain drain: waterproof 1997 spike-styling putty with bleached hairs stuck in it. Whoever made the wish leaned right over the rim.',
  },
  clue_cracked_puka_shell: {
    id: 'clue_cracked_puka_shell',
    name: 'Cracked Puka Shell',
    category: 'quest',
    description:
      'A glossy white faux-Pacific shell snapped off a necklace near the Food Court seating ring minutes before the security shutters slammed down.',
  },
  clue_lost_jacket: {
    id: 'clue_lost_jacket',
    name: 'Lost-and-Found Jacket (Age: 22)',
    category: 'quest',
    description:
      'A neon-trimmed windbreaker abandoned at Department Store Customer Service. A smudged 1997 receipt in the pocket lists the owner’s age as 22, with the name dissolved by cologne.',
  },
  clue_security_monitor_still: {
    id: 'clue_security_monitor_still',
    name: 'Security Monitor Polaroid',
    category: 'quest',
    description:
      'A blurry snapshot of an upstairs closed-circuit screen: rows of glowing monitors inside the Locked Management Office, watching every concourse below.',
  },
  clue_scratched_mk2_rubbing: {
    id: 'clue_scratched_mk2_rubbing',
    name: 'Scratched MK II Score Rubbing',
    category: 'quest',
    description:
      'Pencil rubbing from the Mortal Kombat II cabinet: 9,999,999 points—and three angry key-gouges where the Wisher scratched out their own initials.',
  },
  clue_frosty_surge_can: {
    id: 'clue_frosty_surge_can',
    name: 'Frost-Rimmed Surge Can',
    category: 'quest',
    description:
      'An empty neon-green Surge can left balanced atop the basement thermostat lockbox. Still chilled from fresh handprints—someone upstairs is still making a wish.',
  },

  // =========================================================================
  // ZONES 7-8 EQUIPMENT (11 Visible Slot Upgrades + 2 Accessories)
  // =========================================================================
  blacklight_beanie: {
    id: 'blacklight_beanie',
    name: 'Blacklight Velvet Beret',
    category: 'equipment',
    description:
      'Crushed purple velvet stitched with glow-in-the-dark alien heads. Deflects secondhand embarrassment like a leaded halo.',
    buyPrice: 82,
    sellPrice: 30,
    equipment: {
      slot: 'hat',
      visualKey: 'blacklight_beret',
      modifiers: {
        edge: 4,
        armor: 3,
        maxHp: 14,
        maxMp: 8,
        resistances: { cringe: 3, perfume: 2 },
      },
    },
  },
  loading_dock_hardhat: {
    id: 'loading_dock_hardhat',
    name: 'Dented Freight Hardhat',
    category: 'equipment',
    description:
      'OSHA-yellow plastic helmet covered in peeling union stickers and deep forklift scratches. Shrugs off fryer oil and pallets alike.',
    buyPrice: 92,
    sellPrice: 34,
    equipment: {
      slot: 'hat',
      visualKey: 'dock_hardhat',
      modifiers: {
        guts: 4,
        armor: 5,
        maxHp: 10,
        resistances: { grease: 3, perfume: 2 },
      },
    },
  },
  lava_lamp_flail: {
    id: 'lava_lamp_flail',
    name: 'Molten Lava-Lamp Flail',
    category: 'equipment',
    description:
      'A glowing magenta wax-cylinder lamp swung by its frayed 1997 power cord. Heavy, blistering glass-and-brass impact with hypnotic momentum.',
    buyPrice: 96,
    sellPrice: 36,
    equipment: {
      slot: 'weapon',
      weaponKind: 'melee',
      weaponPower: 38,
      weaponElement: 'neutral',
      visualKey: 'lava_flail',
      modifiers: {
        guts: 5,
        flatDamage: 5,
        resistances: { cringe: 1 },
      },
    },
  },
  incense_censer_chain: {
    id: 'incense_censer_chain',
    name: 'Blacklight Incense Censer',
    category: 'equipment',
    description:
      'A heavy brass novelty skull burner wired to a UV ballast. Supercharges Goth spells while delivering solid non-elemental swings against Static-immune foes.',
    buyPrice: 98,
    sellPrice: 36,
    equipment: {
      slot: 'weapon',
      weaponKind: 'occult',
      weaponPower: 38,
      weaponElement: 'neutral',
      visualKey: 'incense_censer',
      modifiers: {
        edge: 5,
        spellDamage: 7,
        resistances: { cringe: 2 },
      },
    },
  },
  barcode_scanner_blaster: {
    id: 'barcode_scanner_blaster',
    name: 'Industrial Barcode Blaster',
    category: 'equipment',
    description:
      'Heavy-duty loading-dock laser pistol overclocked at Bay 3. Delivers reliable non-elemental ranged bursts with razor-sharp crit optics.',
    buyPrice: 104,
    sellPrice: 40,
    equipment: {
      slot: 'weapon',
      weaponKind: 'ranged',
      weaponPower: 36,
      weaponElement: 'neutral',
      visualKey: 'barcode_blaster',
      modifiers: {
        hustle: 5,
        critChance: 8,
        flatDamage: 2,
      },
    },
  },
  beaded_curtain_shawl: {
    id: 'beaded_curtain_shawl',
    name: 'Beaded Doorway Curtain',
    category: 'equipment',
    description:
      'Three hundred clacking plastic bamboo beads draped over one arm like an occult buckler. Breaks line of sight on awkward eye contact.',
    buyPrice: 84,
    sellPrice: 30,
    equipment: {
      slot: 'offhand',
      visualKey: 'beaded_curtain',
      modifiers: {
        edge: 3,
        hustle: 2,
        armor: 3,
        dodgeChance: 8,
        resistances: { cringe: 3 },
      },
    },
  },
  pallet_jack_shield: {
    id: 'pallet_jack_shield',
    name: 'Steel Pallet-Jack Buckler',
    category: 'equipment',
    description:
      'A riveted orange steel fork plate unbolted from a retired loading-dock jack. Weighs a ton; blocks almost everything.',
    buyPrice: 94,
    sellPrice: 35,
    equipment: {
      slot: 'offhand',
      visualKey: 'pallet_buckler',
      modifiers: {
        guts: 4,
        armor: 5,
        maxHp: 8,
        resistances: { grease: 3, perfume: 2 },
      },
    },
  },
  velvet_wizard_hoodie: {
    id: 'velvet_wizard_hoodie',
    name: 'Blacklight Wizard Hoodie',
    category: 'equipment',
    description:
      'Airbrushed neon dragon clutching a glowing eight-ball on heavyweight fleece. Radiates ironic authority under ultraviolet tubes.',
    buyPrice: 92,
    sellPrice: 34,
    equipment: {
      slot: 'shirt',
      visualKey: 'wizard_hoodie',
      modifiers: {
        edge: 4,
        hustle: 2,
        armor: 4,
        maxHp: 12,
        maxMp: 10,
        spellDamage: 4,
        resistances: { cringe: 3, static: 2, grease: 2 },
      },
    },
  },
  hi_vis_dock_jacket: {
    id: 'hi_vis_dock_jacket',
    name: 'Hi-Vis Freight Handler Jacket',
    category: 'equipment',
    description:
      'Reflective lime-and-charcoal dock parka slick with silicone spray. Fryer grease and bootleg cologne slide straight off the sleeves.',
    buyPrice: 102,
    sellPrice: 38,
    equipment: {
      slot: 'shirt',
      visualKey: 'dock_jacket',
      modifiers: {
        guts: 4,
        hustle: 3,
        armor: 5,
        maxHp: 12,
        resistances: { grease: 3, perfume: 3 },
      },
    },
  },
  ultra_wide_jnco_fortress: {
    id: 'ultra_wide_jnco_fortress',
    name: '60-Inch Cult-Grade JNCOs',
    category: 'equipment',
    description:
      'Denim legs wide enough to conceal an entire boombox and two spare lava lamps. Heavy weave shrugs off blacklight cringe.',
    buyPrice: 88,
    sellPrice: 32,
    equipment: {
      slot: 'pants',
      visualKey: 'cult_jncos',
      modifiers: {
        edge: 3,
        guts: 3,
        armor: 4,
        itemDropPct: 12,
        resistances: { cringe: 3 },
      },
    },
  },
  steel_toe_work_slacks: {
    id: 'steel_toe_work_slacks',
    name: 'Grease-Proof Dock Dungarees',
    category: 'equipment',
    description:
      'Double-kneed canvas freight trousers waxed against hydraulic spills and stray cologne barrels. Built for midnight dock shifts.',
    buyPrice: 98,
    sellPrice: 36,
    equipment: {
      slot: 'pants',
      visualKey: 'dock_dungarees',
      modifiers: {
        guts: 4,
        hustle: 3,
        armor: 5,
        maxHp: 8,
        resistances: { grease: 3, perfume: 2 },
      },
    },
  },
  mood_ring_signet: {
    id: 'mood_ring_signet',
    name: 'Overheated Mood Ring',
    category: 'equipment',
    description:
      'Permanently stuck on ominous teal-magenta. Buzzes whenever someone tries to explain their band’s influences.',
    buyPrice: 74,
    sellPrice: 28,
    equipment: {
      slot: 'accessory',
      modifiers: {
        edge: 3,
        hustle: 3,
        critChance: 6,
        resistances: { cringe: 2, perfume: 2 },
      },
    },
  },
  freight_dock_lanyard: {
    id: 'freight_dock_lanyard',
    name: 'Freight Dock Master Lanyard',
    category: 'equipment',
    description:
      'Laminated receiving pass on a grease-stained nylon cord. Lets you skim loose change off every incoming Surge pallet.',
    buyPrice: 80,
    sellPrice: 30,
    equipment: {
      slot: 'accessory',
      modifiers: {
        guts: 3,
        hustle: 3,
        quartersPct: 15,
        resistances: { grease: 2, perfume: 2 },
      },
    },
  },

  // =========================================================================
  // ZONES 7-8 CONSUMABLES & COMBAT ITEMS
  // =========================================================================
  loading_dock_calzone: {
    id: 'loading_dock_calzone',
    name: 'Forklift-Warmed Sbarro Calzone',
    category: 'food',
    description:
      'Two pounds of mozzarella and pepperoni kept piping hot on a forklift engine block. Dense enough to anchor a shipping pallet.',
    buyPrice: 36,
    sellPrice: 12,
    consumable: {
      track: 'stomach',
      size: 3,
      minutesMin: 9,
      minutesMax: 11,
      healHp: 45,
      buff: {
        id: 'dock_calzone_belly',
        name: 'Calzone Ballast',
        description: '+4 Guts, +3 Grease Res, +2 Cringe Res',
        durationMinutes: 12,
        modifiers: {
          guts: 4,
          resistances: { grease: 3, cringe: 2 },
        },
      },
    },
  },
  contraband_zima_pitcher: {
    id: 'contraband_zima_pitcher',
    name: 'Back-Alley Citrus Malt Pitcher',
    category: 'booze',
    description:
      'Crystal-clear 1997 contraband poured over Jolly Ranchers behind Bay 3. Smooth, suspiciously potent, and smells like a bowling alley.',
    buyPrice: 38,
    sellPrice: 13,
    consumable: {
      track: 'liver',
      size: 3,
      minutesMin: 10,
      minutesMax: 12,
      buff: {
        id: 'dock_smuggler_swagger',
        name: 'Loading-Dock Swagger',
        description: '+4 Hustle, +12% Dodge, +3 Perfume Res',
        durationMinutes: 12,
        modifiers: {
          hustle: 4,
          dodgeChance: 12,
          resistances: { perfume: 3 },
        },
      },
    },
  },
  blacklight_jolt_concentrate: {
    id: 'blacklight_jolt_concentrate',
    name: 'Blacklight Jolt Concentrate',
    category: 'buzz',
    description:
      'Uncut Jolt syrup left glowing under a Spencer’s UV lamp for six hours. Your pupils dilate into perfect square pixels.',
    buyPrice: 36,
    sellPrice: 12,
    consumable: {
      track: 'jitters',
      size: 3,
      minutesMin: 9,
      minutesMax: 11,
      healMp: 45,
      buff: {
        id: 'blacklight_overcharge',
        name: 'Blacklight Overcharge',
        description: '+4 Edge, +30% Spell Dmg, +3 Cringe Res',
        durationMinutes: 12,
        modifiers: {
          edge: 4,
          spellDamagePct: 30,
          resistances: { cringe: 3 },
        },
      },
    },
  },
  industrial_degreaser_can: {
    id: 'industrial_degreaser_can',
    name: 'Industrial Cryo-Degreaser',
    category: 'combat',
    description:
      'Pressurized loading-dock solvent chilled to freezing. Blasts heavy A/C damage—2x effective against Grease and Perfume foes.',
    buyPrice: 28,
    sellPrice: 10,
    combatEffect: {
      damage: 42,
      damageElement: 'ac',
      flavorUse: 'You depress the brass nozzle and hose the aisle with sub-zero degreaser foam!',
    },
  },
  fluorescent_static_tube: {
    id: 'fluorescent_static_tube',
    name: 'Shattered Blacklight Tube',
    category: 'combat',
    description:
      'A crackling 4-foot UV ballast tube primed to pop. Deals heavy Static damage (2x vs Cringe and A/C) and Stuns the target for 1 round—ideal for interrupting telegraphed boss combos.',
    buyPrice: 28,
    sellPrice: 10,
    combatEffect: {
      damage: 42,
      damageElement: 'static',
      stunTurns: 1,
      flavorUse: 'You hurl the buzzing UV tube—it bursts in a blinding violet arc of Static!',
    },
  },

  // =========================================================================
  // ZONES 7-8 BOSS-PREP KEY ITEMS & CASE FILE CLUES (#7 & #8)
  // =========================================================================
  lava_lamp_fuse: {
    id: 'lava_lamp_fuse',
    name: 'Cult Lava-Lamp Fuse',
    category: 'quest',
    description:
      'A warm glass cartridge pulled from a glowing blacklight altar. Three of them break the ritual circle sealing the Lava-Lamp Hierophant.',
  },
  freight_bill_lading: {
    id: 'freight_bill_lading',
    name: 'Stamped Bill of Lading',
    category: 'quest',
    description:
      'Pink carbon-copy shipping slip stamped "TOP FLOOR — PRIORITY". Three slips expose The Loading-Dock Pallet King in Bay 3.',
  },
  clue_blacklight_receipt: {
    id: 'clue_blacklight_receipt',
    name: 'UV-Stamped Novelty Receipt',
    category: 'quest',
    description:
      'A glowing receipt for twelve purple lava lamps and a velvet swivel chair pad, paid with an embossed silver-dollar stamp reading "HOLD FOR UPPER MANAGEMENT — OCT 17, 1997".',
  },
  clue_freight_manifest: {
    id: 'clue_freight_manifest',
    name: 'Midnight Surge Freight Manifest',
    category: 'quest',
    description:
      'Receiving ledger signed at 11:58 PM on Oct 17, 1997: 48 cases of Surge, 3 Trinitron security monitors, and a lockbox override hauled straight to the Locked Management Office.',
  },
  clue_engraved_coin_case: {
    id: 'clue_engraved_coin_case',
    name: 'Engraved Velvet Silver-Dollar Case',
    category: 'quest',
    description:
      'Found wedged inside the fifth Escalator Tower shutter box: an empty navy-velvet coin case embossed "TO B.S. — OCT 17, 1997 — UNDEFEATED MK II CHAMP." Whoever is upstairs is waiting right behind the office door.',
  },

  // =========================================================================
  // ZONE 9: ESCALATOR TOWER ACCESSORIES
  // =========================================================================
  tower_master_keycard: {
    id: 'tower_master_keycard',
    name: 'Escalator Maintenance Keycard',
    category: 'equipment',
    description:
      'Heavy-duty magnetized PVC pass swiped from the mezzanine control box. Grants balanced elemental insulation against all five mall hazards.',
    buyPrice: 120,
    sellPrice: 44,
    equipment: {
      slot: 'accessory',
      modifiers: {
        guts: 3,
        edge: 3,
        hustle: 3,
        armor: 3,
        resistances: { grease: 2, ac: 2, static: 2, perfume: 2, cringe: 2 },
      },
    },
  },
  escalator_rubber_cuff: {
    id: 'escalator_rubber_cuff',
    name: 'Grounded Handrail Wristband',
    category: 'equipment',
    description:
      'A slice of black vulcanized escalator handrail stitched into an anti-static cuff. Keeps your footing steady on motionless metal steps.',
    buyPrice: 110,
    sellPrice: 40,
    equipment: {
      slot: 'accessory',
      modifiers: {
        guts: 2,
        edge: 4,
        hustle: 4,
        maxHp: 12,
        maxMp: 12,
        initiative: 15,
        resistances: { static: 3, ac: 2, cringe: 2 },
      },
    },
  },
};
