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
  },
  spritzer_gauntlet: {
    id: 'spritzer_gauntlet',
    name: 'Survive the Spritzer Gauntlet',
    zoneId: 'dept_store',
    unlockLevel: 3,
    prerequisiteQuestId: 'break_sample_cartel',
    description:
      'The Department Store Ground Floor is choked with weaponized Drakkar Noir and ambush Fragrance Clerks. Push through 14 encounters to reach the Video Rental & Electronics concourse.',
    completionText:
      'Eyes watering and jacket permanently perfumed, you breach the cosmetics cordon and pry open the shutter to Video Rental & Electronics!',
    targetProgress: 14,
    unlocksZoneIds: ['video_rental'],
    rewardQuarters: 60,
    rewardItems: [{ itemId: 'frosted_tip_wig', quantity: 1 }],
  },
  rewind_cursed_tape: {
    id: 'rewind_cursed_tape',
    name: 'Rewind the Cursed Tape',
    zoneId: 'video_rental',
    unlockLevel: 4,
    prerequisiteQuestId: 'spritzer_gauntlet',
    description:
      'Channel-3 static and unrewound VHS spirits have jammed the electronic turnstiles. Clear 34 Video Rental hazards to draw out The Late-Fee Lich and unlock The Arcade.',
    completionText:
      'The cursed tape clicks cleanly to the beginning. Down the hallway, neon blacklights flicker alive inside The Arcade & Neon Carpet!',
    targetProgress: 34,
    bossMonsterId: 'late_fee_lich',
    unlocksZoneIds: ['the_arcade'],
    rewardQuarters: 75,
    rewardItems: [{ itemId: 'grease_grenade', quantity: 2 }],
  },
  beat_the_high_score: {
    id: 'beat_the_high_score',
    name: 'Beat the High Score',
    zoneId: 'the_arcade',
    unlockLevel: 5,
    prerequisiteQuestId: 'rewind_cursed_tape',
    description:
      'The reigning Arcade champion holds the freight elevator keycard to the Clearance Basement. Rack up 40 Arcade encounters to challenge A.S.S. (The High-Score Monarch).',
    completionText:
      'Your initials blaze across every CRT in the Arcade! The freight elevator bell dings, descending straight into the freezing Clearance Basement.',
    targetProgress: 40,
    bossMonsterId: 'arcade_high_score_king',
    unlocksZoneIds: ['clearance_basement'],
    rewardQuarters: 95,
    rewardItems: [{ itemId: 'static_capacitor', quantity: 2 }],
  },
  thaw_the_thermostat: {
    id: 'thaw_the_thermostat',
    name: 'Thaw the Thermostat',
    zoneId: 'clearance_basement',
    unlockLevel: 6,
    prerequisiteQuestId: 'beat_the_high_score',
    description:
      'Brad Sterling locked the Anchor Store Clearance Basement thermostat at 54°F. Brave 44 sub-zero basement encounters to confront The Lockbox Thermostat Warden and thaw the wing.',
    completionText:
      'Warm air rushes up the escalators as the Clearance Basement thaws to a cozy 72°F! You have conquered Zones 1–6 — To be continued at the Novelty Wing...',
    targetProgress: 44,
    bossMonsterId: 'thermostat_warden',
    rewardQuarters: 120,
    rewardItems: [{ itemId: 'triple_decker_mall_melt', quantity: 1 }],
  },
};
