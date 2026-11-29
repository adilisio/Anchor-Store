import type { ContentRegistry } from './types';
import { ITEMS } from './items';
import { SKILLS } from './skills';
import { MONSTERS } from './monsters';
import { NON_COMBATS } from './noncombats';
import { ZONES } from './zones';
import { RECIPES } from './recipes';
import { COMPANIONS } from './companions';
import { QUESTS } from './quests';
import { SHOPS } from './shops';

export * from './types';
export { ITEMS } from './items';
export { SKILLS } from './skills';
export { MONSTERS } from './monsters';
export { NON_COMBATS } from './noncombats';
export { ZONES } from './zones';
export { RECIPES } from './recipes';
export { COMPANIONS } from './companions';
export { QUESTS } from './quests';
export { SHOPS } from './shops';

/**
 * Single authoritative ContentRegistry for the Anchor Store Vertical Slice.
 */
export const CONTENT: ContentRegistry = {
  items: ITEMS,
  skills: SKILLS,
  monsters: MONSTERS,
  nonCombats: NON_COMBATS,
  zones: ZONES,
  recipes: RECIPES,
  companions: COMPANIONS,
  quests: QUESTS,
  shops: SHOPS,
};
