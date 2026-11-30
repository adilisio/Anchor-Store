import type { EquipableItemSlot, ItemDef } from '../../content/types';
import { PALETTE } from './svgDefs';

/**
 * Small felt-tip item glyphs for Inventory / Shop rows and the 8 equipment slots.
 * One glyph per item type (gear slot, Food/Booze/Buzz track, combat, ingredient, quest),
 * drawn on a 32x32 canvas in the GDD palette. No wobble filter: at 28px the
 * displacement smears the line work.
 */
export type ItemIconKind =
  | EquipableItemSlot
  | 'food'
  | 'booze'
  | 'buzz'
  | 'combat'
  | 'ingredient'
  | 'quest';

const { ink, paper, teal, magenta, yellow } = PALETTE;
const S = `stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"`;

const GLYPHS: Record<ItemIconKind, string> = {
  hat: `
    <path d="M6 21 Q16 17 26 21" fill="none" ${S} />
    <path d="M9 20 Q9 9 16 9 Q23 9 23 20 Z" fill="${teal}" ${S} />
    <path d="M4 22 Q16 26 28 22" fill="none" ${S} />`,
  weapon: `
    <rect x="5" y="13" width="17" height="7" rx="2" fill="${ink}" ${S} />
    <path d="M22 12 L26 10 L26 23 L22 21 Z" fill="${paper}" ${S} />
    <path d="M27 13 L30 12 M27 16.5 L31 16.5 M27 20 L30 21" stroke="${yellow}" stroke-width="2.2" stroke-linecap="round" />`,
  offhand: `
    <path d="M16 4 L26 8 L25 18 Q23 25 16 28 Q9 25 7 18 L6 8 Z" fill="${yellow}" ${S} />
    <path d="M16 9 L16 23 M11 14 L21 14" fill="none" ${S} />`,
  shirt: `
    <path d="M11 5 L6 8 L3 14 L7 16 L9 13 L9 27 L23 27 L23 13 L25 16 L29 14 L26 8 L21 5 Q16 9 11 5 Z" fill="${magenta}" fill-opacity="0.75" ${S} />`,
  pants: `
    <path d="M9 5 L23 5 L25 27 L18 27 L16 13 L14 27 L7 27 Z" fill="${teal}" fill-opacity="0.75" ${S} />
    <path d="M9 9 L23 9" fill="none" ${S} />`,
  accessory: `
    <circle cx="16" cy="18" r="8" fill="${yellow}" ${S} />
    <circle cx="16" cy="18" r="3.5" fill="${paper}" ${S} />
    <path d="M10 6 L16 10 L22 6" fill="none" ${S} />`,
  food: `
    <path d="M5 15 L27 15 L24 26 L8 26 Z" fill="${yellow}" ${S} />
    <path d="M9 15 Q9 8 16 8 Q23 8 23 15" fill="${paper}" ${S} />
    <path d="M12 11 L13 12 M18 10 L19 11" stroke="${ink}" stroke-width="2" stroke-linecap="round" />`,
  booze: `
    <path d="M7 6 L25 6 L17 17 L17 25 M11 26 L23 26" fill="none" ${S} />
    <path d="M9.5 9 L22.5 9 L16 16.5 Z" fill="${magenta}" ${S} />
    <path d="M21 4 L25 9" stroke="${teal}" stroke-width="2.4" stroke-linecap="round" />`,
  buzz: `
    <rect x="10" y="5" width="12" height="22" rx="3" fill="${teal}" ${S} />
    <path d="M12 9 L20 9" ${S} />
    <path d="M17 12 L13 18 L17 18 L14 24" fill="none" stroke="${yellow}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />`,
  combat: `
    <rect x="5" y="10" width="22" height="14" rx="3" fill="${paper}" ${S} />
    <path d="M16 13 L16 21 M12 17 L20 17" stroke="${magenta}" stroke-width="3" stroke-linecap="round" />
    <path d="M12 10 L12 7 L20 7 L20 10" fill="none" ${S} />`,
  ingredient: `
    <path d="M9 11 L23 11 L25 27 L7 27 Z" fill="${paper}" ${S} />
    <path d="M9 11 L11 6 L21 6 L23 11" fill="${yellow}" ${S} />
    <circle cx="13" cy="19" r="1.6" fill="${teal}" stroke="none" />
    <circle cx="18" cy="22" r="1.6" fill="${magenta}" stroke="none" />
    <circle cx="19" cy="16" r="1.6" fill="${ink}" stroke="none" />`,
  quest: `
    <path d="M8 4 L22 4 L26 8 L26 28 L8 28 Z" fill="${paper}" ${S} />
    <path d="M12 12 L22 12 M12 17 L22 17 M12 22 L18 22" fill="none" ${S} />
    <circle cx="23" cy="24" r="4" fill="${yellow}" ${S} />`,
};

export function getItemIconKind(item: ItemDef): ItemIconKind {
  if (item.equipment) return item.equipment.slot;
  if (item.consumable) {
    return item.consumable.track === 'stomach'
      ? 'food'
      : item.consumable.track === 'liver'
        ? 'booze'
        : 'buzz';
  }
  if (item.category === 'combat' || item.combatEffect) return 'combat';
  if (item.category === 'quest') return 'quest';
  return 'ingredient';
}

export function renderItemIconSvg(kind: ItemIconKind, size = 28, extraClass = ''): string {
  return `<svg class="item-icon ${extraClass}" viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true" focusable="false">${GLYPHS[kind]}</svg>`;
}

export function renderItemIconFor(item: ItemDef, size = 28): string {
  return renderItemIconSvg(getItemIconKind(item), size);
}
