import type { MallPerkDef, SkillDef } from './types';

/**
 * The 9 active Vertical Slice skills (Levels 1, 2, and 4 for Security, Goth, Hustler).
 * Matches GDD Section 4 ("The 18-Skill Matrix") exactly.
 */
export const SKILLS: Record<string, SkillDef> = {
  // =========================================================================
  // SECURITY (Guts / Food)
  // =========================================================================
  maglite_bonk: {
    id: 'maglite_bonk',
    name: 'Maglite Bonk',
    playerClass: 'security',
    unlockLevel: 1,
    type: 'combat',
    mpCost: 4,
    description:
      'Heavy Guts melee strike with a 35% chance to Stun the enemy for 1 round.',
    combat: {
      attackKind: 'melee',
      stat: 'guts',
      element: 'neutral',
      damageMultiplier: 1.25,
      flatDamage: 3,
      stunChance: 35,
      stunTurns: 1,
      flavorHit: 'You swing your Maglite in an authoritative arc',
      flavorMiss: 'Your Maglite arcs through fluorescent air and whiffs!',
    },
  },
  food_court_clearance: {
    id: 'food_court_clearance',
    name: 'Food Court Clearance',
    playerClass: 'security',
    unlockLevel: 2,
    type: 'passive',
    mpCost: 0,
    description:
      'Unlocks Tier 2 and Tier 3 Food crafting recipes using confiscated breakroom supplies.',
    unlocksCraftTrack: 'stomach',
    unlocksCraftMaxTier: 3,
  },
  write_a_citation: {
    id: 'write_a_citation',
    name: 'Write a Citation',
    playerClass: 'security',
    unlockLevel: 4,
    type: 'combat',
    mpCost: 5,
    description:
      'Inflicts Cited, reducing enemy Attack and Defense by 25% for the rest of combat.',
    combat: {
      attackKind: 'debuff',
      stat: 'guts',
      element: 'neutral',
      guaranteedHit: true,
      inflictsCited: true,
      flavorHit:
        'You click your ballpoint pen with devastating bureaucracy and hand over a pink carbon-copy citation.',
    },
  },
  polyester_uniform: {
    id: 'polyester_uniform',
    name: 'Polyester Uniform',
    playerClass: 'security',
    unlockLevel: 6,
    type: 'passive',
    mpCost: 0,
    description:
      'Flame-retardant 1997 mall-cop armor: +25% Max HP and +2 Resistance to Grease and A/C.',
    passiveModifiers: {
      maxHpPct: 25,
      resistances: { grease: 2, ac: 2 },
    },
  },
  mall_walker_pace: {
    id: 'mall_walker_pace',
    name: 'Mall Walker Pace',
    playerClass: 'security',
    unlockLevel: 8,
    type: 'buff',
    mpCost: 10,
    description:
      'Power-walk in squeaky white New Balance sneakers: +5% Non-Combat frequency and +25 Combat Initiative for 10 Minutes.',
    buff: {
      id: 'mall_walker_pace_buff',
      name: 'Mall Walker Pace',
      description:
        'A brisk orthopedic-sneaker stride that slips past loiterers and gets the drop on retail hazards.',
      durationMinutes: 10,
      modifiers: {
        nonCombatPct: 5,
        initiative: 25,
      },
    },
  },
  citizens_arrest: {
    id: 'citizens_arrest',
    name: "Citizen's Arrest",
    playerClass: 'security',
    unlockLevel: 10,
    type: 'combat',
    mpCost: 12,
    mpCostPctMaxMp: 20,
    description:
      'Heavy Guts melee finisher (scales MP cost with Max MP); deals 2x damage against Stunned or Cited enemies.',
    combat: {
      attackKind: 'melee',
      stat: 'guts',
      element: 'neutral',
      damageMultiplier: 1.05,
      flatDamage: 6,
      guaranteedHit: true,
      bonusMultiplierIfStunnedOrCited: 2,
      flavorHit:
        'You snap heavy zip-tie cuffs and execute a textbook mall-security takedown',
    },
  },

  // =========================================================================
  // GOTH (Edge / Buzz)
  // =========================================================================
  sarcastic_sigh: {
    id: 'sarcastic_sigh',
    name: 'Sarcastic Sigh',
    playerClass: 'goth',
    unlockLevel: 1,
    type: 'combat',
    mpCost: 3,
    description:
      'Low-cost Edge spell dealing guaranteed Static damage fueled by existential disdain.',
    combat: {
      attackKind: 'spell',
      stat: 'edge',
      element: 'static',
      statScaling: 1.2,
      flatDamage: 3,
      guaranteedHit: true,
      flavorHit: 'You exhale a withering, CRT-charged sigh',
    },
  },
  caffeinated_alchemy: {
    id: 'caffeinated_alchemy',
    name: 'Caffeinated Alchemy',
    playerClass: 'goth',
    unlockLevel: 2,
    type: 'passive',
    mpCost: 0,
    description:
      'Unlocks Tier 2 and Tier 3 Buzz (Jitters) crafting recipes brewed over lava lamps.',
    unlocksCraftTrack: 'jitters',
    unlocksCraftMaxTier: 3,
  },
  wallet_chain_lash: {
    id: 'wallet_chain_lash',
    name: 'Wallet Chain Lash',
    playerClass: 'goth',
    unlockLevel: 4,
    type: 'combat',
    mpCost: 6,
    description:
      'Scaling Edge attack dealing Cringe damage and applying a 3-round Bleed DoT.',
    combat: {
      attackKind: 'spell',
      stat: 'edge',
      element: 'cringe',
      statScaling: 1.3,
      flatDamage: 4,
      guaranteedHit: true,
      bleed: {
        turns: 3,
        baseDamage: 2,
        edgeScaling: 0.4,
      },
      flavorHit: 'You whip three feet of chrome wallet chain in a painfully dramatic flourish',
    },
  },
  dead_inside: {
    id: 'dead_inside',
    name: 'Dead Inside',
    playerClass: 'goth',
    unlockLevel: 6,
    type: 'passive',
    mpCost: 0,
    description:
      'Weaponized emotional detachment: +25% Max MP and +2 Resistance to Static and Cringe.',
    passiveModifiers: {
      maxMpPct: 25,
      resistances: { static: 2, cringe: 2 },
    },
  },
  blast_bad_muzak: {
    id: 'blast_bad_muzak',
    name: 'Blast Bad Muzak',
    playerClass: 'goth',
    unlockLevel: 8,
    type: 'buff',
    mpCost: 10,
    description:
      'Crank pan-flute soft-rock covers over the concourse speakers: +5% Combat frequency and +20% Spell Damage for 10 Minutes.',
    buff: {
      id: 'blast_bad_muzak_buff',
      name: 'Bad Muzak Aura',
      description:
        'Aggressive smooth-jazz reverb lures monsters into the aisle and amplifies every occult sigh.',
      durationMinutes: 10,
      modifiers: {
        combatPct: 5,
        spellDamagePct: 20,
      },
    },
  },
  backroom_void: {
    id: 'backroom_void',
    name: 'Backroom Void',
    playerClass: 'goth',
    unlockLevel: 10,
    type: 'combat',
    mpCost: 18,
    mpCostPctMaxMp: 26,
    description:
      'High-cost Static + Perfume elemental nuke (scales MP cost with Max MP); refunds 50% of its MP cost on overkill.',
    combat: {
      attackKind: 'spell',
      stat: 'edge',
      element: 'static',
      secondaryElement: 'perfume',
      statScaling: 1.25,
      flatDamage: 6,
      guaranteedHit: true,
      refundMpPctOnOverkill: 50,
      flavorHit:
        'You tear open the fluorescent void behind the stockroom curtains in a blast of CRT Static and Drakkar fog',
    },
  },

  // =========================================================================
  // HUSTLER (Hustle / Booze)
  // =========================================================================
  laser_pointer: {
    id: 'laser_pointer',
    name: 'Laser Pointer',
    playerClass: 'hustler',
    unlockLevel: 1,
    type: 'combat',
    mpCost: 4,
    description:
      'Hustle ranged strike that Blinds the foe (-20% hit chance) and applies Marked (next attack deals +50% damage).',
    combat: {
      attackKind: 'ranged',
      stat: 'hustle',
      element: 'neutral',
      damageMultiplier: 1.0,
      flatDamage: 2,
      guaranteedHit: true,
      blindTurns: 3,
      appliesMarked: true,
      flavorHit: 'You bounce a pinpoint red laser beam right into their retinas',
    },
  },
  dumpster_mixology: {
    id: 'dumpster_mixology',
    name: 'Dumpster Mixology',
    playerClass: 'hustler',
    unlockLevel: 2,
    type: 'passive',
    mpCost: 0,
    description:
      'Unlocks Tier 2 and Tier 3 Booze crafting recipes mixed behind the loading dock.',
    unlocksCraftTrack: 'liver',
    unlocksCraftMaxTier: 3,
  },
  spritz_and_swipe: {
    id: 'spritz_and_swipe',
    name: 'Spritz & Swipe',
    playerClass: 'hustler',
    unlockLevel: 4,
    type: 'combat',
    mpCost: 7,
    description:
      'Deals Perfume damage, reduces enemy Defense by 15%, and steals bonus Quarters or an unrolled item drop on hit.',
    combat: {
      attackKind: 'ranged',
      stat: 'hustle',
      element: 'perfume',
      damageMultiplier: 1.15,
      flatDamage: 3,
      guaranteedHit: true,
      defShredPct: 15,
      stealsLoot: true,
      flavorHit: 'You mist them point-blank with bootleg Drakkar Noir and dip their pockets',
    },
  },
  smooth_talker: {
    id: 'smooth_talker',
    name: 'Smooth Talker',
    playerClass: 'hustler',
    unlockLevel: 6,
    type: 'passive',
    mpCost: 0,
    description:
      'Effortless 1997 mall charm: +15% Crit Chance, +15% Dodge, +20% Quarters, and +15% Item Drops.',
    passiveModifiers: {
      critChance: 15,
      dodgeChance: 15,
      quartersPct: 20,
      itemDropPct: 15,
    },
  },
  flash_fake_badge: {
    id: 'flash_fake_badge',
    name: 'Flash a Fake Badge',
    playerClass: 'hustler',
    unlockLevel: 8,
    type: 'combat',
    mpCost: 6,
    description:
      'Dual-Use: Up to 3 free 0-Minute skips per day against normal monsters, or staggers a Boss (1-round Stun + Marked).',
    combat: {
      attackKind: 'debuff',
      stat: 'hustle',
      element: 'neutral',
      guaranteedHit: true,
      freeSkipOrStaggerBoss: true,
      maxDailyFreeSkips: 3,
      stunChance: 100,
      stunTurns: 1,
      appliesMarked: true,
      flavorHit:
        'You flip open a laminated "REGIONAL ASSISTANT MANAGER" badge with absolute 1997 confidence!',
    },
  },
  liquidation_sale: {
    id: 'liquidation_sale',
    name: 'Liquidation Sale',
    playerClass: 'hustler',
    unlockLevel: 10,
    type: 'combat',
    mpCost: 12,
    mpCostPctMaxMp: 20,
    description:
      '3-hit guaranteed-crit Hustle barrage (scales MP cost with Max MP) with flat bonus damage scaling from current Quarters held (Quarters are not consumed).',
    combat: {
      attackKind: 'ranged',
      stat: 'hustle',
      element: 'neutral',
      damageMultiplier: 0.48,
      flatDamage: 2,
      guaranteedHit: true,
      guaranteedCrit: true,
      multiHitCount: 3,
      quartersDamageDivisor: 25,
      quartersDamageCap: 15,
      flavorHit:
        'You unleash a three-round rapid-fire clearance barrage backed by the sheer jingle of your Quarter stash',
    },
  },
};

/**
 * Permanent class-flavored Mall Perks awarded on levels that do not unlock a new skill (Levels 3, 5, 7, and 9).
 */
export const MALL_PERKS: Record<string, MallPerkDef> = {
  mall_perk_security_l3: {
    id: 'mall_perk_security_l3',
    name: 'Sbarro Loyalty Punch Card',
    playerClass: 'security',
    unlockLevel: 3,
    description:
      'Nine stamps buys a lukewarm breadstick and the quiet respect of the shift supervisor.',
    modifiers: {
      guts: 1,
      maxHp: 2,
    },
  },
  mall_perk_security_l5: {
    id: 'mall_perk_security_l5',
    name: 'Janitor-Ring Belt Clip',
    playerClass: 'security',
    unlockLevel: 5,
    description:
      'Forty-two brass keys on a retractable reel. Half open supply closets; all of them project authority.',
    modifiers: {
      guts: 1,
      maxHp: 3,
    },
  },
  mall_perk_security_l7: {
    id: 'mall_perk_security_l7',
    name: 'Walkie-Talkie Shoulder Mic',
    playerClass: 'security',
    unlockLevel: 7,
    description:
      'Clips to your collar with a coiled black cord that snags on pretzel carts and commands hallway clearance.',
    modifiers: {
      guts: 2,
      maxHp: 4,
    },
  },
  mall_perk_security_l9: {
    id: 'mall_perk_security_l9',
    name: 'Three-Wheeled Patrol Cart Keys',
    playerClass: 'security',
    unlockLevel: 9,
    description:
      'An electric yellow mall cart with a squeaky horn and a crooked SECURITY magnet on the bumper.',
    modifiers: {
      guts: 2,
      maxHp: 5,
      armor: 1,
    },
  },
  mall_perk_goth_l3: {
    id: 'mall_perk_goth_l3',
    name: 'Hot Topic Stamp Card',
    playerClass: 'goth',
    unlockLevel: 3,
    description:
      'Buy nine studded wristbands, earn the tenth with a complimentary sigh from the cashier.',
    modifiers: {
      edge: 1,
      maxMp: 2,
    },
  },
  mall_perk_goth_l5: {
    id: 'mall_perk_goth_l5',
    name: 'Permanent Back-Booth Claim',
    playerClass: 'goth',
    unlockLevel: 5,
    description:
      'Nobody dares sit in your corner vinyl booth by the pretzel vent anymore. Peak brood acoustics.',
    modifiers: {
      edge: 1,
      maxMp: 3,
    },
  },
  mall_perk_goth_l7: {
    id: 'mall_perk_goth_l7',
    name: 'Tower Records Listening Booth Pass',
    playerClass: 'goth',
    unlockLevel: 7,
    description:
      'You permanently own the scratchy foam headphones in Aisle 4. Nobody interrupts your brood.',
    modifiers: {
      edge: 2,
      maxMp: 4,
    },
  },
  mall_perk_goth_l9: {
    id: 'mall_perk_goth_l9',
    name: 'Velvet Choker of Perpetual Indifference',
    playerClass: 'goth',
    unlockLevel: 9,
    description:
      'Bought with exact change in quarters. Absorbs fluorescent glare and channels it straight into static.',
    modifiers: {
      edge: 2,
      maxMp: 5,
      spellDamage: 2,
    },
  },
  mall_perk_hustler_l3: {
    id: 'mall_perk_hustler_l3',
    name: "Kiosk Regulars' Nod",
    playerClass: 'hustler',
    unlockLevel: 3,
    description:
      'The sunglass-cart crew tips their chins when you pass. You always know which escalator is jammed.',
    modifiers: {
      hustle: 1,
      maxHp: 2,
    },
  },
  mall_perk_hustler_l5: {
    id: 'mall_perk_hustler_l5',
    name: 'Laminated Two-for-One Sample Pass',
    playerClass: 'hustler',
    unlockLevel: 5,
    description:
      "A glossy coupon you definitely printed at Kinko's. Somehow works at every toothpicked tray in the concourse.",
    modifiers: {
      hustle: 1,
      maxHp: 2,
      critChance: 2,
    },
  },
  mall_perk_hustler_l7: {
    id: 'mall_perk_hustler_l7',
    name: 'Food-Court Tip Jar Intuition',
    playerClass: 'hustler',
    unlockLevel: 7,
    description:
      'You can spot an unguarded quarter from three storefronts away and hear a markdown sticker peel.',
    modifiers: {
      hustle: 2,
      maxHp: 3,
      critChance: 2,
    },
  },
  mall_perk_hustler_l9: {
    id: 'mall_perk_hustler_l9',
    name: 'Back-Door Delivery Manifesto',
    playerClass: 'hustler',
    unlockLevel: 9,
    description:
      'Every stock clerk assumes you are the regional district manager. Nobody ever checks your clipboard.',
    modifiers: {
      hustle: 2,
      maxHp: 4,
      dodgeChance: 3,
    },
  },
};
