import type { ContentRegistry, PlayerClass, StarterKitDef } from './types';
import { ITEMS } from './items';
import { MALL_PERKS, SKILLS } from './skills';
import { MONSTERS } from './monsters';
import { NON_COMBATS } from './noncombats';
import { ZONES } from './zones';
import { RECIPES } from './recipes';
import { COMPANIONS } from './companions';
import { QUESTS } from './quests';
import { SHOPS } from './shops';
import { REVEAL_CONTENT } from './reveal';

export * from './types';
export { ITEMS } from './items';
export { MALL_PERKS, SKILLS } from './skills';
export { MONSTERS } from './monsters';
export { NON_COMBATS } from './noncombats';
export { ZONES } from './zones';
export { RECIPES } from './recipes';
export { COMPANIONS } from './companions';
export { QUESTS, INFO_DESK_NPC } from './quests';
export { SHOPS } from './shops';
export { REVEAL_CONTENT } from './reveal';

export const STARTER_KITS: Record<PlayerClass, StarterKitDef> = {
  security: {
    weaponId: 'plastic_flashlight',
    items: [
      { itemId: 'mall_nurse_bandage', quantity: 2 },
      { itemId: 'lukewarm_nugget_cup', quantity: 1 },
    ],
  },
  goth: {
    weaponId: 'cheap_wallet_chain',
    items: [
      { itemId: 'mall_nurse_bandage', quantity: 2 },
      { itemId: 'kiosk_espresso_shot', quantity: 1 },
    ],
  },
  hustler: {
    weaponId: 'bargain_laser_pen',
    items: [
      { itemId: 'mall_nurse_bandage', quantity: 2 },
      { itemId: 'parking_lot_cooler', quantity: 1 },
    ],
  },
};

/**
 * Single authoritative ContentRegistry for the Anchor Store Vertical Slice.
 */
export const CONTENT: ContentRegistry = {
  items: ITEMS,
  skills: SKILLS,
  mallPerks: MALL_PERKS,
  monsters: MONSTERS,
  nonCombats: NON_COMBATS,
  zones: ZONES,
  recipes: RECIPES,
  companions: COMPANIONS,
  quests: QUESTS,
  shops: SHOPS,
  starterKits: STARTER_KITS,
  reveal: REVEAL_CONTENT,
};
