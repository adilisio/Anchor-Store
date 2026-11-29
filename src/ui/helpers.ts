import type {
  Element,
  PlayerClass,
  StatModifiers,
} from '../content/types';

export function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function formatClassName(cls: PlayerClass): string {
  switch (cls) {
    case 'security':
      return 'Security';
    case 'goth':
      return 'Goth';
    case 'hustler':
      return 'Hustler';
  }
}

export function formatMinutesRange(min: number, max: number): string {
  return min === max ? `+${min} Min` : `+${min}–${max} Min`;
}

export function formatElementLabel(el: Element): string {
  switch (el) {
    case 'neutral':
      return 'Neutral';
    case 'grease':
      return 'Grease';
    case 'ac':
      return 'A/C';
    case 'static':
      return 'Static';
    case 'perfume':
      return 'Perfume';
    case 'cringe':
      return 'Cringe';
  }
}

export function formatModifiersSummary(mod: StatModifiers): string[] {
  const parts: string[] = [];
  if (mod.guts) parts.push(`${mod.guts > 0 ? '+' : ''}${mod.guts} Guts`);
  if (mod.edge) parts.push(`${mod.edge > 0 ? '+' : ''}${mod.edge} Edge`);
  if (mod.hustle) parts.push(`${mod.hustle > 0 ? '+' : ''}${mod.hustle} Hustle`);
  if (mod.gutsPct) parts.push(`+${mod.gutsPct}% Guts`);
  if (mod.edgePct) parts.push(`+${mod.edgePct}% Edge`);
  if (mod.hustlePct) parts.push(`+${mod.hustlePct}% Hustle`);
  if (mod.armor) parts.push(`+${mod.armor} Armor`);
  if (mod.maxHp) parts.push(`+${mod.maxHp} Max HP`);
  if (mod.maxHpPct) parts.push(`+${mod.maxHpPct}% Max HP`);
  if (mod.maxMp) parts.push(`+${mod.maxMp} Max MP`);
  if (mod.maxMpPct) parts.push(`+${mod.maxMpPct}% Max MP`);
  if (mod.initiative) parts.push(`+${mod.initiative} Init`);
  if (mod.critChance) parts.push(`+${mod.critChance}% Crit`);
  if (mod.dodgeChance) parts.push(`+${mod.dodgeChance}% Dodge`);
  if (mod.flatDamage) parts.push(`+${mod.flatDamage} Dmg`);
  if (mod.spellDamage) parts.push(`+${mod.spellDamage} Spell Dmg`);
  if (mod.spellDamagePct) parts.push(`+${mod.spellDamagePct}% Spell Dmg`);
  if (mod.quartersPct) parts.push(`+${mod.quartersPct}% Quarters`);
  if (mod.itemDropPct) parts.push(`+${mod.itemDropPct}% Drops`);
  if (mod.nonCombatPct) parts.push(`+${mod.nonCombatPct}% Non-Combats`);
  if (mod.combatPct) parts.push(`+${mod.combatPct}% Combats`);
  if (mod.resistances) {
    for (const [el, val] of Object.entries(mod.resistances)) {
      if (val) parts.push(`+${val} ${formatElementLabel(el as Element)} Res`);
    }
  }
  return parts;
}
