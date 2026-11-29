import type { ShopDef } from './types';

export const SHOPS: Record<string, ShopDef> = {
  concourse_kiosk: {
    id: 'concourse_kiosk',
    name: 'Concourse Vending & Kiosk',
    description:
      'A flickering bank of Surge machines next to an unattended pager-and-visor kiosk. Exact change preferred; Quarters worshipped.',
    items: [
      // Starter weapons (1 per class archetype)
      { itemId: 'd_cell_maglite', price: 15 },
      { itemId: 'spiked_wallet_chain', price: 15 },
      { itemId: 'keychain_laser_pointer', price: 15 },
      // Mid-slice upgrade & armor/accessories
      { itemId: 'laminated_clipboard', price: 20 },
      { itemId: 'cursed_vhs_tape', price: 22 },
      { itemId: 'clearance_visor', price: 28 },
      { itemId: 'velour_bucket_hat', price: 26 },
      { itemId: 'security_polo', price: 25 },
      { itemId: 'oversized_band_tee', price: 25 },
      { itemId: 'shiny_kiosk_vest', price: 28 },
      { itemId: 'pleated_khakis', price: 22 },
      { itemId: 'tear_away_track_pants', price: 24 },
      { itemId: 'translucent_pager', price: 18 },
      { itemId: 'neon_slap_bracelet', price: 18 },
      { itemId: 'price_gun_repeater', price: 40 },
      // Consumables (Food / Booze / Buzz)
      { itemId: 'lukewarm_nugget_cup', price: 6 },
      { itemId: 'cold_soft_pretzel', price: 10 },
      { itemId: 'parking_lot_cooler', price: 7 },
      { itemId: 'warm_dumpster_malt', price: 11 },
      { itemId: 'kiosk_espresso_shot', price: 7 },
      { itemId: 'flat_can_of_surge', price: 10 },
      // Combat items
      { itemId: 'mall_nurse_bandage', price: 8 },
      { itemId: 'cologne_bomb', price: 14 },
      { itemId: 'icee_slush_bomb', price: 16 },
    ],
  },
  electronics_counter: {
    id: 'electronics_counter',
    name: 'RadioShack & Basement Surplus',
    description:
      'A buzzing back-wing counter stocked with leaded CRT shields, space-heater cannons, Static/A/C insulation, and high-tier breakroom rations. Opens once you unlock Video Rental.',
    unlockZoneId: 'video_rental',
    items: [
      // Zones 4-6 Equipment Upgrades
      { itemId: 'fryer_skimmer_mace', price: 54 },
      { itemId: 'crt_degaussing_wand', price: 58 },
      { itemId: 'overclocked_laser_phaser', price: 60 },
      { itemId: 'space_heater_cannon', price: 82 },
      { itemId: 'radioshack_headset', price: 48 },
      { itemId: 'clearance_fleece_beanie', price: 64 },
      { itemId: 'crt_glass_buckler', price: 52 },
      { itemId: 'arcade_strategy_guide', price: 56 },
      { itemId: 'neon_arcade_windbreaker', price: 60 },
      { itemId: 'clearance_down_parka', price: 72 },
      { itemId: 'ripstop_cargo_pants', price: 54 },
      { itemId: 'basement_thermal_pants', price: 66 },
      { itemId: 'gold_clip_pager', price: 46 },
      { itemId: 'mega_bass_walkman', price: 50 },
      // Mid/Late Consumables & Combat Items
      { itemId: 'microwave_burrito', price: 22 },
      { itemId: 'arcade_slush_cooler', price: 24 },
      { itemId: 'jolt_cola_tallboy', price: 22 },
      { itemId: 'grease_grenade', price: 22 },
      { itemId: 'static_capacitor', price: 22 },
      { itemId: 'security_trauma_kit', price: 20 },
    ],
  },
  novelty_surplus: {
    id: 'novelty_surplus',
    name: 'Novelty Back-Counter & Dock Surplus',
    description:
      'A velvet-draped liquidation counter tucked behind the beaded curtains. Stocks Tier 7–8 Cringe/Grease/Perfume gear, dock calzones, blacklight Jolt concentrate, and industrial combat gear. Opens once you unlock the Novelty Wing.',
    unlockZoneId: 'novelty_wing',
    items: [
      // Zones 7-8 Equipment
      { itemId: 'lava_lamp_flail', price: 96 },
      { itemId: 'incense_censer_chain', price: 98 },
      { itemId: 'barcode_scanner_blaster', price: 104 },
      { itemId: 'blacklight_beanie', price: 82 },
      { itemId: 'loading_dock_hardhat', price: 92 },
      { itemId: 'beaded_curtain_shawl', price: 84 },
      { itemId: 'pallet_jack_shield', price: 94 },
      { itemId: 'velvet_wizard_hoodie', price: 92 },
      { itemId: 'hi_vis_dock_jacket', price: 102 },
      { itemId: 'ultra_wide_jnco_fortress', price: 88 },
      { itemId: 'steel_toe_work_slacks', price: 98 },
      { itemId: 'mood_ring_signet', price: 74 },
      { itemId: 'freight_dock_lanyard', price: 80 },
      { itemId: 'tower_master_keycard', price: 120 },
      { itemId: 'escalator_rubber_cuff', price: 110 },
      // Late-game Consumables & Combat Items
      { itemId: 'loading_dock_calzone', price: 36 },
      { itemId: 'contraband_zima_pitcher', price: 38 },
      { itemId: 'blacklight_jolt_concentrate', price: 36 },
      { itemId: 'fluorescent_static_tube', price: 28 },
      { itemId: 'industrial_degreaser_can', price: 28 },
    ],
  },
};
