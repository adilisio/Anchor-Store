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
      'Warm air rushes up the escalators as the Clearance Basement thaws to a cozy 72°F! Upstairs, the chained gate to the Back-Corner Novelty Wing clicks open.',
    targetProgress: 20,
    bossMonsterId: 'thermostat_warden',
    bossRequirement: {
      requiredItemId: 'thermostat_prybar',
      requiredItemCount: 3,
      minResistance: { element: 'ac', amount: 4 },
      hint: 'Collect 3 Heated Lockbox Keys (from Basement non-combats) and equip +4 A/C Resistance to survive The Thermostat Warden.',
    },
    unlocksZoneIds: ['novelty_wing'],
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
          text: "Lower mall is thawed, six clues are in your Case File, and the security chain on the Back-Corner Novelty Wing just popped loose. Someone upstairs is still making a wish—time to push past the beaded curtains.",
        },
      ],
    },
  },
  banish_lava_lamp_cult: {
    id: 'banish_lava_lamp_cult',
    name: 'Banish the Lava Lamp Cult',
    zoneId: 'novelty_wing',
    unlockLevel: 6,
    prerequisiteQuestId: 'thaw_the_thermostat',
    description:
      'A glowing blacklight cult has barricaded the Back-Corner Novelty Wing behind beaded curtains. Clear 22 Novelty Wing hazards (non-combat shortcuts grant +3), pull 3 Cult Lava-Lamp Fuses, and pack +4 Cringe Res to unplug The Waxen Lava-Lamp Hierophant.',
    completionText:
      'The ultraviolet tubes flick off with a dramatic pop! Behind the blacklight poster wall, the heavy steel door to the Service Corridors & Loading Dock swings ajar.',
    targetProgress: 22,
    bossMonsterId: 'lava_lamp_hierophant',
    bossRequirement: {
      requiredItemId: 'lava_lamp_fuse',
      requiredItemCount: 3,
      minResistance: { element: 'cringe', amount: 4 },
      hint: 'Collect 3 Cult Lava-Lamp Fuses (from Novelty Wing non-combats) and equip +4 Cringe Resistance to face The Waxen Lava-Lamp Hierophant.',
    },
    unlocksZoneIds: ['service_corridors'],
    rewardQuarters: 145,
    rewardItems: [{ itemId: 'fluorescent_static_tube', quantity: 2 }],
    clue: {
      itemId: 'clue_blacklight_receipt',
      title: 'Clue #7: UV-Stamped Novelty Receipt',
      summary:
        'A blacklight-reactive receipt for twelve purple lava lamps and a velvet chair cushion, pressed with a silver-dollar seal reading "HOLD FOR UPPER MANAGEMENT — OCT 17, 1997".',
    },
    story: {
      npcName: 'Mitch Callahan',
      npcRole: "Back-Corner Novelty Stock Boy (Age 19)",
      problemSummary:
        'Locked in the poster-tube supply closet while sentient JNCOs and a glowing Lava-Lamp Hierophant turned his store into a blacklight shrine.',
      offerLines: [
        {
          speaker: 'Marlene Novak',
          text: "The chain on the Back-Corner Novelty Wing finally snapped, and Mitch Callahan just slid an SOS note under the shutter on a glow-in-the-dark alien postcard.",
        },
        {
          speaker: 'Mitch Callahan',
          text: "Dude, my 60-inch jeans display stood up and started chanting! Some giant glowing lava lamp is floating behind the beaded curtain, and the Nag Champa fog is so thick I can't find the breaker box!",
        },
        {
          speaker: 'Marlene Novak',
          text: "Clear eighteen hazards in the Novelty Wing, yank three Cult Lava-Lamp Fuses from their altars, and wear +4 Cringe Resistance so the blacklight banter doesn't melt your brain. Forms first, panic later.",
        },
      ],
      turnInLines: [
        {
          speaker: 'Mitch Callahan',
          text: "Whoa—the wax cooled right down! Thanks for saving my shift, seriously. Hey, the Hierophant was clutching this weird UV receipt: twelve lava lamps and a velvet chair pad, stamped with a silver-dollar impression for Upper Management.",
        },
        {
          speaker: 'Marlene Novak',
          text: "A silver-dollar impression on a night-of-the-17th receipt. That's Clue #7. And the steel hatch behind the poster wall leads straight into the Service Corridors & Loading Dock.",
        },
      ],
    },
  },
  crack_contraband_ring: {
    id: 'crack_contraband_ring',
    name: 'Crack the Contraband Ring',
    zoneId: 'service_corridors',
    unlockLevel: 8,
    prerequisiteQuestId: 'banish_lava_lamp_cult',
    description:
      'Rogue forklifts and bootleg cologne smugglers are running midnight Surge pallets up the freight shaft to Management. Clear 22 Service Corridor hazards (non-combat shortcuts grant +3), gather 3 Stamped Bills of Lading, and brace with +4 Grease Res to dethrone The Loading-Dock Pallet King.',
    completionText:
      'The contraband ring collapses in a landslide of cardboard! Beyond Bay 3, the heavy iron gate at the base of the Escalator Tower groans open.',
    targetProgress: 22,
    bossMonsterId: 'dockmaster_pallet_king',
    bossRequirement: {
      requiredItemId: 'freight_bill_lading',
      requiredItemCount: 3,
      minResistance: { element: 'grease', amount: 4 },
      hint: 'Collect 3 Stamped Bills of Lading (from Service Corridor non-combats) and equip +4 Grease Resistance to confront The Loading-Dock Pallet King.',
    },
    unlocksZoneIds: ['escalator_tower'],
    rewardQuarters: 175,
    rewardItems: [{ itemId: 'industrial_degreaser_can', quantity: 2 }],
    clue: {
      itemId: 'clue_freight_manifest',
      title: 'Clue #8: Midnight Surge Freight Manifest',
      summary:
        'A carbon-copy receiving manifest timed 11:58 PM on Oct 17, 1997: 48 cases of Surge, 3 CRT monitors, and a lockbox override hauled straight up to the Locked Management Office.',
    },
    story: {
      npcName: 'Gloria Vance',
      npcRole: 'Loading-Dock Receiving Clerk',
      problemSummary:
        'Pinned inside the Bay 3 dispatch booth by unmanned forklifts and cologne smugglers hauling unauthorized midnight Surge shipments upstairs.',
      offerLines: [
        {
          speaker: 'Marlene Novak',
          text: "Behind the Novelty Wing sit the Service Corridors and Loading Dock. Gloria Vance has been barricaded inside the receiving booth since the forklifts unionized on their own.",
        },
        {
          speaker: 'Gloria Vance',
          text: "The Pallet King swiped my master clipboard! His crew has been running shrink-wrapped towers of Surge straight to the top floor on an endless loop since Friday night, and the cologne smugglers are choking out Bay 3!",
        },
        {
          speaker: 'Marlene Novak',
          text: "Clear twenty-two corridor hazards, recover three Stamped Bills of Lading, and pack +4 Grease Resistance before taking on the Pallet King. Whatever's at the top of the Escalator Tower runs on that freight line.",
        },
      ],
      turnInLines: [
        {
          speaker: 'Gloria Vance',
          text: "My dock is finally quiet! Here—the Pallet King dropped the original 11:58 PM manifest. Forty-eight cases of Surge, three Trinitron monitors, and a master shutter override—all signed 'MANAGEMENT: DO NOT PAGE AFTER MIDNIGHT.'",
        },
        {
          speaker: 'Marlene Novak',
          text: "Eight wings cleared, eight clues in your Case File—and the base gate of the Escalator Tower just unlocked. Time to climb.",
        },
      ],
    },
  },
  climb_the_tower: {
    id: 'climb_the_tower',
    name: 'Climb the Tower',
    zoneId: 'escalator_tower',
    unlockLevel: 9,
    prerequisiteQuestId: 'crack_contraband_ring',
    description:
      'Five elemental Security Shutters—Grease, A/C, Static, Perfume, and Cringe—seal the Escalator Tower. Open all 5 shutters using +5 matching elemental Resistance or a counter-item from earlier wings/shops to reach the Locked Management Office.',
    completionText:
      'All five Security Shutters lock open with a synchronized hydraulic clang! At the top of the motionless escalator stands the mahogany door of the Locked Management Office.',
    targetProgress: 15,
    requiresAllShutters: true,
    unlocksZoneIds: ['management_office'],
    rewardQuarters: 220,
    rewardItems: [{ itemId: 'security_trauma_kit', quantity: 3 }],
    clue: {
      itemId: 'clue_engraved_coin_case',
      title: 'Clue #9: Engraved Velvet Silver-Dollar Case',
      summary:
        'Pulled from the fifth shutter control box: an empty navy-velvet case embossed "TO B.S. — OCT 17, 1997 — UNDEFEATED MK II CHAMP." Every piece of the Case File now points straight behind the Management Office door.',
    },
    story: {
      npcName: 'Ray Kowalczyk',
      npcRole: 'Retired Mall Escalator Mechanic',
      problemSummary:
        'Stuck on the mezzanine catwalk since the five elemental Security Shutters slammed down and welded his favorite brass escalator motionless.',
      offerLines: [
        {
          speaker: 'Marlene Novak',
          text: "You made it to the Escalator Tower. Ray Kowalczyk has been camping on the mezzanine landing since all five elemental Security Shutters dropped on October 17th.",
        },
        {
          speaker: 'Ray Kowalczyk',
          text: "Whoever hijacked Management rigged each shutter to a different mall hazard—Grease, A/C, Static, Perfume, and Cringe! Pack +5 Resistance for each element, or bring a matching counter-item from the shops below: Cryo-Degreaser, Sbarro Grease, 9-Volt Capacitor, Cologne Bomb, or a Blacklight Tube.",
        },
        {
          speaker: 'Marlene Novak',
          text: "Trip all five shutters and the top-floor Management Office opens. Keep your Case File handy—I have a very strong suspicion I know whose initials are waiting upstairs.",
        },
      ],
      turnInLines: [
        {
          speaker: 'Ray Kowalczyk',
          text: "All five shutters clear! Listen to that old Otis motor sigh—she's ready to roll the second this curse breaks! Hey, this velvet coin box fell out of the fifth relay: embossed 'TO B.S. — OCT 17, 1997 — UNDEFEATED MK II CHAMP.'",
        },
        {
          speaker: 'Marlene Novak',
          text: "...'B.S.' Frosted tips, puka shells, forty-eight cases of Surge, and an undefeated MK II streak. Oh, I know EXACTLY who is sitting behind that door. Stock up before you walk in—I'm right behind you.",
        },
      ],
    },
  },
  dethrone_the_wisher: {
    id: 'dethrone_the_wisher',
    name: 'Dethrone the Wisher',
    zoneId: 'management_office',
    unlockLevel: 10,
    prerequisiteQuestId: 'climb_the_tower',
    description:
      'All five Escalator Tower shutters stand open. Step through the mahogany door of the Locked Management Office, confront the Wisher, and break the cursed silver dollar so Friday, October 17, 1997 can finally end.',
    completionText:
      'The cursed silver dollar shatters across the security desk! Across Anchor Store, the digital clocks click forward and the overhead PA crackles to life.',
    targetProgress: 0,
    bossMonsterId: 'the_wisher_boss',
    rewardQuarters: 500,
    story: {
      npcName: 'Marlene Novak & Every Mall Shopper',
      npcRole: 'Everyone Trapped in Eternal 1997',
      problemSummary:
        'The mahogany door to Upper Management is unlocked—only the Wisher and his cursed silver dollar still stand between the mall and closing time.',
      offerLines: [
        {
          speaker: 'Marlene Novak',
          text: "The Escalator Tower is open all the way to the top landing. Beyond that mahogany door sits Management—and whoever's been keeping us locked at 8:47 PM.",
        },
        {
          speaker: 'Marlene Novak',
          text: 'Check your gear, pack Trauma Kits and elemental items, and bring your strongest skills. Once that door latches behind you, there is no running away.',
        },
        {
          speaker: 'Marlene Novak',
          text: 'Step into the Locked Management Office when you are ready. Forms first, panic later.',
        },
      ],
      turnInLines: [
        {
          speaker: 'Marlene Novak',
          text: 'You did it. The clock just ticked past 8:48 PM, the welded shutters are rolling up, and every single form on my clipboard is officially closed.',
        },
      ],
    },
  },
};
