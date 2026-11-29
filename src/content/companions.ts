import type { CompanionDef } from './types';

/**
 * The 5 core companions from GDD Section 6.
 * Feral Mall Pigeon is unlockable in the Vertical Slice (Wishing Fountain);
 * the remaining 4 exist as complete data definitions for future wings.
 */
export const COMPANIONS: Record<string, CompanionDef> = {
  feral_mall_pigeon: {
    id: 'feral_mall_pigeon',
    name: 'Feral Mall Pigeon',
    role: 'item_drops',
    description: '+floor(W * 2.5)% Item Drops',
    flavorText:
      'Swoops down post-fight to peck clearance tags and loot into your bag.',
  },
  rogue_floor_buffer: {
    id: 'rogue_floor_buffer',
    name: 'Rogue Floor Buffer',
    role: 'quarters',
    description: '+floor(W * 3.5)% Quarters',
    flavorText:
      'Spins wildly across the tile, shaking loose change from enemy pockets.',
  },
  bootleg_tamagotchi: {
    id: 'bootleg_tamagotchi',
    name: 'Bootleg Tamagotchi',
    role: 'substats',
    description: '+floor(W * 0.35) bonus substats per fight',
    flavorText:
      'Beeps relentlessly on your belt clip until you gain XP to make it stop.',
  },
  haunted_furby: {
    id: 'haunted_furby',
    name: 'Haunted Furby',
    role: 'combat_damage',
    description: '35% chance/round to deal W Static dmg; 15% Stun',
    flavorText:
      'Stares with unblinking plastic eyes and mutters cursed 1997 prophecies.',
  },
  wet_floor_sign: {
    id: 'wet_floor_sign',
    name: 'Sentient Wet-Floor Sign',
    role: 'post_combat_restore',
    description: 'Restores floor(W * 0.6) HP & MP after combat',
    flavorText:
      'Trips enemies mid-swing and funnels their lost dignity into recovery.',
  },
};
