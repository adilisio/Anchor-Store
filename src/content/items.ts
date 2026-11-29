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
      weaponKind: 'melee',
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
      weaponKind: 'melee',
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
      'Strung from genuine faux-Pacific shells bought next to the Sunglass Hut. Brad Sterling wears three of these.',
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
      minutesMin: 2,
      minutesMax: 3,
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
      minutesMin: 5,
      minutesMax: 6,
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
      minutesMin: 2,
      minutesMax: 3,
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
      minutesMin: 5,
      minutesMax: 7,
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
      minutesMin: 2,
      minutesMax: 3,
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
      minutesMin: 5,
      minutesMax: 6,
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
};
