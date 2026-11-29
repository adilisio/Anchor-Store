import type { NonCombatDef } from './types';

/**
 * 6 Vertical Slice Non-Combats (2 per zone: the 3 exact GDD samples + 1 new per zone).
 */
export const NON_COMBATS: Record<string, NonCombatDef> = {
  // =========================================================================
  // ZONE 1: THE WISHING FOUNTAIN (2)
  // =========================================================================
  coin_fountain_standoff: {
    id: 'coin_fountain_standoff',
    title: 'The Coin-Fountain Standoff',
    zoneId: 'wishing_fountain',
    description:
      'A determined toddler clutching a plastic dinosaur grabber claw eyes a mysteriously glowing quarter wedged beside the Wishing Fountain drain. A plump pigeon watches the whole standoff from the tiled rim.',
    choices: [
      {
        id: 'grab_quarter',
        label: 'Grab the quarter first (Hustle check: 6)',
        statCheck: { stat: 'hustle', difficulty: 6 },
        success: {
          description:
            'You swoop in with arcade-trained reflexes, snag the glowing quarter, and clear a wad of soggy arcade tickets out of the drain.',
          quarters: 15,
          questProgress: { questId: 'clear_the_drain', amount: 1 },
        },
        failure: {
          description:
            'The toddler beats you by half a second and bonks your knuckles with the dinosaur claw. Still, you pocket a few loose nickels.',
          quarters: 4,
          substats: { hustle: 4 },
        },
      },
      {
        id: 'stern_lecture',
        label: 'Give the toddler a stern lecture (Guts check: 5)',
        statCheck: { stat: 'guts', difficulty: 5 },
        success: {
          description:
            'You deliver a deadpan recital of Mall Policy 4-B regarding unauthorized fountain salvage. Suitably cowed, the toddler retreats while you unclog the grate.',
          substats: { guts: 10 },
          questProgress: { questId: 'clear_the_drain', amount: 1 },
        },
        failure: {
          description:
            'The toddler ignores every word and blows a raspberry, though the sheer confrontation toughens your mall-cop posture.',
          substats: { guts: 5 },
        },
      },
      {
        id: 'adopt_pigeon',
        label: 'Adopt the pigeon watching from the rim',
        success: {
          description:
            'You toss a stray pretzel crumb onto your shoulder. The Feral Mall Pigeon hops aboard, coos once in solemn allegiance, and eyes your loot bag.',
          unlockCompanionId: 'feral_mall_pigeon',
          questProgress: { questId: 'clear_the_drain', amount: 1 },
        },
      },
    ],
  },
  janitor_mop_closet: {
    id: 'janitor_mop_closet',
    title: "The Janitor's Mop Closet",
    zoneId: 'wishing_fountain',
    description:
      'A beige service door behind the Wishing Fountain palm planters stands propped open with a bucket of pine disinfectant. Inside sits a lost-and-found milk crate, a drainage shutoff wheel, and a laminated 1995 safety binder.',
    choices: [
      {
        id: 'rummage_crate',
        label: 'Rummage through the lost-and-found crate',
        success: {
          description:
            'Beneath three mismatched fanny packs you unearth a working bandage strip and a pocketful of unreturned vending-machine change.',
          quarters: 10,
          items: [{ itemId: 'mall_nurse_bandage', quantity: 1 }],
          substats: { hustle: 5 },
        },
      },
      {
        id: 'turn_valve',
        label: 'Crank the auxiliary drainage valve (Guts check: 5)',
        statCheck: { stat: 'guts', difficulty: 5 },
        success: {
          description:
            'The rusted valve groans open with a triumphant gurgle. Somewhere outside, the Wishing Fountain drain drops two inches.',
          substats: { guts: 8 },
          questProgress: { questId: 'clear_the_drain', amount: 1 },
        },
        failure: {
          description:
            'The wheel barely budges, leaving rust streaks on your palms, but it is a decent forearm workout.',
          substats: { guts: 4 },
        },
      },
      {
        id: 'read_safety_manual',
        label: 'Study the laminated 1995 safety manual',
        success: {
          description:
            'Chapter 7 ("Containment of Unexplained Concourse Phenomena") is eerily relevant. Your mind hums with fluorescent clarity.',
          substats: { edge: 10 },
          buff: {
            id: 'safety_certified',
            name: 'OSHA-Adjacent Clarity',
            description: '+2 Edge, +1 Armor',
            durationMinutes: 6,
            modifiers: { edge: 2, armor: 1 },
          },
        },
      },
    ],
  },

  // =========================================================================
  // ZONE 2: THE FOOD COURT (2)
  // =========================================================================
  free_sample_ambush: {
    id: 'free_sample_ambush',
    title: 'The Free Sample Ambush',
    zoneId: 'food_court',
    description:
      'Three aproned Food Court workers step into formation around your path, thrusting gleaming trays of lukewarm bourbon chicken toothpicks toward your face.',
    choices: [
      {
        id: 'eat_all_three',
        label: 'Eat all three without breaking eye contact (+2 Stomach, +5 Min)',
        success: {
          description:
            'You chew all three glazed cubes in dead silence while maintaining unbroken dominance. The workers back away slowly, unsettled.',
          organCost: { track: 'stomach', amount: 2 },
          minutes: 5,
          buff: {
            id: 'sample_full',
            name: 'Sample Full',
            description: '+3 Guts',
            durationMinutes: 5,
            modifiers: { guts: 3 },
          },
        },
      },
      {
        id: 'swipe_tray',
        label: 'Swipe the whole tray and bolt',
        success: {
          description:
            'You snatch a handful of Mystery Meat Samples off the center tray and vault a bolted-down plastic bench, disrupting the Cartel’s distribution network.',
          items: [{ itemId: 'mystery_meat_sample', quantity: 2 }],
          questProgress: { questId: 'break_sample_cartel', amount: 1 },
        },
      },
      {
        id: 'check_pager',
        label: 'Walk briskly past pretending to check your pager',
        success: {
          description:
            'You squint intensely at your blank waistband and mutter "Yeah, corporate wants that by eight." Nobody dares stop a busy 1997 professional.',
          substats: { hustle: 10 },
        },
      },
    ],
  },
  sbarro_heat_lamp: {
    id: 'sbarro_heat_lamp',
    title: 'The Flickering Sbarro Heat Lamp',
    zoneId: 'food_court',
    description:
      'Beneath an amber heat bulb buzzing at 60 Hz sits an unattended stainless counter lined with gleaming grease catchers and stacked Cartel toothpick boxes.',
    choices: [
      {
        id: 'skim_grease',
        label: 'Skim the golden grease tray for ingredients',
        success: {
          description:
            'You siphon two pristine foil packets of liquid orange fryer energy and grab a forgotten soft pretzel from the warmer.',
          items: [
            { itemId: 'grease_packet', quantity: 2 },
            { itemId: 'cold_soft_pretzel', quantity: 1 },
          ],
        },
      },
      {
        id: 'sabotage_toothpicks',
        label: 'Tip over the Cartel toothpick supply (Hustle check: 8)',
        statCheck: { stat: 'hustle', difficulty: 8 },
        success: {
          description:
            'Ten thousand wooden toothpicks cascade across the tile like pick-up sticks. While the Cartel scrambles, you sweep up loose tip-jar quarters.',
          quarters: 12,
          questProgress: { questId: 'break_sample_cartel', amount: 1 },
        },
        failure: {
          description:
            'You only knock over one small box before an aproned lookout spots you, though you still disrupt their rhythm.',
          substats: { hustle: 5 },
          questProgress: { questId: 'break_sample_cartel', amount: 1 },
        },
      },
      {
        id: 'bask_heat_lamp',
        label: 'Bask in the eerie fluorescent warmth',
        success: {
          description:
            'Standing under the heat lamp feels suspiciously restorative—like being a gently reheated stromboli. Your skin acquires a protective sheen.',
          healHp: 15,
          healMp: 10,
          buff: {
            id: 'heat_lamp_glow',
            name: 'Heat-Lamp Tempered',
            description: '+2 Grease Resistance, +2 Guts',
            durationMinutes: 8,
            modifiers: { guts: 2, resistances: { grease: 2 } },
          },
        },
      },
    ],
  },

  // =========================================================================
  // ZONE 3: DEPARTMENT STORE GROUND FLOOR (2)
  // =========================================================================
  drakkar_noir_fogbank: {
    id: 'drakkar_noir_fogbank',
    title: 'The Drakkar Noir Fogbank',
    zoneId: 'dept_store',
    description:
      'A dense, shimmering wall of weaponized cologne hangs between the cosmetics counter and the escalator landing. Somewhere inside it, three clerks are testing atomizers in unison.',
    choices: [
      {
        id: 'hold_breath_sprint',
        label: 'Hold your breath and sprint (Guts check: 9)',
        statCheck: { stat: 'guts', difficulty: 9 },
        success: {
          description:
            'Lungs burning with determination, you charge straight through the aerosol wall and emerge clutching a Clearance Visor knocked off an endcap.',
          items: [{ itemId: 'clearance_visor', quantity: 1 }],
          questProgress: { questId: 'spritzer_gauntlet', amount: 1 },
        },
        failure: {
          description:
            'You inhale halfway through and emerge coughing lavender sparks, but you still make meaningful ground through the gauntlet.',
          substats: { guts: 6 },
          questProgress: { questId: 'spritzer_gauntlet', amount: 1 },
        },
      },
      {
        id: 'bottle_mist',
        label: 'Bottle the mist in an empty spritzer',
        success: {
          description:
            'With steady hands you condense the hovering cologne cloud into a pressurized Cologne Bomb. OSHA would definitely have notes.',
          items: [{ itemId: 'cologne_bomb', quantity: 1 }],
        },
      },
      {
        id: 'compliment_vest',
        label: "Compliment the head clerk's vest",
        success: {
          description:
            'You praise the crisp tailoring of the clerk’s satin vest. Flattered beyond reason, they wave you past the velvet rope and mist you with a complimentary boost.',
          buff: {
            id: 'free_cologne_sample',
            name: 'Free Cologne Sample',
            description: '+15% Hustle',
            durationMinutes: 8,
            modifiers: { hustlePct: 15 },
          },
          questProgress: { questId: 'spritzer_gauntlet', amount: 1 },
        },
      },
    ],
  },
  clearance_rack_labyrinth: {
    id: 'clearance_rack_labyrinth',
    title: 'The 70%-Off Clearance Rack',
    zoneId: 'dept_store',
    description:
      'A circular chrome rack of autumn windbreakers rotates lazily on its own near the handbags island, shielding a narrow shortcut toward the escalator landing.',
    choices: [
      {
        id: 'dig_for_bargains',
        label: 'Dig through the bottom clearance bin',
        success: {
          description:
            'Beneath a stack of teal stirrup pants you discover an untouched Weaponized ICEE Cup left by a hasty shopper plus fifteen stray quarters.',
          quarters: 15,
          items: [{ itemId: 'icee_slush_bomb', quantity: 1 }],
        },
      },
      {
        id: 'refold_sweaters',
        label: 'Meticulously re-fold the sweaters to distract clerks (Edge check: 9)',
        statCheck: { stat: 'edge', difficulty: 9 },
        success: {
          description:
            'Your deadpan perfectionism hypnotizes two Fragrance Clerks into inspecting the display table while you slip calmly past the counter.',
          substats: { edge: 12 },
          questProgress: { questId: 'spritzer_gauntlet', amount: 1 },
        },
        failure: {
          description:
            'Your fold creases are slightly asymmetrical, drawing suspicious glares, though you still edge closer to the escalator.',
          substats: { edge: 6 },
          questProgress: { questId: 'spritzer_gauntlet', amount: 1 },
        },
      },
      {
        id: 'strut_in_windbreaker',
        label: 'Slip on a neon windbreaker and power-walk through',
        success: {
          description:
            'The aggressive swish-swish of 1997 nylon parts the cologne fog like Moses at a sample sale. You push straight through the gauntlet.',
          buff: {
            id: 'clearance_swagger',
            name: 'Clearance Swagger',
            description: '+2 Perfume Resistance, +2 All Stats',
            durationMinutes: 8,
            modifiers: {
              guts: 2,
              edge: 2,
              hustle: 2,
              resistances: { perfume: 2 },
            },
          },
          questProgress: { questId: 'spritzer_gauntlet', amount: 1 },
        },
      },
    ],
  },
};
