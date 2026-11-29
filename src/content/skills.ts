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
};

/**
 * Permanent class-flavored Mall Perks awarded on levels that do not unlock a new skill (Levels 3 and 5).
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
};
