import type { QuestDef } from './types';

/**
 * Sequential Information Desk quests for the 3 Vertical Slice zones.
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
  },
};
