import type { InfoDeskNpcDef, QuestDef } from './types';

export const INFO_DESK_NPC: InfoDeskNpcDef = {
  id: 'marlene_novak',
  name: 'Marlene Novak',
  nameTag: 'MARLENE — INFO DESK (EST. 1991)',
  catchphrase: 'Forms first, panic later.',
  greeting:
    "No, the parking-lot shutters won't budge. Yes, the clock is still stuck at 8:47 PM on Friday, October 17, 1997. Forms first, panic later.",
  throughline:
    "You're locked in here with the rest of us, shopper. Every jammed wing you clear weakens whoever made the wish—and brings closing time and the exit one step closer.",
};

/**
 * Sequential Information Desk quests for Zones 1-6.
 */
export const QUESTS: Record<string, QuestDef> = {
  clear_the_drain: {
    id: 'clear_the_drain',
    name: 'Clear the Drain',
    zoneId: 'wishing_fountain',
    unlockLevel: 1,
    description:
      'The Wishing Fountain drain is clogged with cursed pennies, soggy arcade tickets, and territorial toddlers. Clear out 6 fountain hazards so Maintenance can unlock the Food Court security shutter.',
    completionText:
      'The Wishing Fountain gulps loudly and drops three inches. Across the concourse, the Food Court shutter rattles upward.',
    targetProgress: 6,
    unlocksZoneIds: ['food_court'],
    unlocksCompanionId: 'feral_mall_pigeon',
    rewardQuarters: 20,
    rewardItems: [{ itemId: 'mall_nurse_bandage', quantity: 2 }],
    clue: {
      itemId: 'clue_frosted_hair_gel',
      title: 'Clue #1: Frosted-Tip Hair Gel',
      summary:
        'Pulled from the Wishing Fountain drain: waterproof 1997 styling gel with bleached strands. Whoever made the wish stood right over this grate.',
    },
    story: {
      npcName: 'Toby Alvarez (Age 9)',
      npcRole: 'Stranded Fountain Bench Kid',
      problemSummary:
        "Been waiting on the fountain rim since 7:45 PM for his mom's minivan while toddlers stole his sneakers into the overflowing drain.",
      offerLines: [
        {
          speaker: 'Marlene Novak',
          text: "Welcome to Friday night forever. You're stuck in Anchor Store too—and until we break the shutters back open, nobody goes home. Forms first, panic later.",
        },
        {
          speaker: 'Marlene Novak',
          text: "Start at the Wishing Fountain. Little Toby Alvarez has been sitting on that tiled rim since 7:45 PM because the overflowing grate swallowed both his light-up sneakers.",
        },
        {
          speaker: 'Toby Alvarez',
          text: "My mom said she'd pull the Windstar right up to the Sears doors! Could you please get the toddlers and pigeons away from the drain?",
        },
      ],
      turnInLines: [
        {
          speaker: 'Toby Alvarez',
          text: "Whoa—the water went down and my sneakers popped right back up! One of the heels still blinks! Hey, this gross blue hair-gel clump came up with them.",
        },
        {
          speaker: 'Marlene Novak',
          text: "Toby's safely on the dry bench by the open Food Court gate. I'm logging that frosted-tip hair gel in your Case File—whoever made the wish leaned right over that fountain.",
        },
      ],
    },
  },
  break_sample_cartel: {
    id: 'break_sample_cartel',
    name: 'Break the Sample Cartel',
    zoneId: 'food_court',
    unlockLevel: 2,
    prerequisiteQuestId: 'clear_the_drain',
    description:
      'An organized syndicate of lukewarm bourbon-chicken vendors has seized the Food Court. Disrupt 10 Cartel operations to draw out The Sample Cartel Don and pry open the Department Store gates.',
    completionText:
      'With The Sample Cartel Don dethroned, the neon Food Court falls blissfully quiet—just smooth jazz and the newly unlocked doors to the Department Store.',
    targetProgress: 10,
    bossMonsterId: 'sample_cartel_don',
    unlocksZoneIds: ['dept_store'],
    rewardQuarters: 35,
    rewardItems: [{ itemId: 'icee_slush_bomb', quantity: 2 }],
    clue: {
      itemId: 'clue_cracked_puka_shell',
      title: 'Clue #2: Cracked Puka Shell',
      summary:
        'Found under the Sample Cartel Don’s warming tray: a glossy white shell snapped off a triple-strand necklace right before closing time froze.',
    },
    story: {
      npcName: 'Denise Kowalski',
      npcRole: 'Overtime Food Court Counter Crew',
      problemSummary:
        'Her Friday closing shift has lasted 4,000 hours because the Sample Cartel Don refuses to let anyone wipe down the steam table.',
      offerLines: [
        {
          speaker: 'Marlene Novak',
          text: "Good news: the Food Court shutter is up. Bad news: Denise Kowalski has been flipping lukewarm bourbon chicken on the same Friday shift for roughly eleven months.",
        },
        {
          speaker: 'Denise Kowalski',
          text: "My feet feel like folded Sbarro boxes. The Sample Cartel Don won't let us turn off the heat lamps until someone knocks that chrome tray out of his hands.",
        },
        {
          speaker: 'Marlene Novak',
          text: 'Disrupt ten Cartel runs, bring down the Don, and get Denise off the clock. Forms first, panic later.',
        },
      ],
      turnInLines: [
        {
          speaker: 'Denise Kowalski',
          text: "The heat lamps are OFF. I'm sitting in Booth 4 with an iced water and nobody is getting a toothpick until Tuesday. Found this cracked puka shell under the Don's tray—dropped right before the locks fell.",
        },
        {
          speaker: 'Marlene Novak',
          text: 'Shift change recorded, Department Store gates unlocked, and Clue #2 stapled into your Case File. Keep pulling the thread.',
        },
      ],
    },
  },
  spritzer_gauntlet: {
    id: 'spritzer_gauntlet',
    name: 'Survive the Spritzer Gauntlet',
    zoneId: 'dept_store',
    unlockLevel: 3,
    prerequisiteQuestId: 'break_sample_cartel',
    description:
      'The Department Store Ground Floor is choked with weaponized Drakkar Noir and ambush Fragrance Clerks. Push through 12 encounters to reach the Video Rental & Electronics concourse.',
    completionText:
      'Eyes watering and jacket permanently perfumed, you breach the cosmetics cordon and pry open the shutter to Video Rental & Electronics!',
    targetProgress: 12,
    unlocksZoneIds: ['video_rental'],
    rewardQuarters: 60,
    rewardItems: [{ itemId: 'frosted_tip_wig', quantity: 1 }],
    clue: {
      itemId: 'clue_lost_jacket',
      title: 'Clue #3: Lost-and-Found Jacket (Age: 22)',
      summary:
        'A neon windbreaker left behind at Customer Service holds a smudged 1997 receipt listing the owner’s age as 22, with the name dissolved in cologne.',
    },
    story: {
      npcName: 'Arthur Pendelton',
      npcRole: 'Menswear Folded-Sweater Lead',
      problemSummary:
        'Barricaded behind an island of pleated khakis since rogue cosmetics clerks turned the ground floor into an unbreathable Drakkar Noir fogbank.',
      offerLines: [
        {
          speaker: 'Marlene Novak',
          text: "Next ticket on my clipboard: Department Store Ground Floor. Arthur Pendelton from Menswear just slid a cough-drop plea under the shutter.",
        },
        {
          speaker: 'Arthur Pendelton',
          text: "I've been breathing 40% Cool Water mist since October 17th! Every time I leave the sweater fortress, two Fragrance Clerks double-spritz my cardigan!",
        },
        {
          speaker: 'Marlene Novak',
          text: 'Clear a lane through twelve gauntlet encounters so Arthur can breathe—and crack open the Video Rental concourse beyond.',
        },
      ],
      turnInLines: [
        {
          speaker: 'Arthur Pendelton',
          text: "Fresh, unscented mall air! Bless you. Before I forget, someone sprinted past Customer Service right as the clocks froze and ditched this neon windbreaker—receipt inside says Age: 22, name washed clean off.",
        },
        {
          speaker: 'Marlene Novak',
          text: 'A 22-year-old with frosted tips and puka shells. Picture is getting clearer—still no name. Video Rental is open.',
        },
      ],
    },
  },
  rewind_cursed_tape: {
    id: 'rewind_cursed_tape',
    name: 'Rewind the Cursed Tape',
    zoneId: 'video_rental',
    unlockLevel: 4,
    prerequisiteQuestId: 'spritzer_gauntlet',
    description:
      'Channel-3 static and unrewound VHS spirits have jammed the electronic turnstiles. Clear 15 Video Rental hazards (non-combat shortcuts grant +3), collect 3 Rewind Override Tapes, and equip +2 Static Res to confront The Late-Fee Lich.',
    completionText:
      'The cursed tape clicks cleanly to the beginning. Down the hallway, neon blacklights flicker alive inside The Arcade & Neon Carpet!',
    targetProgress: 15,
    bossMonsterId: 'late_fee_lich',
    bossRequirement: {
      requiredItemId: 'rewind_override_key',
      requiredItemCount: 3,
      minResistance: { element: 'static', amount: 2 },
      hint: 'Collect 3 Rewind Override Tapes (from Video Rental non-combats) and equip +2 Static Resistance to face The Late-Fee Lich.',
    },
    unlocksZoneIds: ['the_arcade'],
    rewardQuarters: 75,
    rewardItems: [{ itemId: 'grease_grenade', quantity: 2 }],
    clue: {
      itemId: 'clue_security_monitor_still',
      title: 'Clue #4: Upstairs Security Monitor Feed',
      summary:
        'A static-washed frame from the unrewound tape shows a bank of live security monitors glowing inside the Locked Management Office upstairs.',
    },
    story: {
      npcName: 'Devon Morales',
      npcRole: 'Night-Shift Video Rental Clerk',
      problemSummary:
        'Trapped behind the rewinder counter while his dot-matrix late-fee ledger compounds past $∞.50 and Channel-3 wraiths haunt the aisles.',
      offerLines: [
        {
          speaker: 'Marlene Novak',
          text: "Video Rental & Electronics is humming loud enough to scramble my pager. Devon Morales has been pinned behind the drop-box since the Late-Fee Lich took over.",
        },
        {
          speaker: 'Devon Morales',
          text: "The dot-matrix printer won't stop screaming! Someone's overdue balance hit infinity dollars and fifty cents, and the unrewound cassettes are biting people!",
        },
        {
          speaker: 'Marlene Novak',
          text: 'Clear fifteen hazards, pull three Rewind Override Tapes from the aisles, and wear +2 Static Resistance before stepping to the Lich. Forms first, panic later.',
        },
      ],
      turnInLines: [
        {
          speaker: 'Devon Morales',
          text: "He stamped 'WAIVED' and popped like a dead Trinitron! I'm finally ripping the paper out of that printer. Wait—I snapped this Polaroid off Tape #17 before it cleared. That's the upstairs security booth... someone's watching the whole mall.",
        },
        {
          speaker: 'Marlene Novak',
          text: "The Locked Management Office. I wondered why the up-escalator died first. Arcade doors are unlocked—keep moving.",
        },
      ],
    },
  },
  beat_the_high_score: {
    id: 'beat_the_high_score',
    name: 'Beat the High Score',
    zoneId: 'the_arcade',
    unlockLevel: 5,
    prerequisiteQuestId: 'rewind_cursed_tape',
    description:
      'The reigning Arcade champion holds the freight elevator keycard to the Clearance Basement. Clear 18 Arcade hazards (non-combat shortcuts grant +3), gather 3 Golden VIP Tokens, and pack +2 Cringe Res to challenge A.S.S.',
    completionText:
      'Your initials blaze across every CRT in the Arcade! The freight elevator bell dings, descending straight into the freezing Clearance Basement.',
    targetProgress: 18,
    bossMonsterId: 'arcade_high_score_king',
    bossRequirement: {
      requiredItemId: 'vip_arcade_token',
      requiredItemCount: 3,
      minResistance: { element: 'cringe', amount: 2 },
      hint: 'Collect 3 Golden VIP Tokens (from Arcade non-combats) and equip +2 Cringe Resistance to challenge A.S.S.',
    },
    unlocksZoneIds: ['clearance_basement'],
    rewardQuarters: 95,
    rewardItems: [{ itemId: 'static_capacitor', quantity: 2 }],
    clue: {
      itemId: 'clue_scratched_mk2_rubbing',
      title: 'Clue #5: Scratched-Out 9,999,999 MK II Score',
      summary:
        'Even A.S.S. couldn’t beat the Mortal Kombat II top score of 9,999,999—and the Wisher keyed all three initials off the CRT glass before retreating upstairs.',
    },
    story: {
      npcName: 'Keiko Tanaka',
      npcRole: 'Teenage Arcade Prize-Booth Attendant',
      problemSummary:
        'Locked inside the plexiglass prize cage while A.S.S. hogs every cabinet and refuses to hand over the freight elevator keycard.',
      offerLines: [
        {
          speaker: 'Marlene Novak',
          text: "Next stop: The Arcade. Keiko Tanaka has been trapped inside the prize booth listening to the same Mortal Kombat II attract screen ten thousand times.",
        },
        {
          speaker: 'Keiko Tanaka',
          text: "This guy calling himself A.S.S. took the freight keycard and won't leave unless someone beats his streak! Please—if I hear 'TOASTY!' one more time I'm climbing into the claw machine.",
        },
        {
          speaker: 'Marlene Novak',
          text: 'Clear eighteen arcade hazards, grab three Golden VIP Tokens, and pack +2 Cringe Resistance so his bragging bounces right off you.',
        },
      ],
      turnInLines: [
        {
          speaker: 'Keiko Tanaka',
          text: "You actually wiped his initials off the cabinet! I'm free—and the freight elevator to the Basement is open! Here, I made a pencil rubbing of the one score even A.S.S. couldn't beat: 9,999,999, initials keyed clean out of the glass.",
        },
        {
          speaker: 'Marlene Novak',
          text: "Whoever made the wish was a regular right here in the Arcade. Filing Clue #5. Bring a coat for the Basement.",
        },
      ],
    },
  },
  thaw_the_thermostat: {
    id: 'thaw_the_thermostat',
    name: 'Thaw the Thermostat',
    zoneId: 'clearance_basement',
    unlockLevel: 6,
    prerequisiteQuestId: 'beat_the_high_score',
    description:
      'Management locked the Anchor Store Clearance Basement thermostat at 54°F. Brave 20 basement hazards (non-combat shortcuts grant +3), secure 3 Heated Lockbox Keys, and bundle up to +4 A/C Res to face The Lockbox Thermostat Warden.',
    completionText:
      'Warm air rushes up the escalators as the Clearance Basement thaws to a cozy 72°F! Someone upstairs is still making a wish — To be continued at the Novelty Wing...',
    targetProgress: 20,
    bossMonsterId: 'thermostat_warden',
    bossRequirement: {
      requiredItemId: 'thermostat_prybar',
      requiredItemCount: 3,
      minResistance: { element: 'ac', amount: 4 },
      hint: 'Collect 3 Heated Lockbox Keys (from Basement non-combats) and equip +4 A/C Resistance to survive The Thermostat Warden.',
    },
    rewardQuarters: 120,
    rewardItems: [{ itemId: 'triple_decker_mall_melt', quantity: 1 }],
    clue: {
      itemId: 'clue_frosty_surge_can',
      title: 'Clue #6: Frost-Rimmed Surge Can',
      summary:
        'Left right atop the master thermostat lockbox: an empty neon-green Surge can still cold from fresh handprints. Someone upstairs is still making a wish.',
    },
    story: {
      npcName: 'Carlotta Reyes',
      npcRole: 'Basement Stockroom Supervisor',
      problemSummary:
        'Shivering under three clearance wool ponchos at 54°F while unplugged holiday animatronics guard the tamper-proof master thermostat.',
      offerLines: [
        {
          speaker: 'Marlene Novak',
          text: "Final wing on the lower level: the Clearance Basement. Management bolted the master thermostat at 54 degrees, and Carlotta Reyes is slowly becoming an autumn mannequin.",
        },
        {
          speaker: 'Carlotta Reyes',
          text: "My clipboard froze to my mittens! That galvanized Thermostat Warden won't let anyone near the dial, and the storage Santas won't stop clicking 'HO... HO... HO...'",
        },
        {
          speaker: 'Marlene Novak',
          text: 'Clear twenty basement hazards, secure three Heated Lockbox Keys, and bundle up to +4 A/C Resistance. Break that lockbox and we shake the whole mall awake.',
        },
      ],
      turnInLines: [
        {
          speaker: 'Carlotta Reyes',
          text: "Seventy-two glorious degrees! My fingers are thawing out already! Look what was sitting right on top of the lockbox—an empty Surge can with fresh handprints. Whoever locked us in came down here not long ago.",
        },
        {
          speaker: 'Marlene Novak',
          text: "Six wings cleared, six people breathing easier, and six clues in your Case File. The lower mall is ours again—but listen to that escalator hum. Someone upstairs is still making a wish.",
        },
      ],
    },
  },
};
