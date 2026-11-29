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
};
