import type { ZoneDef } from './types';

export const ZONES: Record<string, ZoneDef> = {
  wishing_fountain: {
    id: 'wishing_fountain',
    name: 'The Wishing Fountain',
    level: 1,
    dominantElement: 'neutral',
    description:
      'The tiled heart of the concourse where someone’s cursed silver dollar froze Friday, October 17, 1997 in place. Chlorine mist, pennies, and territorial pigeons.',
    unlockedByDefault: true,
    baseNonCombatRate: 15,
    monsterIds: [
      'feral_pigeon_mob',
      'coin_fishing_toddler',
      'soggy_penny_elemental',
    ],
    nonCombatIds: [
      'coin_fountain_standoff',
      'janitor_mop_closet',
      'pigeon_bench_summit',
      'payphone_bank_buzz',
    ],
    questId: 'clear_the_drain',
  },
  food_court: {
    id: 'food_court',
    name: 'The Food Court',
    level: 2,
    dominantElement: 'grease',
    description:
      'A neon-lit colosseum of fiberglass booths, sizzling Sbarro lamps, and aproned enforcers patrolling for anyone who declines a toothpick.',
    unlockedByDefault: false,
    baseNonCombatRate: 15,
    monsterIds: [
      'toothpick_ambusher',
      'sbarro_oil_slime',
      'rogue_pretzel_roller',
    ],
    bossMonsterId: 'sample_cartel_don',
    nonCombatIds: [
      'free_sample_ambush',
      'sbarro_heat_lamp',
      'orange_julius_blender',
      'food_court_tray_carousel',
    ],
    questId: 'break_sample_cartel',
  },
  dept_store: {
    id: 'dept_store',
    name: 'Department Store Ground Floor',
    level: 3,
    dominantElement: 'perfume',
    description:
      'An endless marble labyrinth of cosmetics islands, rotating sweater racks, and aerosolized Drakkar Noir thick enough to chew.',
    unlockedByDefault: false,
    baseNonCombatRate: 15,
    monsterIds: [
      'drakkar_noir_phantom',
      'mannequin_mimic',
      'aggressive_fragrance_clerk',
    ],
    nonCombatIds: [
      'drakkar_noir_fogbank',
      'clearance_rack_labyrinth',
      'lost_and_found_bin',
      'escalator_landing_rope',
    ],
    questId: 'spritzer_gauntlet',
  },
  video_rental: {
    id: 'video_rental',
    name: 'Video Rental & Electronics',
    level: 4,
    dominantElement: 'static',
    description:
      'Rows of glowing CRT demo walls, miles of unrewound VHS cassettes, and RadioShack aisles crackling with channel-3 static.',
    unlockedByDefault: false,
    baseNonCombatRate: 15,
    monsterIds: [
      'unrewound_vhs_wraith',
      'crt_snow_golem',
      'radioshack_battery_hoarder',
    ],
    bossMonsterId: 'late_fee_lich',
    nonCombatIds: [
      'new_release_wall',
      'radioshack_demo_table',
      'be_kind_rewind_drop',
      'demo_vcr_endcap',
    ],
    questId: 'rewind_cursed_tape',
  },
  the_arcade: {
    id: 'the_arcade',
    name: 'The Arcade & Neon Carpet',
    level: 5,
    dominantElement: 'cringe',
    description:
      'Blacklight geometric carpet, pounding Mortal Kombat II attract screens, sticky joysticks, and a suspiciously propped-open Service Corridor door.',
    unlockedByDefault: false,
    baseNonCombatRate: 15,
    monsterIds: [
      'sticky_joystick_lurker',
      'token_goblin',
      'laser_tag_tryhard',
    ],
    bossMonsterId: 'arcade_high_score_king',
    nonCombatIds: [
      'propped_service_door',
      'claw_machine_rigged',
      'skee_ball_showdown',
      'mk2_high_score_cabinet',
      'prize_counter_glass',
    ],
    questId: 'beat_the_high_score',
  },
  clearance_basement: {
    id: 'clearance_basement',
    name: 'Anchor Store Clearance Basement',
    level: 6,
    dominantElement: 'ac',
    description:
      'A sub-zero cavernous stockroom beneath the main anchor store where forgotten holiday animatronics and roaring A/C vents guard the master thermostat.',
    unlockedByDefault: false,
    baseNonCombatRate: 15,
    monsterIds: [
      'blasting_vent_specter',
      'animatronic_mall_santa',
      'frostbitten_stock_clerk',
    ],
    bossMonsterId: 'thermostat_warden',
    nonCombatIds: [
      'walk_in_stockroom',
      'holiday_storage_aisle',
      'frosty_surge_stash',
      'mannequin_boiler_alcove',
    ],
    questId: 'thaw_the_thermostat',
  },
};
