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
};
