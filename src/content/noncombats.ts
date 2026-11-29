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
          substats: { guts: 1, edge: 1, hustle: 1 },
          questProgress: { questId: 'spritzer_gauntlet', amount: 1 },
        },
        failure: {
          description:
            'Your fold creases are slightly asymmetrical, drawing suspicious glares, though you still edge closer to the escalator.',
          substats: { edge: 1 },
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

  // =========================================================================
  // ZONE 4: VIDEO RENTAL & ELECTRONICS (2)
  // =========================================================================
  new_release_wall: {
    id: 'new_release_wall',
    title: 'The Empty "New Releases" Wall',
    zoneId: 'video_rental',
    description:
      'Forty-eight identical empty boxes of "Men in Black" stare down from the carpeted display wall. Behind the counter, a high-speed VHS rewinder shaped like a red sports car whirs ominously.',
    choices: [
      {
        id: 'rewind_bin_tapes',
        label: 'Rewind a stack of returned tapes (Hustle check: 12 — Override Tape + 1 Progress)',
        statCheck: { stat: 'hustle', difficulty: 12 },
        success: {
          description:
            'You feed six cassettes through the red sports-car rewinder in record time, pacifying the aisle (+1 progress) and recovering a Rewind Override Tape.',
          quarters: 22,
          items: [
            { itemId: 'magnetic_tape_spool', quantity: 1 },
            { itemId: 'rewind_override_key', quantity: 1 },
          ],
          questProgress: { questId: 'rewind_cursed_tape', amount: 1 },
        },
        failure: {
          description:
            'One cassette jams halfway and spits out three feet of tape, though you still pull a Rewind Override Tape from the bin (+1 progress).',
          items: [
            { itemId: 'magnetic_tape_spool', quantity: 1 },
            { itemId: 'rewind_override_key', quantity: 1 },
          ],
          substats: { hustle: 4 },
          questProgress: { questId: 'rewind_cursed_tape', amount: 1 },
        },
      },
      {
        id: 'inspect_crt_monitor',
        label: 'Tune the buzzing CRT monitor behind the desk (Edge check: 12 — +3 Quest Progress)',
        statCheck: { stat: 'edge', difficulty: 12 },
        success: {
          description:
            'You slap the side of the Zenith monitor with occult precision (+3 progress). The snow snaps into focus, revealing 9-Volt Static Cells.',
          substats: { guts: 1, edge: 2, hustle: 1 },
          items: [{ itemId: 'static_battery_cell', quantity: 2 }],
          questProgress: { questId: 'rewind_cursed_tape', amount: 3 },
        },
        failure: {
          description:
            'The monitor zaps your fingertips lightly, leaving your hair standing on end and your Edge slightly sharper.',
          substats: { edge: 2 },
          items: [{ itemId: 'static_battery_cell', quantity: 1 }],
        },
      },
      {
        id: 'raid_employee_drawer',
        label: 'Check the breakroom snack drawer behind the popcorn warmer',
        success: {
          description:
            'Jackpot: an untouched Breakroom Microwave Burrito and a warm Jolt Cola Tallboy left by the Friday-night clerk.',
          items: [
            { itemId: 'microwave_burrito', quantity: 1 },
            { itemId: 'jolt_cola_tallboy', quantity: 1 },
          ],
          substats: { guts: 3 },
        },
      },
    ],
  },
  radioshack_demo_table: {
    id: 'radioshack_demo_table',
    title: 'The RadioShack Demo Counter',
    zoneId: 'video_rental',
    description:
      'An unattended counter buzzes with RC monster trucks, loose copper alligator clips, and a glowing oscilloscope displaying the mall’s exact 60 Hz curse frequency.',
    choices: [
      {
        id: 'fake_zip_code',
        label: 'Give a convincing fake ZIP code to the register (Override Tape + 1 Progress)',
        success: {
          description:
            'You type "90210" with deadpan authority. The register chimes approvingly (+1 progress), spits out quarters, and ejects a Rewind Override Tape.',
          quarters: 20,
          items: [{ itemId: 'rewind_override_key', quantity: 1 }],
          questProgress: { questId: 'rewind_cursed_tape', amount: 1 },
        },
      },
      {
        id: 'salvage_electronics',
        label: 'Salvage spare parts from the clearance bin',
        success: {
          description:
            'You scoop up a fresh 9-Volt Static Cell and an Overcharged 9-Volt Capacitor tucked behind the CB radio antennas.',
          items: [
            { itemId: 'static_battery_cell', quantity: 1 },
            { itemId: 'static_capacitor', quantity: 1 },
          ],
        },
      },
      {
        id: 'ground_yourself',
        label: 'Clip an anti-static wrist strap to the counter (+3 Static Res buff)',
        success: {
          description:
            'A clean blue spark pops off your knuckles, leaving you blissfully insulated against Video Rental static.',
          healHp: 20,
          healMp: 15,
          buff: {
            id: 'grounded_static',
            name: 'ESD Grounded',
            description: '+3 Static Resistance, +2 All Stats',
            durationMinutes: 10,
            modifiers: {
              guts: 2,
              edge: 2,
              hustle: 2,
              resistances: { static: 3 },
            },
          },
          questProgress: { questId: 'rewind_cursed_tape', amount: 2 },
        },
      },
    ],
  },

  // =========================================================================
  // ZONE 5: THE ARCADE & NEON CARPET (2 Regular + Level 5 Organ Upgrade NC)
  // =========================================================================
  propped_service_door: {
    id: 'propped_service_door',
    title: 'The Propped-Open Service Corridor',
    zoneId: 'the_arcade',
    oncePerRun: true,
    minLevel: 5,
    priorityAtMinLevel: true,
    description:
      'Behind the glowing row of Mortal Kombat II cabinets, a heavy steel "EMPLOYEES ONLY — SERVICE CORRIDORS" door sits wedged ajar with a cinderblock. Inside a buzzing janitor locker sit three legendary contraband capacity boosters—you only have time to grab ONE before the alarm trips.',
    choices: [
      {
        id: 'take_stretch_khakis',
        label: 'Grab Stretch-Waist Khakis (+3 Max Stomach for this run)',
        success: {
          description:
            'You slip on the legendary elastic-gusseted Stretch-Waist Khakis. Your daily Food capacity expands permanently by +3 Stomach for this run!',
          organUpgrade: {
            track: 'stomach',
            bonus: 3,
            label: 'Stretch-Waist Khakis',
          },
        },
      },
      {
        id: 'take_fake_id',
        label: 'Grab Laminated Fake ID (+3 Max Liver for this run)',
        success: {
          description:
            'You pocket a suspiciously convincing Laminated Fake ID declaring you born in 1971. Your daily Booze capacity expands permanently by +3 Liver for this run!',
          organUpgrade: {
            track: 'liver',
            bonus: 3,
            label: 'Laminated Fake ID',
          },
        },
      },
      {
        id: 'take_surge_cooler',
        label: 'Grab Cracked Surge Cooler (+3 Max Jitters for this run)',
        success: {
          description:
            'You hoist the humming Cracked Surge Cooler over your shoulder. Your daily Buzz capacity expands permanently by +3 Jitters for this run!',
          organUpgrade: {
            track: 'jitters',
            bonus: 3,
            label: 'Cracked Surge Cooler',
          },
        },
      },
    ],
  },
  claw_machine_rigged: {
    id: 'claw_machine_rigged',
    title: 'The Rigged Beanie-Baby Claw Machine',
    zoneId: 'the_arcade',
    description:
      'A glowing glass crane stuffed with suspiciously rare 1997 plushies clicks gently in the corner. The claw grip looks legally dubious, yet a shiny arcade keycard dangles from the top prize.',
    choices: [
      {
        id: 'nudge_cabinet',
        label: 'Give the cabinet a tactical shoulder check (Guts check: 15 — VIP Token + 1 Progress)',
        statCheck: { stat: 'guts', difficulty: 15 },
        success: {
          description:
            'You bump the cabinet at the exact millisecond the claw closes—without tripping the tilt sensor! Out tumbles a Golden VIP Token and Superheated Arcade Tokens (+1 progress).',
          items: [
            { itemId: 'melted_arcade_token', quantity: 2 },
            { itemId: 'vip_arcade_token', quantity: 1 },
          ],
          questProgress: { questId: 'beat_the_high_score', amount: 1 },
        },
        failure: {
          description:
            'The claw drops the plushie two inches from the chute, yet knocks a gleaming Golden VIP Token straight down the return slot (+1 progress).',
          items: [
            { itemId: 'neon_carpet_lint', quantity: 1 },
            { itemId: 'vip_arcade_token', quantity: 1 },
          ],
          substats: { guts: 4 },
          questProgress: { questId: 'beat_the_high_score', amount: 1 },
        },
      },
      {
        id: 'time_claw_voltage',
        label: 'Calculate the claw payout voltage cycle (Edge check: 15 — +3 Progress)',
        statCheck: { stat: 'edge', difficulty: 15 },
        success: {
          description:
            'After watching three tries, you crack the exact 1-in-12 grip cycle (+3 progress) and yank a Thermos of Sbarro Grease straight into your bag.',
          substats: { guts: 1, edge: 2, hustle: 1 },
          items: [{ itemId: 'grease_grenade', quantity: 1 }],
          questProgress: { questId: 'beat_the_high_score', amount: 3 },
        },
        failure: {
          description:
            'Your math was off by one cycle, leaving you wiser and slightly more cynical.',
          substats: { edge: 2 },
        },
      },
      {
        id: 'check_coin_return',
        label: 'Sweep the coin return trays down the whole aisle',
        success: {
          description:
            'You harvest a glittering haul of forgotten Quarters and an untouched Neon Arcade Slush Cooler.',
          quarters: 28,
          items: [{ itemId: 'arcade_slush_cooler', quantity: 1 }],
        },
      },
    ],
  },
  skee_ball_showdown: {
    id: 'skee_ball_showdown',
    title: 'Midnight Skee-Ball Alley',
    zoneId: 'the_arcade',
    description:
      'Nine wooden Skee-Ball lanes rattle in unison under pulsing UV bulbs. The ticket dispenser at Lane 4 is spitting out ribbons nonstop while two Token Goblins argue over the 100-point ring.',
    choices: [
      {
        id: 'bank_shot_100',
        label: 'Bank-shot the 100-point pocket (Hustle check: 15 — VIP Token + 1 Progress)',
        statCheck: { stat: 'hustle', difficulty: 15 },
        success: {
          description:
            'Nothing but net! Nine consecutive wooden balls rattle into the 100-point hole (+1 progress), dropping a Golden VIP Token straight from the prize chute.',
          quarters: 30,
          items: [{ itemId: 'vip_arcade_token', quantity: 1 }],
          substats: { guts: 1, edge: 1, hustle: 2 },
          questProgress: { questId: 'beat_the_high_score', amount: 1 },
        },
        failure: {
          description:
            'You bounce two balls off the chicken wire, yet the glitching ticket counter still spits out a Golden VIP Token (+1 progress).',
          quarters: 12,
          items: [{ itemId: 'vip_arcade_token', quantity: 1 }],
          substats: { hustle: 3 },
          questProgress: { questId: 'beat_the_high_score', amount: 1 },
        },
      },
      {
        id: 'redeem_tickets',
        label: 'Trade a fistful of stray tickets at the prize booth',
        success: {
          description:
            'The bored prize-booth teen slides you a Security First-Aid Kit and a Superheated Arcade Token without counting.',
          items: [
            { itemId: 'security_trauma_kit', quantity: 1 },
            { itemId: 'melted_arcade_token', quantity: 1 },
          ],
        },
      },
      {
        id: 'absorb_arcade_zone',
        label: 'Enter the blacklight flow state (+3 Cringe Res buff)',
        success: {
          description:
            'The chiptune bassline syncs with your heartbeat. Cringe and Static bounce right off your windbreaker.',
          healHp: 22,
          healMp: 18,
          buff: {
            id: 'arcade_flow',
            name: 'Insert Coin Flow',
            description: '+3 Cringe Res, +10% Crit, +2 Hustle',
            durationMinutes: 10,
            modifiers: {
              hustle: 2,
              critChance: 10,
              resistances: { cringe: 3 },
            },
          },
          questProgress: { questId: 'beat_the_high_score', amount: 2 },
        },
      },
    ],
  },

  // =========================================================================
  // ZONE 6: ANCHOR STORE CLEARANCE BASEMENT (2)
  // =========================================================================
  walk_in_stockroom: {
    id: 'walk_in_stockroom',
    title: 'The Sub-Zero Stockroom',
    zoneId: 'clearance_basement',
    description:
      'Floor-to-ceiling steel shelving vanishes into rolling clouds of 46-degree condensation. Icicles hang off a "75% OFF AUTUMN OUTERWEAR" banner beside a frosted breaker panel.',
    choices: [
      {
        id: 'pry_frozen_crate',
        label: 'Pry open a frost-sealed clearance crate (Guts check: 17 — Lockbox Key + 1 Progress)',
        statCheck: { stat: 'guts', difficulty: 17 },
        success: {
          description:
            'With a sharp metallic snap you pop the frozen crate open (+1 progress), snagging a Thermos of Sbarro Grease and a Heated Lockbox Key.',
          quarters: 35,
          items: [
            { itemId: 'grease_grenade', quantity: 1 },
            { itemId: 'thermostat_prybar', quantity: 1 },
          ],
          questProgress: { questId: 'thaw_the_thermostat', amount: 1 },
        },
        failure: {
          description:
            'The lid stays frosted shut, though you still chip a Heated Lockbox Key free from the outer ice sheet (+1 progress).',
          items: [{ itemId: 'thermostat_prybar', quantity: 1 }],
          substats: { guts: 5 },
          questProgress: { questId: 'thaw_the_thermostat', amount: 1 },
        },
      },
      {
        id: 'rewire_defroster',
        label: 'Jump-start the basement defroster relay (Edge check: 17 — +3 Progress + A/C Res)',
        statCheck: { stat: 'edge', difficulty: 17 },
        success: {
          description:
            'Orange heating coils flicker to life overhead! Frost sheets crash off the rafters (+3 progress) while warm air pushes you closer to the master thermostat.',
          substats: { edge: 6 },
          buff: {
            id: 'defroster_warmth',
            name: 'Defroster Aura',
            description: '+4 A/C Resistance, +3 All Stats',
            durationMinutes: 10,
            modifiers: {
              guts: 3,
              edge: 3,
              hustle: 3,
              resistances: { ac: 4 },
            },
          },
          questProgress: { questId: 'thaw_the_thermostat', amount: 3 },
        },
        failure: {
          description:
            'The relay coughs one warm puff before clicking off, giving you a brief thaw and steady progress (+2 progress).',
          substats: { edge: 4 },
          questProgress: { questId: 'thaw_the_thermostat', amount: 2 },
        },
      },
      {
        id: 'harvest_basement_stash',
        label: 'Harvest Basement Freon Frost and clearance supplies',
        success: {
          description:
            'You chip off two pristine crystals of Basement Freon Frost and grab a Security First-Aid Kit from the wall bracket.',
          items: [
            { itemId: 'freon_frost_shard', quantity: 2 },
            { itemId: 'security_trauma_kit', quantity: 1 },
          ],
        },
      },
    ],
  },
  holiday_storage_aisle: {
    id: 'holiday_storage_aisle',
    title: 'Out-of-Season Holiday Storage',
    zoneId: 'clearance_basement',
    description:
      'Sixteen unplugged animatronic elves and a towering frosted-pine display block the service ramp toward the master HVAC wall. Frost creeps across the linoleum.',
    choices: [
      {
        id: 'unplug_display',
        label: 'Yank the giant 220-volt snow-machine plug (Lockbox Key + 1 Progress)',
        success: {
          description:
            'The roaring fake-snow blower wheezes to a halt (+1 progress), dropping a Heated Lockbox Key right beside the service ramp.',
          items: [{ itemId: 'thermostat_prybar', quantity: 1 }],
          substats: { guts: 3, edge: 3, hustle: 3 },
          questProgress: { questId: 'thaw_the_thermostat', amount: 1 },
        },
      },
      {
        id: 'duck_icy_draft',
        label: 'Slip beneath the whistling ceiling vent (Hustle check: 17 — +3 Progress)',
        statCheck: { stat: 'hustle', difficulty: 17 },
        success: {
          description:
            'You weave cleanly between sub-zero gusts (+3 progress), scooping up a dropped roll of quarters from a tipped donation Santa kettle.',
          quarters: 38,
          questProgress: { questId: 'thaw_the_thermostat', amount: 3 },
        },
        failure: {
          description:
            'An icy gust freezes your bangs upright, though you still muscle through to the next aisle (+2 progress).',
          quarters: 16,
          questProgress: { questId: 'thaw_the_thermostat', amount: 2 },
        },
      },
      {
        id: 'wrap_in_tinsel',
        label: 'Insulate your jacket with surplus foil tinsel (+4 A/C Res buff)',
        success: {
          description:
            'You look like a walking 1997 Christmas tree, and you have never been warmer in your life.',
          healHp: 30,
          healMp: 20,
          buff: {
            id: 'tinsel_insulation',
            name: 'Tinsel-Wrapped Warmth',
            description: '+4 A/C Resistance, +3 Armor',
            durationMinutes: 10,
            modifiers: {
              armor: 3,
              resistances: { ac: 4 },
            },
          },
          questProgress: { questId: 'thaw_the_thermostat', amount: 2 },
        },
      },
    ],
  },

  // =========================================================================
  // ADDITIONAL NON-COMBATS (2 NEW PER ZONE -> 4+ PER ZONE TOTAL)
  // =========================================================================

  // ZONE 1: THE WISHING FOUNTAIN (+2)
  pigeon_bench_summit: {
    id: 'pigeon_bench_summit',
    title: 'The Plastic-Palm Bench',
    zoneId: 'wishing_fountain',
    description:
      'A fake tropical palm shades a teal fiberglass bench dusted with pretzel salt. Wedged beside the armrest is a translucent blue cap from an industrial tub of frosted-tip hair gel—still tacky, as if dropped right before the clocks stopped.',
    choices: [
      {
        id: 'feed_pigeon_bench',
        label: 'Scatter pretzel crumbs for the flock watching the drain',
        success: {
          description:
            'A plump pigeon waddles down from the palm frond, coos in solemn partnership, and helps tug a wad of soggy arcade tickets out of the fountain grate.',
          unlockCompanionId: 'feral_mall_pigeon',
          healHp: 10,
          healMp: 6,
          questProgress: { questId: 'clear_the_drain', amount: 1 },
        },
      },
      {
        id: 'inspect_hair_gel',
        label: 'Examine the frosted-tip hair gel cap (Edge check: 5)',
        statCheck: { stat: 'edge', difficulty: 5 },
        success: {
          description:
            'Extra-hold 1997 styling putty, strong enough to weather a hurricane—and smeared with fountain chlorine. Whoever made the wish was standing right here.',
          quarters: 10,
          items: [{ itemId: 'lukewarm_nugget_cup', quantity: 1 }],
          substats: { edge: 4 },
        },
        failure: {
          description:
            'You mostly just get watermelon-scented gel on your thumb, plus a stray nickel wedged in the slats.',
          quarters: 5,
          substats: { edge: 3 },
        },
      },
      {
        id: 'check_bench_slats',
        label: 'Sweep beneath the bench slats for lost supplies',
        success: {
          description:
            'Beneath a crumpled Orange Julius napkin you recover eight sticky quarters and an unopened Mall Nurse Band-Aid.',
          quarters: 8,
          items: [{ itemId: 'mall_nurse_bandage', quantity: 1 }],
        },
      },
    ],
  },
  payphone_bank_buzz: {
    id: 'payphone_bank_buzz',
    title: 'The Row of Half-Dead Payphones',
    zoneId: 'wishing_fountain',
    description:
      'Four chrome Bell Atlantic payphones line the tiled alcove behind the Wishing Fountain. Handset #3 dangles on its armored cord, whispering tinny smooth-jazz hold music from a line that should not have power.',
    choices: [
      {
        id: 'check_coin_returns',
        label: 'Check all four coin-return flaps (Hustle check: 5)',
        statCheck: { stat: 'hustle', difficulty: 5 },
        success: {
          description:
            'Your fingers move like a seasoned mallrat. Fourteen forgotten quarters rattle out alongside a lukewarm can of Surge balanced atop Booth #2.',
          quarters: 14,
          items: [{ itemId: 'flat_can_of_surge', quantity: 1 }],
        },
        failure: {
          description:
            'Three flaps hold only gum wrappers, though Booth #4 yields six quarters and decent finger dexterity.',
          quarters: 6,
          substats: { hustle: 3 },
        },
      },
      {
        id: 'listen_to_handset',
        label: 'Hold the warm receiver up to your ear',
        success: {
          description:
            'Between saxophones, a distant PA chime repeats: "Attention shoppers, the mall will close in fifteen minutes." Somehow it sharpens your focus.',
          substats: { edge: 3 },
          buff: {
            id: 'payphone_static',
            name: 'Dial-Tone Clarity',
            description: '+1 All Stats, +10 Initiative',
            durationMinutes: 6,
            modifiers: { guts: 1, edge: 1, hustle: 1, initiative: 10 },
          },
          questProgress: { questId: 'clear_the_drain', amount: 1 },
        },
      },
      {
        id: 'hang_up_phone',
        label: 'Slam the dangling handset back onto the cradle',
        success: {
          description:
            'The eerie hold music clicks off with a satisfying clunk. Taking a quiet breath restores your composure.',
          healHp: 12,
          healMp: 6,
          substats: { guts: 3 },
        },
      },
    ],
  },

  // ZONE 2: THE FOOD COURT (+2)
  orange_julius_blender: {
    id: 'orange_julius_blender',
    title: 'The Unattended Orange Julius Counter',
    zoneId: 'food_court',
    description:
      'Behind an unguarded sneeze shield, a commercial blender whirls on MEDIUM all by itself, whipping frothy orange nostalgia into an endless vortex.',
    choices: [
      {
        id: 'pour_mystery_cup',
        label: 'Siphon ingredients from the counter rail',
        success: {
          description:
            'You liberate a squeeze pouch of emerald Lime Syrup and a forgotten Warm Dumpster Malt tucked behind the napkin tower, costing the Cartel a shift of supplies.',
          items: [
            { itemId: 'lime_syrup', quantity: 1 },
            { itemId: 'warm_dumpster_malt', quantity: 1 },
          ],
          questProgress: { questId: 'break_sample_cartel', amount: 1 },
        },
      },
      {
        id: 'grab_warmer_snack',
        label: 'Raid the glowing pretzel warmer beneath the register',
        success: {
          description:
            'You snag a slightly chewy Cold Soft Pretzel and a glistening Grease Packet while taking a quick bite to patch up.',
          items: [
            { itemId: 'cold_soft_pretzel', quantity: 1 },
            { itemId: 'grease_packet', quantity: 1 },
          ],
          healHp: 12,
        },
      },
      {
        id: 'unplug_blender',
        label: 'Yank the industrial blender plug (Guts check: 8)',
        statCheck: { stat: 'guts', difficulty: 8 },
        success: {
          description:
            'The shrieking motor dies in a spray of citrus foam. Two Cartel lookouts scatter, leaving twelve quarters on the counter.',
          quarters: 12,
          buff: {
            id: 'citrus_calm',
            name: 'Citrus Calm',
            description: '+2 Guts, +2 Grease Resistance',
            durationMinutes: 7,
            modifiers: { guts: 2, resistances: { grease: 2 } },
          },
          questProgress: { questId: 'break_sample_cartel', amount: 1 },
        },
        failure: {
          description:
            'The cord sparks mildly and resists at first, though you still disrupt the Cartel smoothie line.',
          substats: { guts: 4 },
          questProgress: { questId: 'break_sample_cartel', amount: 1 },
        },
      },
    ],
  },
  food_court_tray_carousel: {
    id: 'food_court_tray_carousel',
    title: 'The Swinging "THANK YOU" Trash Flaps',
    zoneId: 'food_court',
    description:
      'A leaning tower of brown fiberglass trays teeters beside a metal trash cabinet. Wedged between two unclaimed ketchup packets glints a cracked white shell from someone’s necklace.',
    choices: [
      {
        id: 'let_pigeon_forage',
        label: 'Let the local pigeons raid the abandoned tray stack',
        success: {
          description:
            'Feathers fly in disciplined formation; moments later you are handed a Mystery Meat Sample, Crushed Pixy Dust, and ten stray quarters.',
          quarters: 10,
          items: [
            { itemId: 'mystery_meat_sample', quantity: 1 },
            { itemId: 'crushed_pixy_dust', quantity: 1 },
          ],
        },
      },
      {
        id: 'inspect_shell_clue',
        label: 'Examine the cracked puka shell by the ketchup (Edge check: 8)',
        statCheck: { stat: 'edge', difficulty: 8 },
        success: {
          description:
            'Cheap faux-Pacific shell strung on elastic fishing line—snapped off in a hurry right before the shutters dropped. You file the detail away and scatter a Cartel tray.',
          substats: { edge: 3 },
          questProgress: { questId: 'break_sample_cartel', amount: 1 },
        },
        failure: {
          description:
            'You mostly get dried sweet-and-sour sauce on your cuffs, plus eight quarters near the base.',
          quarters: 8,
          substats: { edge: 2 },
        },
      },
      {
        id: 'topple_tray_tower',
        label: 'Kick the Cartel’s clean-tray stack across the tile',
        success: {
          description:
            'Forty brown trays clatter across the Food Court like dominoes. While the sample crews scramble, you pocket a bandage from the condiment bin.',
          items: [{ itemId: 'mall_nurse_bandage', quantity: 1 }],
          substats: { hustle: 3 },
          questProgress: { questId: 'break_sample_cartel', amount: 1 },
        },
      },
    ],
  },

  // ZONE 3: DEPARTMENT STORE GROUND FLOOR (+2)
  lost_and_found_bin: {
    id: 'lost_and_found_bin',
    title: 'The Overstuffed Lost-and-Found Bin',
    zoneId: 'dept_store',
    description:
      'Behind the marble customer-service desk sits a cardboard bin stuffed with orphaned mittens, dead pagers, and a loud teal windbreaker. Inside the lining is a faded 1997 receipt with the name smudged out—only "Age: 22" remains legible.',
    choices: [
      {
        id: 'search_jacket_pockets',
        label: 'Check the 22-year-old’s windbreaker pockets (Hustle check: 9)',
        statCheck: { stat: 'hustle', difficulty: 9 },
        success: {
          description:
            'You fish out sixteen quarters, a shot of Burnt Kiosk Espresso, and a crumpled receipt from the upper-floor arcade—then slip past the fragrance barricade.',
          quarters: 16,
          items: [{ itemId: 'kiosk_espresso_shot', quantity: 1 }],
          questProgress: { questId: 'spritzer_gauntlet', amount: 1 },
        },
        failure: {
          description:
            'Only eight quarters and a stick of petrified Fruit Stripe gum, though you note the jacket’s uncanny resemblance to the mall’s color scheme.',
          quarters: 8,
          substats: { hustle: 3 },
        },
      },
      {
        id: 'raid_clerk_drawer',
        label: 'Borrow emergency supplies from the clerk counter drawer',
        success: {
          description:
            'You pocket a Mall Nurse Band-Aid and a spare pressurized Cologne Bomb before the cosmetics patrol loops back.',
          items: [
            { itemId: 'mall_nurse_bandage', quantity: 1 },
            { itemId: 'cologne_bomb', quantity: 1 },
          ],
        },
      },
      {
        id: 'blend_in_mannequins',
        label: 'Freeze beside a sweater display until the patrol passes',
        success: {
          description:
            'You adopt a lifeless catalog grin. Two Fragrance Clerks walk right past without spritzing you, letting you catch your breath and advance.',
          healHp: 16,
          healMp: 10,
          buff: {
            id: 'catalog_stillness',
            name: 'Catalog Stillness',
            description: '+2 Perfume Resistance, +10% Dodge',
            durationMinutes: 8,
            modifiers: { dodgeChance: 10, resistances: { perfume: 2 } },
          },
          questProgress: { questId: 'spritzer_gauntlet', amount: 1 },
        },
      },
    ],
  },
  escalator_landing_rope: {
    id: 'escalator_landing_rope',
    title: 'The Velvet Rope at the Up-Escalator',
    zoneId: 'dept_store',
    description:
      'A burgundy stanchion seals the motionless up-escalator. Through the brass mezzanine railings far overhead, a cold blue rectangle flickers—someone is watching from the upper level.',
    choices: [
      {
        id: 'vault_stanchion',
        label: 'Vault the velvet rope and sprint past the perfume counter (Hustle check: 9)',
        statCheck: { stat: 'hustle', difficulty: 9 },
        success: {
          description:
            'Clean hurdle! You clear two cologne islands in one breath, gaining serious ground through the Spritzer Gauntlet.',
          quarters: 12,
          questProgress: { questId: 'spritzer_gauntlet', amount: 2 },
        },
        failure: {
          description:
            'Your sneaker clips the brass pole with a theatrical clang, yet you still push one aisle farther through the haze.',
          substats: { hustle: 2 },
          questProgress: { questId: 'spritzer_gauntlet', amount: 1 },
        },
      },
      {
        id: 'stare_up_mezzanine',
        label: 'Study the flickering blue glow upstairs (Edge check: 9)',
        statCheck: { stat: 'edge', difficulty: 9 },
        success: {
          description:
            'A wall of closed-circuit monitors hums behind the Management Office glass. Someone up there wants Friday night to last forever. You snatch an untouched Weaponized ICEE Cup as you move on.',
          items: [{ itemId: 'icee_slush_bomb', quantity: 1 }],
          substats: { edge: 2 },
          questProgress: { questId: 'spritzer_gauntlet', amount: 1 },
        },
        failure: {
          description:
            'The fluorescent glare blurs the glass before you can spot a face, though you salvage a packet of Lime Syrup from the rail.',
          items: [{ itemId: 'lime_syrup', quantity: 1 }],
          substats: { edge: 2 },
        },
      },
      {
        id: 'unclip_brass_pole',
        label: 'Sweep the base of the stopped escalator steps',
        success: {
          description:
            'Ten stray quarters and a spilled pouch of Crushed Pixy Dust sit wedged against the yellow comb-plate.',
          quarters: 10,
          items: [{ itemId: 'crushed_pixy_dust', quantity: 1 }],
          questProgress: { questId: 'spritzer_gauntlet', amount: 1 },
        },
      },
    ],
  },

  // ZONE 4: VIDEO RENTAL & ELECTRONICS (+2)
  be_kind_rewind_drop: {
    id: 'be_kind_rewind_drop',
    title: 'The Jammed Night-Drop Slot',
    zoneId: 'video_rental',
    description:
      'The stainless VHS return chute rattles violently as a half-eaten cassette wedges the metal flap open. A yellow sticky note taped above reads: "SECURITY FEED TAPE #17 — DO NOT REWIND — MANAGEMENT."',
    choices: [
      {
        id: 'fish_override_tape',
        label: 'Pry the jammed override cassette free (Guts check: 12 — Override Tape + 1 Progress)',
        statCheck: { stat: 'guts', difficulty: 12 },
        success: {
          description:
            'With a sharp metallic snap you free the trapped cassette (+1 progress), recovering a Rewind Override Tape and a fresh Degaussed Tape Spool.',
          items: [
            { itemId: 'rewind_override_key', quantity: 1 },
            { itemId: 'magnetic_tape_spool', quantity: 1 },
          ],
          questProgress: { questId: 'rewind_cursed_tape', amount: 1 },
        },
        failure: {
          description:
            'The spring-loaded flap pinches your knuckles, yet the Rewind Override Tape pops cleanly into your palm (+1 progress).',
          items: [{ itemId: 'rewind_override_key', quantity: 1 }],
          substats: { guts: 3 },
          questProgress: { questId: 'rewind_cursed_tape', amount: 1 },
        },
      },
      {
        id: 'peek_security_tape',
        label: 'Inspect the security-feed reel under the fluorescent lamp (Edge check: 12 — +3 Progress)',
        statCheck: { stat: 'edge', difficulty: 12 },
        success: {
          description:
            'Paused on frame 19:97 is a grainy upstairs monitor watching the Wishing Fountain—right before the timecode freezes. Clearing the loop calms the aisle (+3 progress).',
          quarters: 20,
          substats: { guts: 1, edge: 1, hustle: 1 },
          questProgress: { questId: 'rewind_cursed_tape', amount: 3 },
        },
        failure: {
          description:
            'Tracking snow washes out the frame, though you still untangle a stretch of cursed ribbon (+1 progress).',
          substats: { edge: 2 },
          questProgress: { questId: 'rewind_cursed_tape', amount: 1 },
        },
      },
      {
        id: 'clear_return_chute',
        label: 'Collect unclaimed change and snacks from the return counter',
        success: {
          description:
            'You gather eighteen quarters in waived late fees, a Mall Nurse Band-Aid, and a warm Jolt Cola Tallboy.',
          quarters: 18,
          items: [
            { itemId: 'mall_nurse_bandage', quantity: 1 },
            { itemId: 'jolt_cola_tallboy', quantity: 1 },
          ],
        },
      },
    ],
  },
  demo_vcr_endcap: {
    id: 'demo_vcr_endcap',
    title: 'The 12-TV Demo Wall',
    zoneId: 'video_rental',
    description:
      'Twelve stacked 27-inch Magnavox televisions play the same 1997 summer-blockbuster trailer in staggered echo. Every seventh flicker reveals an empty swivel chair in the Locked Management Office upstairs.',
    choices: [
      {
        id: 'degauss_the_wall',
        label: 'Hit the master degauss switch on all twelve CRTs (+3 Progress)',
        success: {
          description:
            'BWOOONG! A rainbow ripple sweeps the entire aisle, pacifying stray tape ghosts (+3 progress) and shaking loose a 9-Volt Static Cell.',
          items: [{ itemId: 'static_battery_cell', quantity: 1 }],
          substats: { guts: 1, edge: 1, hustle: 1 },
          questProgress: { questId: 'rewind_cursed_tape', amount: 3 },
        },
      },
      {
        id: 'salvage_demo_cables',
        label: 'Raid the service cart behind the television stack',
        success: {
          description:
            'You scoop up two 9-Volt Static Cells and an untouched Thermos of Sbarro Grease left by the night technician.',
          items: [
            { itemId: 'static_battery_cell', quantity: 2 },
            { itemId: 'grease_grenade', quantity: 1 },
          ],
        },
      },
      {
        id: 'rest_in_warm_hum',
        label: 'Lean against the humming CRT vents for a moment (+2 Static Res buff)',
        success: {
          description:
            'The warm ozone draft relaxes your shoulders and tunes your clothes to the exact 60 Hz hum of the electronics wing.',
          healHp: 22,
          healMp: 16,
          buff: {
            id: 'crt_warmth',
            name: 'CRT Warmth',
            description: '+2 Static Resistance, +2 Armor',
            durationMinutes: 8,
            modifiers: { armor: 2, resistances: { static: 2 } },
          },
        },
      },
    ],
  },

  // ZONE 5: THE ARCADE & NEON CARPET (+2 Regular -> 5 Total with Service Corridor)
  mk2_high_score_cabinet: {
    id: 'mk2_high_score_cabinet',
    title: 'The Scratched Mortal Kombat II Cabinet',
    zoneId: 'the_arcade',
    description:
      'Beneath a buzzing UV bulb, a Mortal Kombat II cabinet glows on its high-score screen: "1ST — [SCRATCHED OUT] — 9,999,999." Someone furiously keyed all three initials off the curved glass.',
    choices: [
      {
        id: 'check_coin_door',
        label: 'Pop the loose coin-return latch (Hustle check: 15 — VIP Token + 1 Progress)',
        statCheck: { stat: 'hustle', difficulty: 15 },
        success: {
          description:
            'The jammed reject button coughs up twenty-six quarters and a gleaming Golden VIP Token (+1 progress).',
          quarters: 26,
          items: [{ itemId: 'vip_arcade_token', quantity: 1 }],
          questProgress: { questId: 'beat_the_high_score', amount: 1 },
        },
        failure: {
          description:
            'The coin tray sticks halfway, yet still drops a Golden VIP Token and ten quarters into your palm (+1 progress).',
          quarters: 10,
          items: [{ itemId: 'vip_arcade_token', quantity: 1 }],
          questProgress: { questId: 'beat_the_high_score', amount: 1 },
        },
      },
      {
        id: 'study_scratched_initials',
        label: 'Trace the gouged 9,999,999 score on the CRT glass (Edge check: 15 — +3 Progress)',
        statCheck: { stat: 'edge', difficulty: 15 },
        success: {
          description:
            'Whoever scored 9,999,999 wanted to erase their tracks before retreating upstairs. You crack the attract-mode cheat code (+3 progress) and pocket an Overcharged 9-Volt Capacitor.',
          items: [{ itemId: 'static_capacitor', quantity: 1 }],
          substats: { guts: 1, edge: 1, hustle: 1 },
          questProgress: { questId: 'beat_the_high_score', amount: 3 },
        },
        failure: {
          description:
            'Only jagged glass scratches remain, though you still beat a stray attract-mode challenge (+2 progress).',
          substats: { edge: 2 },
          questProgress: { questId: 'beat_the_high_score', amount: 2 },
        },
      },
      {
        id: 'grab_forgotten_slush',
        label: 'Claim the untouched Neon Slush balanced on the bezel',
        success: {
          description:
            'Still ice-cold and aggressively magenta. You pocket a Neon Arcade Slush Cooler and a Superheated Arcade Token.',
          items: [
            { itemId: 'arcade_slush_cooler', quantity: 1 },
            { itemId: 'melted_arcade_token', quantity: 1 },
          ],
          healHp: 18,
        },
      },
    ],
  },
  prize_counter_glass: {
    id: 'prize_counter_glass',
    title: 'The Locked Prize-Counter Showcase',
    zoneId: 'the_arcade',
    description:
      'Behind smeared plexiglass sit a 10,000-ticket lava lamp, four neon slap bracelets, and a hand-lettered cardboard sign reading: "TICKET MUNCHER JAMMED — ASK ATTENDANT (NO ATTENDANT ON DUTY SINCE 1997)."',
    choices: [
      {
        id: 'clear_ticket_shredder',
        label: 'Unjam the howling ticket-counting machine (+3 Progress)',
        success: {
          description:
            'Four hundred yards of jammed paper tickets spool neatly into the hopper (+3 progress), kicking out sixteen quarters and Glowing Neon Carpet Lint.',
          quarters: 16,
          items: [{ itemId: 'neon_carpet_lint', quantity: 1 }],
          questProgress: { questId: 'beat_the_high_score', amount: 3 },
        },
      },
      {
        id: 'raid_first_aid_under_counter',
        label: 'Check the staff shelf beneath the prize register',
        success: {
          description:
            'Tucked behind a stack of birthday-party crowns sits a Security First-Aid Kit and a Jolt Cola Tallboy.',
          items: [
            { itemId: 'security_trauma_kit', quantity: 1 },
            { itemId: 'jolt_cola_tallboy', quantity: 1 },
          ],
        },
      },
      {
        id: 'try_on_prize_shades',
        label: 'Slip on a pair of neon shutter shades (+2 Cringe Res buff)',
        success: {
          description:
            'You look catastrophically 1997. Second-hand embarrassment bounces straight off your cheekbones.',
          healHp: 20,
          healMp: 15,
          buff: {
            id: 'blacklight_cool',
            name: 'Blacklight Cool',
            description: '+2 Cringe Resistance, +10% Dodge',
            durationMinutes: 8,
            modifiers: { dodgeChance: 10, resistances: { cringe: 2 } },
          },
          questProgress: { questId: 'beat_the_high_score', amount: 1 },
        },
      },
    ],
  },

  // ZONE 6: ANCHOR STORE CLEARANCE BASEMENT (+2)
  frosty_surge_stash: {
    id: 'frosty_surge_stash',
    title: 'The Frosted Maintenance Crate',
    zoneId: 'clearance_basement',
    description:
      'Beside a groaning Freon return pipe sits an overturned milk crate holding a crushed, frost-rimed Surge can and a steel clipboard stamped: "KEEP MASTER DIAL AT 54°F — BY ORDER OF MANAGEMENT."',
    choices: [
      {
        id: 'pry_maintenance_clip',
        label: 'Snatch the lockbox key wired under the clipboard (Hustle check: 17 — Lockbox Key + 1 Progress)',
        statCheck: { stat: 'hustle', difficulty: 17 },
        success: {
          description:
            'You unclip the warm Heated Lockbox Key (+1 progress) and sweep thirty frosty quarters off the crate.',
          quarters: 30,
          items: [{ itemId: 'thermostat_prybar', quantity: 1 }],
          questProgress: { questId: 'thaw_the_thermostat', amount: 1 },
        },
        failure: {
          description:
            'Frost sticks the wire briefly, yet you snap the Heated Lockbox Key free along with fourteen quarters (+1 progress).',
          quarters: 14,
          items: [{ itemId: 'thermostat_prybar', quantity: 1 }],
          questProgress: { questId: 'thaw_the_thermostat', amount: 1 },
        },
      },
      {
        id: 'kick_chiller_baffle',
        label: 'Wedge a clearance rack into the roaring chiller baffle (Guts check: 17 — +3 Progress)',
        statCheck: { stat: 'guts', difficulty: 17 },
        success: {
          description:
            'Steel screeches against ducting as the sub-zero gale drops to a whimper (+3 progress). You grab Basement Freon Frost and a Thermos of Sbarro Grease.',
          items: [
            { itemId: 'freon_frost_shard', quantity: 1 },
            { itemId: 'grease_grenade', quantity: 1 },
          ],
          questProgress: { questId: 'thaw_the_thermostat', amount: 3 },
        },
        failure: {
          description:
            'The rack bends halfway in, partially choking the draft (+2 progress) while toughening your grip.',
          substats: { guts: 3 },
          questProgress: { questId: 'thaw_the_thermostat', amount: 2 },
        },
      },
      {
        id: 'grab_frosty_provisions',
        label: 'Salvage breakroom rations from inside the milk crate',
        success: {
          description:
            'Frozen solid but technically edible: one Breakroom Microwave Burrito and a Security First-Aid Kit.',
          items: [
            { itemId: 'microwave_burrito', quantity: 1 },
            { itemId: 'security_trauma_kit', quantity: 1 },
          ],
        },
      },
    ],
  },
  mannequin_boiler_alcove: {
    id: 'mannequin_boiler_alcove',
    title: 'The Disassembled Mannequin Alcove',
    zoneId: 'clearance_basement',
    description:
      'A ring of off-season display mannequins leans around an old cast-iron radiator pipe that still emits a defiant hiss of actual 70-degree heat.',
    choices: [
      {
        id: 'bleed_radiator_valve',
        label: 'Crank open the rusted radiator bleed valve (+3 Progress)',
        success: {
          description:
            'A glorious plume of warm steam rolls down the clearance aisle, melting frost seals off the hallway (+3 progress) and revealing twenty-four quarters.',
          quarters: 24,
          items: [{ itemId: 'clearance_tag_roll', quantity: 1 }],
          questProgress: { questId: 'thaw_the_thermostat', amount: 3 },
        },
      },
      {
        id: 'huddle_by_radiator',
        label: 'Thaw your gloves beside the hissing steam pipe (+4 A/C Res buff)',
        success: {
          description:
            'Sensation returns to your fingertips immediately. You feel ready to stare down any basement blizzard.',
          healHp: 28,
          healMp: 20,
          buff: {
            id: 'radiator_thaw',
            name: 'Radiator Thaw',
            description: '+4 A/C Resistance, +2 All Stats',
            durationMinutes: 10,
            modifiers: {
              guts: 2,
              edge: 2,
              hustle: 2,
              resistances: { ac: 4 },
            },
          },
          questProgress: { questId: 'thaw_the_thermostat', amount: 1 },
        },
      },
      {
        id: 'salvage_clearance_racks',
        label: 'Strip clearance ribbons and frost shards from the alcove',
        success: {
          description:
            'You spool up two 90%-Off Clearance Ribbons and chip off a fresh chunk of Basement Freon Frost.',
          items: [
            { itemId: 'clearance_tag_roll', quantity: 2 },
            { itemId: 'freon_frost_shard', quantity: 1 },
          ],
        },
      },
    ],
  },

  // =========================================================================
  // ZONE 7: THE BACK-CORNER NOVELTY WING (4 Non-Combats)
  // =========================================================================
  beaded_curtain_altar: {
    id: 'beaded_curtain_altar',
    title: 'The Beaded-Curtain Shrine',
    zoneId: 'novelty_wing',
    description:
      'A glowing semicircle of magenta lava lamps hums behind a curtain of clacking plastic bamboo beads. A glass Cult Lava-Lamp Fuse pulses on a velvet turntable pedestal.',
    choices: [
      {
        id: 'pull_altar_fuse',
        label: 'Snatch the Cult Lava-Lamp Fuse and kick over the power strip (+3 Progress)',
        success: {
          description:
            'The blacklight halo sputters dark! You pocket a warm Cult Lava-Lamp Fuse and scatter three chanting cultists (+3 progress).',
          items: [{ itemId: 'lava_lamp_fuse', quantity: 1 }],
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 3 },
        },
      },
      {
        id: 'inspect_uv_shrine',
        label: 'Study the velvet pedestal symbols (Edge check)',
        statCheck: { stat: 'edge', difficulty: 20 },
        success: {
          description:
            'You decode the scribbled UV margins—notes about keeping a silver dollar warm upstairs—and pocket a Cult Lava-Lamp Fuse plus a hefty Edge insight.',
          substats: { edge: 26, guts: 8 },
          items: [{ itemId: 'lava_lamp_fuse', quantity: 1 }],
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 2 },
        },
        failure: {
          description:
            'The swirling wax gives you a mild blacklight headache, though you still yank a Cult Lava-Lamp Fuse on your way out.',
          items: [{ itemId: 'lava_lamp_fuse', quantity: 1 }],
          substats: { edge: 10 },
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 1 },
        },
      },
      {
        id: 'borrow_beaded_curtain',
        label: 'Unhook a stray Shattered Blacklight Tube & loose quarters',
        success: {
          description:
            'You salvage a crackling UV tube from the ceiling rack and scoop up 34 Quarters left as offerings.',
          quarters: 34,
          items: [{ itemId: 'fluorescent_static_tube', quantity: 1 }],
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 1 },
        },
      },
    ],
  },
  blacklight_poster_tunnel: {
    id: 'blacklight_poster_tunnel',
    title: 'The Velvet Blacklight Poster Rack',
    zoneId: 'novelty_wing',
    description:
      'Flip-frames of neon mushrooms, howling wolves, and airbrushed wizards swing back and forth like saloon doors. Somewhere inside, a fuse hums behind a poster of a skateboarding alien.',
    choices: [
      {
        id: 'flip_to_hidden_fuse',
        label: 'Flip to Poster #42 and snag the hidden Cult Lava-Lamp Fuse (+3 Progress)',
        success: {
          description:
            'Taped behind the skateboarding alien: a glowing Cult Lava-Lamp Fuse and a shortcut through the stockroom wall (+3 progress)!',
          items: [{ itemId: 'lava_lamp_fuse', quantity: 1 }],
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 3 },
        },
      },
      {
        id: 'soak_in_ironic_cool',
        label: 'Practice deadpan eye-rolls in front of the wizard poster (+4 Cringe Res buff)',
        success: {
          description:
            'You achieve Olympic-grade detachment. No amount of 1997 novelty cringe can touch you for a while.',
          healHp: 30,
          healMp: 24,
          buff: {
            id: 'velvet_detachment',
            name: 'Velvet Detachment',
            description: '+4 Cringe Resistance, +3 All Stats',
            durationMinutes: 10,
            modifiers: {
              guts: 3,
              edge: 3,
              hustle: 3,
              resistances: { cringe: 4 },
            },
          },
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 1 },
        },
      },
      {
        id: 'check_clearance_bin_z7',
        label: 'Rummage the half-off novelty bin for supplies',
        success: {
          description:
            'You pull a chilled bottle of Blacklight Jolt Concentrate and 28 Quarters from under a pile of plastic vampire fangs.',
          quarters: 28,
          items: [{ itemId: 'blacklight_jolt_concentrate', quantity: 1 }],
        },
      },
    ],
  },
  mood_ring_fortune_booth: {
    id: 'mood_ring_fortune_booth',
    title: 'The Spinner-Rack Mood Ring Oracle',
    zoneId: 'novelty_wing',
    description:
      'A squeaky countertop display of color-changing mood rings spins on its own, stopping directly on a cracked chart that reads: "VIOLET = YOU ARE BEING WATCHED FROM FLOOR 2."',
    choices: [
      {
        id: 'smash_oracle_spinner',
        label: 'Jam the spinner with a quarter and raid the fuse tray (+3 Progress)',
        success: {
          description:
            'The display stops dead and spits out a Cult Lava-Lamp Fuse plus 30 Quarters (+3 progress)!',
          quarters: 30,
          items: [{ itemId: 'lava_lamp_fuse', quantity: 1 }],
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 3 },
        },
      },
      {
        id: 'test_your_aura',
        label: 'Slip on a demo mood ring (Hustle check)',
        statCheck: { stat: 'hustle', difficulty: 20 },
        success: {
          description:
            'The ring flashes blinding Jazz-Cup Teal. You smoothly palm an Overheated Mood Ring and stride past the cult patrols.',
          substats: { hustle: 24, edge: 10 },
          items: [{ itemId: 'mood_ring_signet', quantity: 1 }],
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 2 },
        },
        failure: {
          description:
            'The ring turns murky beige ("MILDLY ANNOYED") and pinches your knuckle, though you pick up solid Hustle practice.',
          substats: { hustle: 14 },
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 1 },
        },
      },
      {
        id: 'grab_patchouli_nap',
        label: 'Catch your breath behind the lava-lamp display (+HP/MP)',
        success: {
          description:
            'You duck behind a stack of boxed plasma globes, bandage up, and regain your composure.',
          healHp: 45,
          healMp: 35,
          substats: { guts: 10, edge: 10 },
        },
      },
    ],
  },
  lava_lamp_breaker_panel: {
    id: 'lava_lamp_breaker_panel',
    title: 'The Overloaded UV Breaker Panel',
    zoneId: 'novelty_wing',
    description:
      'Sixteen daisy-chained orange extension cords snake into a humming circuit box taped over with a sign reading "DO NOT UNPLUG — RITUAL IN PROGRESS."',
    choices: [
      {
        id: 'flip_main_uv_breaker',
        label: 'Flip the main breaker and yank a Cult Lava-Lamp Fuse (+3 Progress)',
        success: {
          description:
            'Half the Novelty Wing plunges into ordinary fluorescent lighting! You pull a Cult Lava-Lamp Fuse while the cult scrambles (+3 progress).',
          items: [{ itemId: 'lava_lamp_fuse', quantity: 1 }],
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 3 },
        },
      },
      {
        id: 'repurpose_static_ballast',
        label: 'Harvest two Shattered Blacklight Tubes from the ballast tray',
        success: {
          description:
            'You safely twist out two charged UV tubes—perfect Static ammo against Cringe monsters.',
          items: [{ itemId: 'fluorescent_static_tube', quantity: 2 }],
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 1 },
        },
      },
      {
        id: 'brace_breaker_shock',
        label: 'Shoulder-check the humming cabinet shut (Guts check)',
        statCheck: { stat: 'guts', difficulty: 20 },
        success: {
          description:
            'The steel door latches with a thunderous clang, shorting out the nearby incense clouds and charging you with pure grit!',
          substats: { guts: 26, hustle: 10 },
          quarters: 32,
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 3 },
        },
        failure: {
          description:
            'A mild static zap tingles your elbow, but the door clicks halfway shut anyway.',
          substats: { guts: 12 },
          questProgress: { questId: 'banish_lava_lamp_cult', amount: 1 },
        },
      },
    ],
  },

  // =========================================================================
  // ZONE 8: SERVICE CORRIDORS & LOADING DOCK (4 Non-Combats)
  // =========================================================================
  loading_dock_bay_three: {
    id: 'loading_dock_bay_three',
    title: 'Loading Bay 3 Dispatch Desk',
    zoneId: 'service_corridors',
    description:
      'A grease-smudged metal desk sits beneath an amber rotating hazard beacon. Carbon-copy shipping slips flutter beside a warm stack of midnight Surge pallets.',
    choices: [
      {
        id: 'stamp_bill_of_lading',
        label: 'Grab a Stamped Bill of Lading and reroute the pallet queue (+3 Progress)',
        success: {
          description:
            'You stamp "RETURN TO SENDER" across the bay board, pocket a Stamped Bill of Lading, and throw the smuggling schedule into chaos (+3 progress)!',
          items: [{ itemId: 'freight_bill_lading', quantity: 1 }],
          questProgress: { questId: 'crack_contraband_ring', amount: 3 },
        },
      },
      {
        id: 'raid_forklift_warmer',
        label: 'Snag a Forklift-Warmed Sbarro Calzone off the engine hood',
        success: {
          description:
            'Still sizzling at 165 degrees! You wrap the calzone in foil and pocket 36 Quarters from the dock coin jar.',
          quarters: 36,
          items: [{ itemId: 'loading_dock_calzone', quantity: 1 }],
          questProgress: { questId: 'crack_contraband_ring', amount: 1 },
        },
      },
      {
        id: 'inspect_bay_manifest',
        label: 'Audit the freight ledger for smuggling routes (Hustle check)',
        statCheck: { stat: 'hustle', difficulty: 24 },
        success: {
          description:
            'Every third pallet was skimming off-brand cologne straight to the top floor! You seize a Stamped Bill of Lading and 48 Quarters.',
          quarters: 48,
          substats: { hustle: 28, edge: 12 },
          items: [{ itemId: 'freight_bill_lading', quantity: 1 }],
          questProgress: { questId: 'crack_contraband_ring', amount: 3 },
        },
        failure: {
          description:
            'The smudged carbon paper smears across your thumb, though you still tear off a Stamped Bill of Lading.',
          items: [{ itemId: 'freight_bill_lading', quantity: 1 }],
          substats: { hustle: 14 },
          questProgress: { questId: 'crack_contraband_ring', amount: 1 },
        },
      },
    ],
  },
  contraband_pallet_stack: {
    id: 'contraband_pallet_stack',
    title: 'The Shrink-Wrapped Surge Monolith',
    zoneId: 'service_corridors',
    description:
      'A twelve-foot tower of neon-green Surge cases hums softly in the service corridor, surrounded by leaking barrels of knockoff cologne and a Stamped Bill of Lading wedged under the strapping.',
    choices: [
      {
        id: 'slice_pallet_strapping',
        label: 'Cut the strapping, grab the Bill of Lading & tip the decoy crates (+3 Progress)',
        success: {
          description:
            'Empty decoy cartons crash across the loading ramp, blocking two rogue forklifts while you pocket a Stamped Bill of Lading (+3 progress)!',
          items: [{ itemId: 'freight_bill_lading', quantity: 1 }],
          questProgress: { questId: 'crack_contraband_ring', amount: 3 },
        },
      },
      {
        id: 'coat_with_dock_solvent',
        label: 'Mist your gear with Industrial Degreaser (+4 Grease & +3 Perfume Res buff)',
        success: {
          description:
            'Your jacket smells briefly like lemon floor polish, creating an airtight shield against loading-dock grime and cologne.',
          healHp: 35,
          healMp: 25,
          buff: {
            id: 'dock_solvent_coat',
            name: 'Cryo-Degreaser Coat',
            description: '+4 Grease Res, +3 Perfume Res, +3 All Stats',
            durationMinutes: 10,
            modifiers: {
              guts: 3,
              edge: 3,
              hustle: 3,
              resistances: { grease: 4, perfume: 3 },
            },
          },
          questProgress: { questId: 'crack_contraband_ring', amount: 1 },
        },
      },
      {
        id: 'loot_cryo_degreaser',
        label: 'Grab two Industrial Cryo-Degreaser cans from the hazard locker',
        success: {
          description:
            'You pocket two freezing degreaser cans—2x A/C damage against every Grease and Perfume foe on the dock!',
          items: [{ itemId: 'industrial_degreaser_can', quantity: 2 }],
          questProgress: { questId: 'crack_contraband_ring', amount: 1 },
        },
      },
    ],
  },
  freight_elevator_switchboard: {
    id: 'freight_elevator_switchboard',
    title: 'The Freight Elevator Call Panel',
    zoneId: 'service_corridors',
    description:
      'A heavy brass call panel labeled "FLOOR 2 — MANAGEMENT ONLY" sits bolted beside the service shaft. A Stamped Bill of Lading is clipped to the grease-stained inspection hook.',
    choices: [
      {
        id: 'jam_freight_call_button',
        label: 'Pull the Bill of Lading and lock out the contraband lift (+3 Progress)',
        success: {
          description:
            'You flip the freight lift to "INSPECTION HOLD" and pocket the Stamped Bill of Lading (+3 progress)!',
          items: [{ itemId: 'freight_bill_lading', quantity: 1 }],
          questProgress: { questId: 'crack_contraband_ring', amount: 3 },
        },
      },
      {
        id: 'rewire_dock_relay',
        label: 'Trace the elevator relay wiring (Edge check)',
        statCheck: { stat: 'edge', difficulty: 24 },
        success: {
          description:
            'You trace the live circuit all the way to the Escalator Tower shutters—massive occult static feedback! You gain sharp Edge insight and a Stamped Bill of Lading.',
          substats: { edge: 30, guts: 10 },
          items: [{ itemId: 'freight_bill_lading', quantity: 1 }],
          questProgress: { questId: 'crack_contraband_ring', amount: 2 },
        },
        failure: {
          description:
            'The relay spits harmless blue sparks, though you still swipe the Bill of Lading off the hook.',
          items: [{ itemId: 'freight_bill_lading', quantity: 1 }],
          substats: { edge: 14 },
          questProgress: { questId: 'crack_contraband_ring', amount: 1 },
        },
      },
      {
        id: 'skim_vending_dock_stash',
        label: 'Tap the break-bay Back-Alley Citrus Malt Pitcher',
        success: {
          description:
            'You rescue a full Back-Alley Citrus Malt Pitcher and 38 Quarters from the dock workers’ hidden cooler.',
          quarters: 38,
          items: [{ itemId: 'contraband_zima_pitcher', quantity: 1 }],
        },
      },
    ],
  },
  dumpster_loading_ramp: {
    id: 'dumpster_loading_ramp',
    title: 'The Cardboard Compactor Catwalk',
    zoneId: 'service_corridors',
    description:
      'High above the roaring compactor, an iron catwalk overlooks the entire loading dock. Forklifts patrol below while a raccoon lookout naps beside a stack of Stamped Bills of Lading.',
    choices: [
      {
        id: 'drop_cardboard_barricade',
        label: 'Kick a bale of flattened boxes onto the ramp & snag a Bill of Lading (+3 Progress)',
        success: {
          description:
            'A four-hundred-pound cardboard bale seals the smuggler lane! You snatch a Stamped Bill of Lading (+3 progress) and 35 Quarters.',
          quarters: 35,
          items: [{ itemId: 'freight_bill_lading', quantity: 1 }],
          questProgress: { questId: 'crack_contraband_ring', amount: 3 },
        },
      },
      {
        id: 'heft_steel_dock_plate',
        label: 'Haul a runaway pallet jack off the catwalk (Guts check)',
        statCheck: { stat: 'guts', difficulty: 24 },
        success: {
          description:
            'You deadlift the jammed jack back onto its tracks with pure mall-cop muscle, winning huge Guts gains and a Security Trauma Kit!',
          substats: { guts: 30, hustle: 10 },
          items: [{ itemId: 'security_trauma_kit', quantity: 1 }],
          questProgress: { questId: 'crack_contraband_ring', amount: 2 },
        },
        failure: {
          description:
            'The handle pinches your palm, but you still wedge the pallet jack clear of the walkway.',
          substats: { guts: 14 },
          questProgress: { questId: 'crack_contraband_ring', amount: 1 },
        },
      },
      {
        id: 'catwalk_breather',
        label: 'Take five in the quiet stairwell above Bay 3 (+HP/MP)',
        success: {
          description:
            'Away from the fryer oil and cologne fumes, you catch your breath and patch up.',
          healHp: 55,
          healMp: 40,
          substats: { guts: 10, hustle: 10 },
        },
      },
    ],
  },

  // =========================================================================
  // ZONE 9: THE ESCALATOR TOWER — 5 ELEMENTAL SECURITY SHUTTERS + ALCOVE
  // =========================================================================
  shutter_grease: {
    id: 'shutter_grease',
    title: 'Security Shutter #1: The Fryer-Oil Seal (Grease)',
    zoneId: 'escalator_tower',
    shutterElement: 'grease',
    description:
      'A corrugated steel escalator gate lacquered in bubbling Sbarro fryer grease blocks the first landing. Its thermal latch only yields to heavy Grease insulation or a blast of sub-zero degreaser.',
    choices: [
      {
        id: 'shutter_grease_res',
        label: 'Wrench the sizzling latch bare-handed (Requires +5 Grease Res)',
        requiredResistance: { element: 'grease', amount: 5 },
        success: {
          description:
            'Your Grease insulation shrugs off the scorching oil! The first steel shutter rolls up with a thunderous clatter!',
          opensShutter: 'grease',
          substats: { guts: 24, edge: 12, hustle: 12 },
          questProgress: { questId: 'climb_the_tower', amount: 3 },
        },
      },
      {
        id: 'shutter_grease_item',
        label: 'Blast the grease seal with 1x Industrial Cryo-Degreaser (Consumes item)',
        requiredItemId: 'industrial_degreaser_can',
        consumeRequiredItem: true,
        success: {
          description:
            'Freezing solvent shatters the fryer-oil crust into harmless yellow flakes! Shutter #1 ratchets open!',
          opensShutter: 'grease',
          substats: { guts: 20, edge: 14, hustle: 14 },
          questProgress: { questId: 'climb_the_tower', amount: 3 },
        },
      },
      {
        id: 'shutter_grease_inspect',
        label: 'Inspect the Grease seal & step back (Hint)',
        success: {
          description:
            'Hint: Stack +5 Grease Resistance (e.g. Hi-Vis Freight Jacket + Dented Hardhat from Novelty Surplus) OR bring 1x Industrial Cryo-Degreaser (sold at Novelty Surplus / dropped in Service Corridors).',
          substats: { guts: 8, edge: 6, hustle: 6 },
        },
      },
    ],
  },
  shutter_ac: {
    id: 'shutter_ac',
    title: 'Security Shutter #2: The Sub-Zero Freon Gate (A/C)',
    zoneId: 'escalator_tower',
    shutterElement: 'ac',
    description:
      'Rime-crusted steel slats groan under howling skylight air conditioning. Frost coats the manual crank—you need serious A/C insulation or molten pizza grease to thaw it.',
    choices: [
      {
        id: 'shutter_ac_res',
        label: 'Crank the frozen winch manually (Requires +5 A/C Res)',
        requiredResistance: { element: 'ac', amount: 5 },
        success: {
          description:
            'Bundled against the gale, you spin the frosted chain until the second security shutter snaps open!',
          opensShutter: 'ac',
          substats: { guts: 24, edge: 12, hustle: 12 },
          questProgress: { questId: 'climb_the_tower', amount: 3 },
        },
      },
      {
        id: 'shutter_ac_item',
        label: 'Pour 1x Thermos of Sbarro Grease over the frozen gears (Consumes item)',
        requiredItemId: 'grease_grenade',
        consumeRequiredItem: true,
        success: {
          description:
            'Molten pizza oil flash-melts the rime in a cloud of oregano steam! Shutter #2 rumbles upward!',
          opensShutter: 'ac',
          substats: { guts: 16, edge: 16, hustle: 16 },
          questProgress: { questId: 'climb_the_tower', amount: 3 },
        },
      },
      {
        id: 'shutter_ac_inspect',
        label: 'Inspect the A/C shutter & step back (Hint)',
        success: {
          description:
            'Hint: Stack +5 A/C Resistance (e.g. Clearance Down Parka from RadioShack & Basement Surplus) OR bring 1x Thermos of Sbarro Grease (sold at RadioShack Surplus / Tier 1 craft).',
          substats: { guts: 8, edge: 6, hustle: 6 },
        },
      },
    ],
  },
  shutter_static: {
    id: 'shutter_static',
    title: 'Security Shutter #3: The Channel-3 Faraday Grate (Static)',
    zoneId: 'escalator_tower',
    shutterElement: 'static',
    description:
      'Blue CRT arcs dance across an electrified mesh shutter wired directly into a stack of unrewound VHS decks. Only grounded Static insulation or an overloaded capacitor can trip the relay.',
    choices: [
      {
        id: 'shutter_static_res',
        label: 'Ground the relay housing and pull the release (Requires +5 Static Res)',
        requiredResistance: { element: 'static', amount: 5 },
        success: {
          description:
            'Forty thousand volts trickle harmlessly off your grounded gear as Shutter #3 unlocks!',
          opensShutter: 'static',
          substats: { guts: 12, edge: 24, hustle: 12 },
          questProgress: { questId: 'climb_the_tower', amount: 3 },
        },
      },
      {
        id: 'shutter_static_item',
        label: 'Short the relay with 1x Overcharged 9-Volt Capacitor (Consumes item)',
        requiredItemId: 'static_capacitor',
        consumeRequiredItem: true,
        success: {
          description:
            'You jam the 9-volt capacitor across the terminals—POP! The Faraday grate retracts into the ceiling!',
          opensShutter: 'static',
          substats: { guts: 14, edge: 20, hustle: 14 },
          questProgress: { questId: 'climb_the_tower', amount: 3 },
        },
      },
      {
        id: 'shutter_static_inspect',
        label: 'Inspect the Static grate & step back (Hint)',
        success: {
          description:
            'Hint: Stack +5 Static Resistance (e.g. RadioShack Headset + CRT Glass Buckler from RadioShack Surplus) OR bring 1x Overcharged 9-Volt Capacitor (sold at RadioShack Surplus).',
          substats: { guts: 6, edge: 8, hustle: 6 },
        },
      },
    ],
  },
  shutter_perfume: {
    id: 'shutter_perfume',
    title: 'Security Shutter #4: The Drakkar Mist Bulkhead (Perfume)',
    zoneId: 'escalator_tower',
    shutterElement: 'perfume',
    description:
      'A wall of pressurized department-store fragrance hisses from brass jets mounted across the fourth security gate. Your eyes water just standing ten feet back.',
    choices: [
      {
        id: 'shutter_perfume_res',
        label: 'March through the cologne fog and hit the release (Requires +5 Perfume Res)',
        requiredResistance: { element: 'perfume', amount: 5 },
        success: {
          description:
            'Not a single sneeze! You stride through the pressurized mist and crank Shutter #4 wide open!',
          opensShutter: 'perfume',
          substats: { guts: 14, edge: 14, hustle: 20 },
          questProgress: { questId: 'climb_the_tower', amount: 3 },
        },
      },
      {
        id: 'shutter_perfume_item',
        label: 'Jam the intake valve with 1x Cologne Bomb (Consumes item)',
        requiredItemId: 'cologne_bomb',
        consumeRequiredItem: true,
        success: {
          description:
            'The back-pressure pops the perfume manifold cleanly off its hinges! Shutter #4 slides open!',
          opensShutter: 'perfume',
          substats: { guts: 14, edge: 14, hustle: 20 },
          questProgress: { questId: 'climb_the_tower', amount: 3 },
        },
      },
      {
        id: 'shutter_perfume_inspect',
        label: 'Inspect the Perfume bulkhead & step back (Hint)',
        success: {
          description:
            'Hint: Stack +5 Perfume Resistance (e.g. Hi-Vis Freight Jacket + Dented Hardhat from Novelty Surplus, or Clearance Visor from Concourse Kiosk) OR bring 1x Cologne Bomb (sold at Concourse Kiosk).',
          substats: { guts: 6, edge: 6, hustle: 8 },
        },
      },
    ],
  },
  shutter_cringe: {
    id: 'shutter_cringe',
    title: 'Security Shutter #5: The Velvet-Rope Ego Barrier (Cringe)',
    zoneId: 'escalator_tower',
    shutterElement: 'cringe',
    description:
      'The top shutter glows under blacklight strobes while a looping loudspeaker boasts about an undefeated 1997 Mortal Kombat II streak. Only deadpan Cringe armor or a UV ballast burst can shut it up.',
    choices: [
      {
        id: 'shutter_cringe_res',
        label: 'No-sell the loudspeaker and smash the override button (Requires +5 Cringe Res)',
        requiredResistance: { element: 'cringe', amount: 5 },
        success: {
          description:
            'Your deadpan stare shatters the velvet rope’s aura! Shutter #5 slams open, revealing the final landing!',
          opensShutter: 'cringe',
          substats: { guts: 14, edge: 14, hustle: 20 },
          questProgress: { questId: 'climb_the_tower', amount: 3 },
        },
      },
      {
        id: 'shutter_cringe_item',
        label: 'Shatter the blacklight strobe with 1x Shattered Blacklight Tube (Consumes item)',
        requiredItemId: 'fluorescent_static_tube',
        consumeRequiredItem: true,
        success: {
          description:
            'A violet arc shorts out the smug speaker loop in mid-boast! Shutter #5 clicks cleanly open!',
          opensShutter: 'cringe',
          substats: { guts: 14, edge: 16, hustle: 18 },
          questProgress: { questId: 'climb_the_tower', amount: 3 },
        },
      },
      {
        id: 'shutter_cringe_inspect',
        label: 'Inspect the Cringe barrier & step back (Hint)',
        success: {
          description:
            'Hint: Stack +5 Cringe Resistance (e.g. Blacklight Wizard Hoodie + Velvet Beret from Novelty Surplus) OR bring 1x Shattered Blacklight Tube (sold at Novelty Surplus).',
          substats: { guts: 6, edge: 6, hustle: 8 },
        },
      },
    ],
  },
  escalator_maintenance_alcove: {
    id: 'escalator_maintenance_alcove',
    title: 'The Mezzanine Maintenance Locker',
    zoneId: 'escalator_tower',
    description:
      'Tucked beside the stalled up-escalator motor sits Ray Kowalczyk’s old steel toolbox, humming gently above the concourse floor.',
    choices: [
      {
        id: 'raid_tower_toolbox',
        label: 'Grab emergency supplies (+HP/MP + 1x Security Trauma Kit)',
        success: {
          description:
            'You patch up in the quiet alcove and pocket a fresh Security Trauma Kit plus 45 Quarters.',
          healHp: 60,
          healMp: 45,
          quarters: 45,
          items: [{ itemId: 'security_trauma_kit', quantity: 1 }],
        },
      },
      {
        id: 'tune_all_res_buff',
        label: 'Wrap up in Ray’s insulated rubber apron (+2 All Elemental Res for 12m)',
        success: {
          description:
            'Heavy maintenance rubber shields you from all five mall elements as you push higher up the tower.',
          healHp: 35,
          healMp: 30,
          buff: {
            id: 'tower_mechanic_insulation',
            name: 'Mechanic’s All-Hazard Rig',
            description: '+2 All Elemental Resistances, +3 All Stats',
            durationMinutes: 12,
            modifiers: {
              guts: 3,
              edge: 3,
              hustle: 3,
              resistances: { grease: 2, ac: 2, static: 2, perfume: 2, cringe: 2 },
            },
          },
        },
      },
      {
        id: 'study_shutter_blueprints',
        label: 'Review the 5-Shutter wiring chart (+Substats)',
        success: {
          description:
            'Every shutter yields to EITHER +5 of its element’s Resistance OR a matching shop/crafted item: Cryo-Degreaser (Grease), Sbarro Grease (A/C), 9-Volt Capacitor (Static), Cologne Bomb (Perfume), or Blacklight Tube (Cringe).',
          substats: { guts: 16, edge: 16, hustle: 16 },
        },
      },
    ],
  },
};
