import type {
  ContentRegistry,
  Element,
  ItemDef,
  MallElement,
  MonsterDef,
  SkillDef,
  StatModifiers,
} from '../content/types';
import { SeededRng } from './rng';
import type { ActionResult, CombatEnemyState, DerivedStats, GameState } from './state';
import {
  addItem,
  addOrRefreshBuff,
  advanceQuestProgress,
  appendLog,
  awardCompanionXp,
  getActiveCompanionWeight,
  getItemCount,
  removeItem,
  tickBuffs,
} from './state';
import {
  awardSubstats,
  distributeTotalSubstats,
  getDerivedStats,
} from './leveling';

/**
 * Exact 5-element weakness table from GDD Section 5:
 * Each MallElement lists the 2 elements it is WEAK to (takes 2x damage from).
 * Attacking an element with its own element deals 1 damage.
 */
export const ELEMENT_WEAKNESSES: Record<MallElement, readonly [MallElement, MallElement]> = {
  grease: ['ac', 'perfume'],
  ac: ['grease', 'static'],
  static: ['grease', 'cringe'],
  perfume: ['ac', 'cringe'],
  cringe: ['static', 'perfume'],
};

export const FINAL_BOSS_ELEMENT_CYCLE: readonly MallElement[] = [
  'grease',
  'ac',
  'static',
  'perfume',
  'cringe',
];

export type ElementalRelation = 'weak' | 'same' | 'normal';

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function getElementalRelation(
  attackElement: Element,
  defenderElement: Element,
): ElementalRelation {
  if (attackElement === 'neutral' || defenderElement === 'neutral') {
    return 'normal';
  }
  if (attackElement === defenderElement) {
    return 'same';
  }
  if (ELEMENT_WEAKNESSES[defenderElement].includes(attackElement)) {
    return 'weak';
  }
  return 'normal';
}

export function applyElementalDamage(
  rawDamage: number,
  attackElement: Element,
  defenderElement: Element,
): { damage: number; relation: ElementalRelation } {
  const relation = getElementalRelation(attackElement, defenderElement);
  if (relation === 'same') {
    return { damage: 1, relation };
  }
  if (relation === 'weak') {
    return { damage: Math.max(1, Math.round(rawDamage * 2)), relation };
  }
  return { damage: Math.max(1, Math.round(rawDamage)), relation };
}

/**
 * Exact GDD Section 5 Elemental Resistance formula:
 * Dmg Taken = Incoming Dmg * max(0.1, 1 - R / (R + 5))
 */
export function calcElementalResistanceMultiplier(resistance: number): number {
  if (resistance <= 0) return 1;
  return Math.max(0.1, 1 - resistance / (resistance + 5));
}

export function calcElementalResistedDamage(
  incomingDamage: number,
  resistance: number,
): number {
  return incomingDamage * calcElementalResistanceMultiplier(resistance);
}

/**
 * Exact GDD Section 5 Initiative formula:
 * Win Init % = clamp(50 + (Hustle - Monster Init) * 2 + Init Bonus, 5, 95)
 */
export function calcInitiativeChance(
  playerHustle: number,
  monsterInit: number,
  initBonus = 0,
): number {
  return clamp(50 + (playerHustle - monsterInit) * 2 + initBonus, 5, 95);
}

/**
 * Exact GDD Section 5 Physical Hit Chance formula:
 * Hit % = clamp(50 + (Player Attack Stat - Monster Def) * 5, 10, 95)
 */
export function calcPhysicalHitChance(
  playerAttackStat: number,
  monsterDef: number,
  hitBonus = 0,
): number {
  return clamp(50 + (playerAttackStat - monsterDef) * 5 + hitBonus, 10, 95);
}

/**
 * Exact GDD Section 5 Physical Base Damage formula:
 * Base Dmg = max(1, Player Attack Stat - Monster Def) + Weapon Power * Roll(0.15 to 0.25) + Flat Bonus Dmg
 */
export function calcPhysicalBaseDamage(
  playerAttackStat: number,
  monsterDef: number,
  weaponPower: number,
  weaponRoll: number,
  flatBonusDmg = 0,
): number {
  return (
    Math.max(1, playerAttackStat - monsterDef) +
    weaponPower * weaponRoll +
    flatBonusDmg
  );
}

export function calcMonsterHitChance(
  effectiveMonsterAttack: number,
  playerHustle: number,
  dodgeBonus = 0,
  isBlinded = false,
): number {
  const blindPenalty = isBlinded ? 20 : 0;
  return clamp(
    50 + (effectiveMonsterAttack - playerHustle) * 5 - dodgeBonus - blindPenalty,
    5,
    95,
  );
}

export function getEffectiveMonsterAttack(enemy: CombatEnemyState): number {
  if (!enemy.cited) return enemy.baseAttack;
  return Math.max(1, Math.round(enemy.baseAttack * 0.75));
}

export function getEffectiveMonsterDefense(enemy: CombatEnemyState): number {
  let mult = 1;
  if (enemy.cited) mult *= 0.75;
  if (enemy.defShredPct > 0) mult *= Math.max(0.1, 1 - enemy.defShredPct / 100);
  return Math.max(1, Math.round(enemy.baseDefense * mult));
}

export type CombatAction =
  | { type: 'attack' }
  | { type: 'skill'; skillId: string }
  | { type: 'item'; itemId: string }
  | { type: 'run' };

export type CombatOutcome = 'ongoing' | 'victory' | 'defeat' | 'ran';

export interface VictoryRewards {
  quarters: number;
  droppedItemIds: string[];
  substats: Record<'guts' | 'edge' | 'hustle', number>;
  leveledUp: boolean;
  newLevel: number;
}

export interface CombatStepResult {
  outcome: CombatOutcome;
  rewards?: VictoryRewards;
  monsterId?: string;
  isNewMonster?: boolean;
  completedQuestIds?: string[];
}

function formatElementTitle(el: Element): string {
  switch (el) {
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
    default:
      return 'Neutral';
  }
}

/**
 * Generates a practical combat hint directly from monster stats and the 5-element wheel.
 */
export function getMonsterPracticalHint(monster: MonsterDef): string {
  if (monster.isFinalBoss) {
    return 'Final Boss (3 Phases): Phase 1 shifts across all 5 elements every round (hit active weaknesses for 2x dmg); Phase 2 telegraphs a heavy MK II Combo (Stun cancels it, Cited blunts it, Run Away is disabled); Phase 3 drinks a Surge to heal once.';
  }
  if (monster.element === 'neutral') {
    return monster.isBoss
      ? 'Zone Boss with no elemental weakness — pack healing and steady skills.'
      : 'No elemental weakness or resistance. Great target for basic attacks and Level 1 skills.';
  }
  const elName = formatElementTitle(monster.element);
  const weakNames = ELEMENT_WEAKNESSES[monster.element].map(formatElementTitle).join(' & ');
  const tactic = monster.isBoss
    ? `Zone Boss — pack ${elName} Resistance and healing.`
    : monster.attack >= 20
      ? `Hits hard — equip ${elName} Resistance.`
      : monster.defense >= 10
        ? 'High defense — skills or weakness attacks cut right through.'
        : `Avoid attacking with ${elName}.`;
  return `Weak to ${weakNames} (2x dmg); resists ${elName} to 1. ${tactic}`;
}

function formatStatTitle(stat: 'guts' | 'edge' | 'hustle'): string {
  return stat === 'guts' ? 'Guts' : stat === 'edge' ? 'Edge' : 'Hustle';
}

/**
 * Formats StatModifiers into plain, human-readable strings from the same data the engine uses.
 */
export function describeModifiersPlain(mod: StatModifiers): string[] {
  const parts: string[] = [];
  if (mod.guts) parts.push(`${mod.guts > 0 ? '+' : ''}${mod.guts} Guts`);
  if (mod.edge) parts.push(`${mod.edge > 0 ? '+' : ''}${mod.edge} Edge`);
  if (mod.hustle) parts.push(`${mod.hustle > 0 ? '+' : ''}${mod.hustle} Hustle`);
  if (mod.gutsPct) parts.push(`+${mod.gutsPct}% Guts`);
  if (mod.edgePct) parts.push(`+${mod.edgePct}% Edge`);
  if (mod.hustlePct) parts.push(`+${mod.hustlePct}% Hustle`);
  if (mod.maxHp) parts.push(`+${mod.maxHp} Max HP`);
  if (mod.maxHpPct) parts.push(`+${mod.maxHpPct}% Max HP`);
  if (mod.maxMp) parts.push(`+${mod.maxMp} Max MP`);
  if (mod.maxMpPct) parts.push(`+${mod.maxMpPct}% Max MP`);
  if (mod.armor) parts.push(`+${mod.armor} Armor`);
  if (mod.initiative) parts.push(`+${mod.initiative} Init`);
  if (mod.critChance) parts.push(`+${mod.critChance}% Crit`);
  if (mod.dodgeChance) parts.push(`+${mod.dodgeChance}% Dodge`);
  if (mod.flatDamage) parts.push(`+${mod.flatDamage} Flat Dmg`);
  if (mod.spellDamage) parts.push(`+${mod.spellDamage} Spell Dmg`);
  if (mod.spellDamagePct) parts.push(`+${mod.spellDamagePct}% Spell Dmg`);
  if (mod.quartersPct) parts.push(`+${mod.quartersPct}% Quarters`);
  if (mod.itemDropPct) parts.push(`+${mod.itemDropPct}% Item Drops`);
  if (mod.nonCombatPct) parts.push(`+${mod.nonCombatPct}% Non-Combats`);
  if (mod.combatPct) parts.push(`+${mod.combatPct}% Combats`);
  if (mod.resistances) {
    for (const [el, val] of Object.entries(mod.resistances)) {
      if (val) parts.push(`+${val} ${formatElementTitle(el as Element)} Res`);
    }
  }
  return parts;
}

/**
 * Effective MP cost of a skill, including optional Max-MP percentage scaling
 * for high-tier ultimates so large MP pools (like Goth's Dead Inside) still
 * treat Level 10 finishers as real tactical decisions.
 */
export function getSkillMpCost(skill: SkillDef, maxMp?: number): number {
  const base = Math.max(0, skill.mpCost);
  if (!skill.mpCostPctMaxMp || skill.mpCostPctMaxMp <= 0) return base;
  if (typeof maxMp !== 'number' || maxMp <= 0) return base;
  return base + Math.round((maxMp * skill.mpCostPctMaxMp) / 100);
}

/**
 * Generates a plain-number skill formula description directly from SkillDef fields
 * (matching performCombatAction and getDerivedStats so descriptions can never go stale).
 */
export function describeSkillFormula(
  skill: SkillDef,
  derived?: DerivedStats,
): string {
  if (skill.type === 'passive') {
    const parts: string[] = [];
    if (skill.unlocksCraftTrack) {
      const trackName =
        skill.unlocksCraftTrack === 'stomach'
          ? 'Food (Stomach)'
          : skill.unlocksCraftTrack === 'liver'
            ? 'Booze (Liver)'
            : skill.unlocksCraftTrack === 'jitters'
              ? 'Buzz (Jitters)'
              : skill.unlocksCraftTrack;
      const maxTier = skill.unlocksCraftMaxTier ?? 2;
      parts.push(
        maxTier >= 3
          ? `Unlocks Tier 2 and Tier 3 ${trackName} crafting recipes.`
          : `Unlocks Tier ${maxTier} ${trackName} crafting recipes.`,
      );
    }
    if (skill.passiveModifiers) {
      const mods = describeModifiersPlain(skill.passiveModifiers);
      if (mods.length > 0) {
        parts.push(`Always active: ${mods.join(', ')}.`);
      }
    }
    return parts.join(' ') || skill.description;
  }

  const effectiveCost = getSkillMpCost(skill, derived?.maxMp);
  const costLabel =
    skill.mpCostPctMaxMp && skill.mpCostPctMaxMp > 0
      ? derived
        ? `${effectiveCost} MP (${skill.mpCost} + ${skill.mpCostPctMaxMp}% Max MP)`
        : `${skill.mpCost} + ${skill.mpCostPctMaxMp}% Max MP`
      : `${effectiveCost} MP`;

  if (skill.type === 'buff' && skill.buff) {
    const mods = describeModifiersPlain(skill.buff.modifiers);
    const modStr = mods.length > 0 ? mods.join(', ') : skill.buff.description;
    return `Costs ${costLabel} out of combat. Grants ${skill.buff.name} (${skill.buff.durationMinutes} Min): ${modStr}.`;
  }

  const spec = skill.combat;
  if (!spec) return skill.description;

  if (spec.freeSkipOrStaggerBoss) {
    const maxSkips = spec.maxDailyFreeSkips ?? 3;
    return `Dual-Use (${costLabel}): Free 0-Minute skip vs normal monsters (up to ${maxSkips}/day, refunds the Minute), or staggers a Boss (1-round Stun + Marked for +50% next-hit damage).`;
  }

  const statName = formatStatTitle(spec.stat);
  const elName = spec.secondaryElement
    ? `${formatElementTitle(spec.element)} + ${formatElementTitle(spec.secondaryElement)}`
    : formatElementTitle(spec.element);
  const clauses: string[] = [];
  if (skill.mpCostPctMaxMp && skill.mpCostPctMaxMp > 0) {
    clauses.push(`Costs ${costLabel}.`);
  }

  if (spec.attackKind === 'spell') {
    const scale = spec.statScaling ?? 1.2;
    const flat = spec.flatDamage ?? 0;
    const mult = spec.damageMultiplier ?? 1;
    const flatStr = flat > 0 ? ` + ${flat}` : '';
    const multStr = mult !== 1 ? ` × ${mult}` : '';
    let estStr = '';
    if (derived) {
      const raw =
        (Math.max(1, derived.effectiveStats[spec.stat] * scale) +
          flat +
          derived.spellDamage) *
        (1 + derived.spellDamagePct / 100) *
        mult;
      estStr = ` (~${Math.max(1, Math.round(raw))} dmg now)`;
    }
    const hitPrefix = spec.guaranteedHit !== false ? 'Guaranteed hit. ' : '';
    clauses.push(
      `${hitPrefix}Deals (${scale} × ${statName}${flatStr} + Spell Dmg)${multStr} ${elName} damage${estStr}.`,
    );
  } else if (spec.attackKind === 'melee' || spec.attackKind === 'ranged') {
    const mult = spec.damageMultiplier ?? 1;
    const flat = spec.flatDamage ?? 0;
    const flatStr = flat > 0 ? ` + ${flat}` : '';
    const multStr = mult !== 1 ? `${mult} × ` : '';
    const hitPrefix = spec.guaranteedHit ? 'Guaranteed hit. ' : '';
    const kindLabel = spec.attackKind === 'ranged' ? 'ranged' : 'melee';
    if (spec.multiHitCount && spec.multiHitCount > 1) {
      const critLabel = spec.guaranteedCrit ? 'guaranteed-crit ' : '';
      clauses.push(
        `${hitPrefix}${spec.multiHitCount}-hit ${critLabel}${kindLabel} barrage (${multStr}(${statName} − Def + Weapon${flatStr}) per hit).`,
      );
    } else {
      clauses.push(
        `${hitPrefix}Deals ${multStr}(${statName} − Def + Weapon${flatStr}) ${elName} ${kindLabel} damage.`,
      );
    }
  } else if (spec.attackKind === 'debuff') {
    clauses.push(spec.guaranteedHit !== false ? 'Guaranteed debuff.' : 'Debuff skill.');
  }

  if (spec.bonusMultiplierIfStunnedOrCited && spec.bonusMultiplierIfStunnedOrCited > 1) {
    clauses.push(`Deals ${spec.bonusMultiplierIfStunnedOrCited}× damage vs Stunned or Cited enemies.`);
  }
  if (spec.refundMpPctOnOverkill && spec.refundMpPctOnOverkill > 0) {
    clauses.push(`Refunds ${spec.refundMpPctOnOverkill}% of MP cost on overkill.`);
  }
  if (spec.quartersDamageDivisor && spec.quartersDamageDivisor > 0) {
    const cap = spec.quartersDamageCap ?? 20;
    clauses.push(
      `Gains +min(${cap}, floor(Quarters / ${spec.quartersDamageDivisor})) bonus dmg per hit (Quarters are NOT spent).`,
    );
  }

  if (spec.stunChance && spec.stunChance > 0) {
    const turns = spec.stunTurns ?? 1;
    clauses.push(`${spec.stunChance}% chance to Stun for ${turns} round${turns === 1 ? '' : 's'}.`);
  }
  if (spec.inflictsCited) {
    clauses.push('Inflicts Cited (−25% enemy Attack & Defense for the rest of combat).');
  }
  if (spec.blindTurns && spec.blindTurns > 0) {
    clauses.push(`Blinds enemy (−20% hit chance for ${spec.blindTurns} rounds).`);
  }
  if (spec.appliesMarked) {
    clauses.push('Applies Marked (+50% damage on your next hit).');
  }
  if (spec.defShredPct && spec.defShredPct > 0) {
    clauses.push(`Reduces enemy Defense by ${spec.defShredPct}% for the rest of combat.`);
  }
  if (spec.bleed) {
    let dotNow = '';
    if (derived) {
      const dot = Math.max(
        1,
        Math.round(spec.bleed.baseDamage + derived.effectiveStats.edge * spec.bleed.edgeScaling),
      );
      dotNow = ` (~${dot}/round now)`;
    }
    clauses.push(
      `Inflicts Bleed: ${spec.bleed.baseDamage} + ${spec.bleed.edgeScaling} × Edge dmg/round for ${spec.bleed.turns} rounds${dotNow}.`,
    );
  }
  if (spec.stealsLoot) {
    clauses.push('Steals bonus Quarters or an unrolled item drop (once per fight).');
  }

  return clauses.join(' ');
}

/**
 * Compact one-line summary for combat skill buttons.
 */
export function describeSkillOneLiner(skill: SkillDef): string {
  if (skill.type === 'buff' && skill.buff) {
    const mods = describeModifiersPlain(skill.buff.modifiers);
    return `${mods.join(', ')} (${skill.buff.durationMinutes}m)`;
  }
  const spec = skill.combat;
  if (!spec) {
    return skill.passiveModifiers
      ? describeModifiersPlain(skill.passiveModifiers).join(', ')
      : skill.description;
  }
  if (spec.freeSkipOrStaggerBoss) {
    const maxSkips = spec.maxDailyFreeSkips ?? 3;
    return `Free Skip (${maxSkips}/d) or Boss Stun + Mark`;
  }
  const statName = formatStatTitle(spec.stat);
  const elName = spec.secondaryElement
    ? `${formatElementTitle(spec.element)}+${formatElementTitle(spec.secondaryElement)}`
    : formatElementTitle(spec.element);
  const bits: string[] = [];

  if (spec.attackKind === 'spell') {
    const scale = spec.statScaling ?? 1.2;
    const flat = spec.flatDamage ? `+${spec.flatDamage}` : '';
    bits.push(`${scale}×${statName}${flat} ${elName}`);
  } else if (spec.attackKind === 'melee' || spec.attackKind === 'ranged') {
    if (spec.multiHitCount && spec.multiHitCount > 1) {
      bits.push(`${spec.multiHitCount}× ${spec.guaranteedCrit ? 'Crit ' : ''}${statName}`);
    } else {
      const mult = spec.damageMultiplier && spec.damageMultiplier !== 1 ? `${spec.damageMultiplier}×` : '';
      const flat = spec.flatDamage ? `+${spec.flatDamage}` : '';
      bits.push(`${mult}${statName}${flat} ${elName}`);
    }
  }
  if (spec.bonusMultiplierIfStunnedOrCited && spec.bonusMultiplierIfStunnedOrCited > 1) {
    bits.push(`${spec.bonusMultiplierIfStunnedOrCited}× vs Stun/Cited`);
  }
  if (spec.refundMpPctOnOverkill) {
    bits.push(`${spec.refundMpPctOnOverkill}% MP Overkill`);
  }
  if (spec.quartersDamageDivisor) {
    bits.push('+Quarters Dmg');
  }
  if (spec.stunChance) bits.push(`${spec.stunChance}% Stun`);
  if (spec.inflictsCited) bits.push('Cited (-25% ATK/DEF)');
  if (spec.blindTurns) bits.push(`Blind ${spec.blindTurns}t`);
  if (spec.appliesMarked) bits.push('Mark +50%');
  if (spec.defShredPct) bits.push(`-${spec.defShredPct}% DEF`);
  if (spec.bleed) bits.push(`Bleed ${spec.bleed.turns}t`);
  if (spec.stealsLoot) bits.push('Steal');

  return bits.join(' • ');
}

/**
 * Generates a plain-text combat item effect summary directly from item.combatEffect.
 */
export function describeCombatItemOneLiner(item: ItemDef): string {
  const fx = item.combatEffect;
  if (!fx) return '';
  const bits: string[] = [];
  if (fx.damage && fx.damage > 0) {
    const el = fx.damageElement ?? 'neutral';
    const elLabel = formatElementTitle(el);
    if (el !== 'neutral') {
      const strongVs = (Object.keys(ELEMENT_WEAKNESSES) as MallElement[])
        .filter((def) => ELEMENT_WEAKNESSES[def].includes(el))
        .map(formatElementTitle)
        .join(' & ');
      bits.push(`${fx.damage} ${elLabel} dmg (2x vs ${strongVs})`);
    } else {
      bits.push(`${fx.damage} Neutral dmg`);
    }
  }
  if (fx.healHp) bits.push(`+${fx.healHp} HP`);
  if (fx.healMp) bits.push(`+${fx.healMp} MP`);
  if (fx.stunTurns) bits.push(`Stun ${fx.stunTurns}t`);
  if (fx.blindTurns) bits.push(`Blind ${fx.blindTurns}t`);
  if (fx.inflictsCited) bits.push('Cited (-25% ATK/DEF)');
  if (fx.appliesMarked) bits.push('Mark (+50% next)');
  if (fx.buff) {
    const mods = describeModifiersPlain(fx.buff.modifiers).join(', ');
    bits.push(`${fx.buff.name} (${fx.buff.durationMinutes}m): ${mods}`);
  }
  return bits.join(' • ');
}

const FINAL_BOSS_PHASE2_RATIO = 0.67;
const FINAL_BOSS_PHASE3_RATIO = 0.34;

export function getFinalBossPhaseFloor(enemy: CombatEnemyState): number {
  if (!enemy.isFinalBoss) return 0;
  const phase = enemy.bossPhase ?? 1;
  if (phase === 1) return Math.floor(enemy.maxHp * FINAL_BOSS_PHASE2_RATIO);
  if (phase === 2) return Math.floor(enemy.maxHp * FINAL_BOSS_PHASE3_RATIO);
  return 0;
}

function applyDamageToEnemy(
  enemy: CombatEnemyState,
  rawDamage: number,
): { dealt: number; cappedAtPhase: 2 | 3 | null } {
  const floor = getFinalBossPhaseFloor(enemy);
  const before = enemy.hp;
  const incoming = Math.max(0, rawDamage);
  const nextHp = Math.max(floor, before - incoming);
  const cappedAtPhase: 2 | 3 | null =
    enemy.isFinalBoss && floor > 0 && before - incoming < floor
      ? (enemy.bossPhase ?? 1) === 1
        ? 2
        : 3
      : null;
  enemy.hp = nextHp;
  return { dealt: Math.max(0, before - enemy.hp), cappedAtPhase };
}

function advanceFinalBossPhase(
  enemy: CombatEnemyState,
  content: ContentRegistry,
  messages: string[],
): void {
  if (!enemy.isFinalBoss || enemy.hp <= 0) return;
  const curPhase = enemy.bossPhase ?? 1;
  const p2Floor = Math.floor(enemy.maxHp * FINAL_BOSS_PHASE2_RATIO);
  const p3Floor = Math.floor(enemy.maxHp * FINAL_BOSS_PHASE3_RATIO);

  // Advance at most one phase per round so phases and the Phase 3 Surge heal can never be skipped.
  if (curPhase === 1 && enemy.hp <= p2Floor) {
    enemy.bossPhase = 2;
    enemy.bossTelegraphing = false;
    messages.push(
      content.reveal?.phase2StartLine ??
        'PHASE 2 — MK II COMBO! Run Away is locked!',
    );
    return;
  }

  if (curPhase === 2 && enemy.hp <= p3Floor) {
    enemy.bossPhase = 3;
    enemy.bossTelegraphing = false;
    if (!enemy.bossHealedOnce) {
      enemy.bossHealedOnce = true;
      const healAmt = Math.max(1, Math.round(enemy.maxHp * 0.25));
      const before = enemy.hp;
      enemy.hp = Math.min(enemy.maxHp, enemy.hp + healAmt);
      const gained = enemy.hp - before;
      messages.push(
        `${content.reveal?.phase3HealLine ?? 'PHASE 3 — THIS NIGHT NEVER ENDS! Chugs a Surge to heal!'} (+${gained} HP!)`,
      );
    }
  }
}

function executeMonsterAttack(
  state: GameState,
  enemy: CombatEnemyState,
  monster: MonsterDef,
  content: ContentRegistry,
  rng: SeededRng,
): { messages: string[]; playerDefeated: boolean } {
  const messages: string[] = [];
  const derived = getDerivedStats(state, content);

  if (enemy.stunTurns > 0) {
    enemy.stunTurns -= 1;
    if (enemy.isFinalBoss && enemy.bossTelegraphing) {
      enemy.bossTelegraphing = false;
      messages.push(
        content.reveal?.phase2CancelledLine ??
          `Stun breaks ${enemy.name}'s telegraphed combo!`,
      );
    } else {
      messages.push(`${enemy.name} is Stunned and misses its turn!`);
    }
    return { messages, playerDefeated: false };
  }

  const isBlinded = enemy.blindTurns > 0;
  const effAtk = getEffectiveMonsterAttack(enemy);
  const isUnleashingCombo = Boolean(
    enemy.isFinalBoss && enemy.bossPhase === 2 && enemy.bossTelegraphing,
  );
  const isSettingUpCombo = Boolean(
    enemy.isFinalBoss && enemy.bossPhase === 2 && !enemy.bossTelegraphing,
  );

  const baseHitChance = calcMonsterHitChance(
    effAtk,
    derived.effectiveStats.hustle,
    derived.dodgeChance,
    isBlinded,
  );
  // Late-game Mall Horrors (Lvl 7+) have a minimum accuracy floor so high-dodge builds can't become 95% untouchable.
  // The Final Boss has an even steadier floor so Level 1 Blind alone can't trivialize the climax.
  const lateMinHit = enemy.isFinalBoss
    ? isBlinded
      ? 68
      : 78
    : monster.level >= 7
      ? isBlinded
        ? 56
        : 72
      : 5;
  const hitChance = clamp(
    Math.max(baseHitChance, lateMinHit) + (isUnleashingCombo ? 10 : 0),
    5,
    95,
  );

  if (isBlinded) {
    enemy.blindTurns -= 1;
  }

  if (isUnleashingCombo) {
    enemy.bossTelegraphing = false;
  }

  let playerDefeated = false;

  if (!rng.chance(hitChance)) {
    messages.push(
      isUnleashingCombo
        ? `You duck cleanly under ${enemy.name}'s telegraphed MK II Combo!`
        : isBlinded
          ? `${enemy.name} swings blindly and whiffs!`
          : `You sidestep ${enemy.name}'s attack!`,
    );
  } else {
    const mitigated =
      effAtk -
      Math.floor(derived.effectiveStats.guts * 0.4) -
      Math.floor(derived.armor * 0.6);
    let rawDmg = Math.max(Math.ceil(effAtk * 0.5), Math.round(mitigated));
    const isHeavyHit =
      monster.level >= 7 &&
      !isSettingUpCombo &&
      !isUnleashingCombo &&
      rng.chance(enemy.cited ? 11 : 15);
    if (isHeavyHit) {
      rawDmg = Math.round(rawDmg * 1.15);
    }
    const p3Stacks = enemy.isFinalBoss && enemy.bossPhase === 3 ? (enemy.bossPhase3Rounds ?? 0) + 1 : 0;
    if (enemy.isFinalBoss && enemy.bossPhase === 3) {
      enemy.bossPhase3Rounds = p3Stacks;
    }
    const overdriveStacks = p3Stacks > 5 ? p3Stacks - 5 : 0;
    if (isUnleashingCombo) {
      rawDmg = Math.round(rawDmg * 1.25);
    } else if (isSettingUpCombo) {
      rawDmg = Math.max(1, Math.round(rawDmg * 0.65));
    } else if (enemy.isFinalBoss && enemy.bossPhase === 3) {
      rawDmg = Math.round(rawDmg * (1.2 + 0.12 * overdriveStacks));
    }

    let finalDmg = rawDmg;
    if (enemy.element !== 'neutral') {
      const baseRes = derived.resistances[enemy.element] ?? 0;
      finalDmg = Math.max(1, Math.round(calcElementalResistedDamage(rawDmg, baseRes)));
    }
    const rattledStacks = enemy.isFinalBoss ? Math.min(5, state.finalBossLosses ?? 0) : 0;
    const rattledFactor = 1 - 0.12 * rattledStacks;
    if (overdriveStacks > 0) {
      const overdrivePct = (enemy.cited ? 0.055 : 0.095) * Math.min(6, overdriveStacks) * rattledFactor;
      finalDmg += Math.round(derived.maxHp * overdrivePct);
    }
    if (isHeavyHit) {
      const traumaPct = enemy.isFinalBoss
        ? (enemy.cited ? 0.12 : 0.15) * rattledFactor
        : enemy.cited
          ? 0.44
          : 0.67;
      finalDmg += Math.max(6, Math.round(derived.maxHp * traumaPct));
    } else if (isUnleashingCombo) {
      const comboPct = (enemy.cited ? 0.17 : 0.31) * rattledFactor;
      finalDmg += Math.max(8, Math.round(derived.maxHp * comboPct));
    }

    state.hp = Math.max(0, state.hp - finalDmg);
    const atkFlavor = isUnleashingCombo
      ? (content.reveal?.phase2UnleashLine ?? `${enemy.name} unleashes an MK II Combo`)
      : monster.attackMessages && monster.attackMessages.length > 0
        ? rng.pick(monster.attackMessages)
        : `${enemy.name} hits you`;
    const elemTag = enemy.element !== 'neutral' ? ` (${enemy.element})` : '';
    const critTag = isHeavyHit ? ' [HEAVY HIT!]' : '';
    const surgeTag = overdriveStacks > 0 ? ` [SURGE OVERDRIVE x${overdriveStacks}!]` : '';
    messages.push(`${atkFlavor} for ${finalDmg}${elemTag} damage!${critTag}${surgeTag}`);

    if (state.hp <= 0) {
      playerDefeated = true;
    }
  }

  if (!playerDefeated && enemy.isFinalBoss) {
    if (isSettingUpCombo) {
      enemy.bossTelegraphing = true;
      messages.push(
        content.reveal?.phase2TelegraphLine ??
          'TELEGRAPH: Winds up a heavy MK II Combo for next round! Stun or Cite to counter!',
      );
    } else if (enemy.bossPhase === 1 || enemy.bossPhase === 3) {
      const nextIdx = ((enemy.bossElementIndex ?? 0) + 1) % FINAL_BOSS_ELEMENT_CYCLE.length;
      enemy.bossElementIndex = nextIdx;
      enemy.element = FINAL_BOSS_ELEMENT_CYCLE[nextIdx];
      messages.push(
        `Element Shift! ${enemy.name} attunes to ${formatElementTitle(enemy.element)}!`,
      );
    }
  }

  return { messages, playerDefeated };
}

function finalizeDefeat(
  state: GameState,
  enemy: CombatEnemyState,
  content: ContentRegistry,
  rng: SeededRng,
  messages: string[],
): CombatStepResult {
  state.hp = 1;
  state.beatenUp = true;
  state.activeCombat = null;
  const expired = tickBuffs(state, 1);

  const defeatMsg = `You got Beaten Up by ${enemy.name}! You crawl out of combat with 1 HP.`;
  messages.push(defeatMsg);
  appendLog(state, defeatMsg, 'combat');

  if (enemy.isFinalBoss) {
    state.finalBossLosses = (state.finalBossLosses ?? 0) + 1;
    if (content.reveal && content.reveal.defeatTaunts.length > 0) {
      const picked = rng.pick(content.reveal.defeatTaunts);
      messages.push(picked.taunt);
      messages.push(picked.hint);
      appendLog(state, picked.taunt, 'combat');
      appendLog(state, picked.hint, 'quest');
    }
    if (content.items.security_trauma_kit) {
      addItem(state, 'security_trauma_kit', 2);
    }
    if (content.items.fluorescent_static_tube) {
      addItem(state, 'fluorescent_static_tube', 1);
    }
    const marleneMsg =
      'Marlene slides 2 Security First-Aid Kits and a Shattered Blacklight Tube across the Info Desk: "Forms first, panic later. Take these and break his combo."';
    messages.push(marleneMsg);
    appendLog(state, marleneMsg, 'quest');
  }

  for (const b of expired) {
    const expMsg = `Buff expired: ${b}.`;
    messages.push(expMsg);
    appendLog(state, expMsg, 'info');
  }
  return { outcome: 'defeat' };
}

function finalizeVictory(
  state: GameState,
  enemy: CombatEnemyState,
  zoneId: string,
  monster: MonsterDef,
  content: ContentRegistry,
  rng: SeededRng,
  messages: string[],
): CombatStepResult {
  const derived = getDerivedStats(state, content);

  const defeatFlavor =
    monster.defeatMessage ?? `You defeated ${monster.name}!`;
  messages.push(defeatFlavor);
  appendLog(state, defeatFlavor, 'combat');

  // Quarters
  const baseQuarters = rng.int(monster.quartersMin, monster.quartersMax);
  const quarters = Math.max(
    0,
    Math.round(baseQuarters * (1 + derived.quartersPct / 100)),
  );
  state.quarters += quarters;
  if (quarters > 0) {
    const qMsg = `Found ${quarters} Quarters.`;
    messages.push(qMsg);
    appendLog(state, qMsg, 'loot');
  }

  // Item drops (excluding already stolen drops; applying itemDropPct including Feral Mall Pigeon)
  const droppedItemIds: string[] = [];
  for (const drop of monster.drops) {
    if (enemy.stolenDropItemIds.includes(drop.itemId)) continue;
    const effectiveChance = clamp(
      drop.chance * (1 + derived.itemDropPct / 100),
      0,
      100,
    );
    if (rng.chance(effectiveChance)) {
      addItem(state, drop.itemId, 1);
      droppedItemIds.push(drop.itemId);
      const itemName = content.items[drop.itemId]?.name ?? drop.itemId;
      const dMsg = `Picked up ${itemName}!`;
      messages.push(dMsg);
      appendLog(state, dMsg, 'loot');
    }
  }

  // Substats (+ Bootleg Tamagotchi bonus)
  let totalSubstats = monster.substats;
  const compWeight = getActiveCompanionWeight(state);
  const compDef = state.activeCompanionId
    ? content.companions[state.activeCompanionId]
    : undefined;
  if (compDef?.role === 'substats' && compWeight > 0) {
    totalSubstats += Math.floor(compWeight * 0.35);
  }
  const distributed = distributeTotalSubstats(totalSubstats, state.playerClass);
  const subRes = awardSubstats(state, distributed, content);
  messages.push(...subRes.messages);

  // Post-combat restore companion (Sentient Wet-Floor Sign)
  if (compDef?.role === 'post_combat_restore' && compWeight > 0) {
    const restore = Math.floor(compWeight * 0.6);
    if (restore > 0) {
      const updatedDerived = getDerivedStats(state, content);
      state.hp = Math.min(updatedDerived.maxHp, state.hp + restore);
      state.mp = Math.min(updatedDerived.maxMp, state.mp + restore);
      const rMsg = `${compDef.name} restores ${restore} HP and ${restore} MP.`;
      messages.push(rMsg);
      appendLog(state, rMsg, 'info');
    }
  }

  // Companion XP
  const compRes = awardCompanionXp(state, 1, content);
  if (compRes.message) {
    messages.push(compRes.message);
  }

  // Defeated count for Bestiary (Mall Directory of Horrors)
  state.defeatedCounts[monster.id] = (state.defeatedCounts[monster.id] ?? 0) + 1;

  // Quest progress
  const completedQuestIds: string[] = [];
  const zone = content.zones[zoneId];
  if (zone?.questId) {
    const quest = content.quests[zone.questId];
    const qState = state.quests[zone.questId];
    if (quest && qState && qState.status === 'active' && !quest.requiresAllShutters) {
      const wasActive = qState.status === 'active';
      const isQuestBoss = quest.bossMonsterId === monster.id;
      const qMsgs = advanceQuestProgress(
        state,
        quest.id,
        isQuestBoss ? 0 : 1,
        content,
        isQuestBoss,
      );
      messages.push(...qMsgs);
      if (wasActive && state.quests[zone.questId]?.status === 'completed') {
        completedQuestIds.push(quest.id);
      }
    }
  }

  state.beatenUp = false;
  state.activeCombat = null;

  const expired = tickBuffs(state, 1);
  for (const b of expired) {
    const expMsg = `Buff expired: ${b}.`;
    messages.push(expMsg);
    appendLog(state, expMsg, 'info');
  }

  return {
    outcome: 'victory',
    monsterId: monster.id,
    completedQuestIds,
    rewards: {
      quarters,
      droppedItemIds,
      substats: subRes.gained,
      leveledUp: subRes.leveledUp,
      newLevel: subRes.newLevel,
    },
  };
}

export function startCombat(
  state: GameState,
  zoneId: string,
  monsterId: string,
  content: ContentRegistry,
): ActionResult<CombatStepResult> {
  const monster = content.monsters[monsterId];
  if (!monster) {
    return { ok: false, error: `Unknown monster: ${monsterId}`, messages: [] };
  }
  const rng = new SeededRng(state.rngState);
  const derived = getDerivedStats(state, content);

  const isFinalBoss = Boolean(monster.isFinalBoss);
  const rattledStacks = isFinalBoss ? Math.min(5, state.finalBossLosses ?? 0) : 0;
  const effectiveMaxHp =
    rattledStacks > 0
      ? Math.max(1, Math.round(monster.maxHp * (1 - 0.08 * rattledStacks)))
      : monster.maxHp;
  const effectiveAttack =
    rattledStacks > 0
      ? Math.max(1, Math.round(monster.attack * (1 - 0.08 * rattledStacks)))
      : monster.attack;
  const enemyDisplayName =
    isFinalBoss && state.revealSeen && content.reveal?.villainDisplayName
      ? content.reveal.villainDisplayName
      : monster.name;

  const enemy: CombatEnemyState = {
    monsterId: monster.id,
    name: enemyDisplayName,
    hp: effectiveMaxHp,
    maxHp: effectiveMaxHp,
    baseAttack: effectiveAttack,
    baseDefense: monster.defense,
    initiative: monster.initiative,
    element: isFinalBoss ? FINAL_BOSS_ELEMENT_CYCLE[0] : monster.element,
    isBoss: Boolean(monster.isBoss),
    stunTurns: 0,
    cited: false,
    blindTurns: 0,
    marked: false,
    bleed: null,
    defShredPct: 0,
    lootStolen: false,
    stolenDropItemIds: [],
    ...(isFinalBoss
      ? {
          isFinalBoss: true,
          cannotRun: true,
          bossPhase: 1 as const,
          bossElementIndex: 0,
          bossTelegraphing: false,
          bossHealedOnce: false,
        }
      : {}),
  };

  const initChance = calcInitiativeChance(
    derived.effectiveStats.hustle,
    monster.initiative,
    derived.initiativeBonus,
  );
  const playerWonInitiative = rng.chance(initChance);

  const messages: string[] = [
    `Encountered ${enemy.name}!`,
    playerWonInitiative
      ? `You get the jump on ${enemy.name}!`
      : `${enemy.name} catches you off guard!`,
  ];
  if (isFinalBoss) {
    messages.push(
      `${content.reveal?.phaseNames[1] ?? "Phase 1: Peaked in '97"} — Starts attuned to ${formatElementTitle(enemy.element)} (shifts every round). Run Away is disabled!`,
    );
    if (rattledStacks > 0) {
      const pct = rattledStacks * 8;
      messages.push(
        `Rattled from your last bout (Retry #${rattledStacks}): ${enemy.name} starts at -${pct}% HP & Attack!`,
      );
    }
  }

  const isNewMonster = !state.seenMonsterIds.includes(monster.id);
  if (isNewMonster) {
    state.seenMonsterIds.push(monster.id);
  }

  state.activeCombat = {
    zoneId,
    round: 1,
    playerWonInitiative,
    enemy,
    log: [...messages],
    isNewMonster,
  };

  let stepResult: CombatStepResult = {
    outcome: 'ongoing',
    monsterId: monster.id,
    isNewMonster,
  };

  if (!playerWonInitiative) {
    const opening = executeMonsterAttack(state, enemy, monster, content, rng);
    messages.push(...opening.messages);
    state.activeCombat.log.push(...opening.messages);
    if (opening.playerDefeated) {
      stepResult = {
        ...finalizeDefeat(state, enemy, content, rng, messages),
        monsterId: monster.id,
        isNewMonster,
      };
    }
  }

  state.rngState = rng.getState();
  return { ok: true, messages, data: stepResult };
}

export function performCombatAction(
  state: GameState,
  action: CombatAction,
  content: ContentRegistry,
): ActionResult<CombatStepResult> {
  const combat = state.activeCombat;
  if (!combat) {
    return { ok: false, error: 'You are not in combat.', messages: [] };
  }
  const monster = content.monsters[combat.enemy.monsterId];
  if (!monster) {
    return { ok: false, error: 'Missing monster definition.', messages: [] };
  }

  // Run Away
  if (action.type === 'run') {
    if (combat.enemy.cannotRun) {
      return {
        ok: false,
        error: "The Management Office mahogany door is bolted shut—you can't Run Away from this fight!",
        messages: [],
      };
    }
    const msg = `You bolt past ${combat.enemy.name} and escape back to the concourse.`;
    state.activeCombat = null;
    const expired = tickBuffs(state, 1);
    const messages = [msg];
    appendLog(state, msg, 'combat');
    for (const b of expired) {
      messages.push(`Buff expired: ${b}.`);
    }
    return { ok: true, messages, data: { outcome: 'ran' } };
  }

  const rng = new SeededRng(state.rngState);
  const derived = getDerivedStats(state, content);
  const enemy = combat.enemy;
  const messages: string[] = [];

  // --- Player Action ---
  if (action.type === 'attack') {
    const attackStat =
      derived.weaponKind === 'ranged'
        ? derived.effectiveStats.hustle
        : derived.weaponKind === 'occult'
          ? derived.effectiveStats.edge
          : derived.effectiveStats.guts;
    const effDef = getEffectiveMonsterDefense(enemy);
    const isCrit = rng.chance(derived.critChance);
    const hitChance = calcPhysicalHitChance(attackStat, effDef);
    const landed = isCrit || rng.chance(hitChance);

    if (!landed) {
      messages.push(`You swing at ${enemy.name}, but miss!`);
    } else {
      const roll = rng.float(0.15, 0.25);
      let rawDmg = calcPhysicalBaseDamage(
        attackStat,
        effDef,
        derived.weaponPower,
        roll,
        derived.flatDamage,
      );
      if (isCrit) rawDmg *= 2;
      let consumedMark = false;
      if (enemy.marked) {
        rawDmg *= 1.5;
        enemy.marked = false;
        consumedMark = true;
      }
      const { damage, relation } = applyElementalDamage(
        rawDmg,
        derived.weaponElement,
        enemy.element,
      );
      const { dealt, cappedAtPhase } = applyDamageToEnemy(enemy, damage);

      const tags: string[] = [];
      if (isCrit) tags.push('CRIT!');
      if (consumedMark) tags.push('MARKED +50%');
      if (relation === 'weak') tags.push('2x WEAKNESS!');
      if (relation === 'same') tags.push('RESISTED TO 1');
      if (cappedAtPhase) tags.push(`PHASE ${cappedAtPhase} THRESHOLD!`);
      const tagStr = tags.length > 0 ? ` [${tags.join(', ')}]` : '';
      messages.push(`You attack ${enemy.name} for ${dealt} damage!${tagStr}`);
    }
  } else if (action.type === 'skill') {
    const skill = content.skills[action.skillId];
    if (!skill || skill.type !== 'combat' || !skill.combat) {
      return { ok: false, error: 'That is not a usable combat skill.', messages: [] };
    }
    if (!state.learnedSkillIds.includes(skill.id)) {
      return { ok: false, error: `You have not learned ${skill.name}.`, messages: [] };
    }
    const effectiveMpCost = getSkillMpCost(skill, derived.maxMp);
    if (state.mp < effectiveMpCost) {
      return {
        ok: false,
        error: `Not enough MP for ${skill.name} (need ${effectiveMpCost}, have ${state.mp}).`,
        messages: [],
      };
    }

    state.mp -= effectiveMpCost;
    const spec = skill.combat;

    // Dual-use free combat skip vs normal monsters (up to maxDailyFreeSkips/day, costs 0 Minutes)
    if (spec.freeSkipOrStaggerBoss) {
      const maxSkips = spec.maxDailyFreeSkips ?? 3;
      if (!enemy.isBoss && state.dailyFreeSkipsUsed < maxSkips) {
        state.dailyFreeSkipsUsed += 1;
        state.minutes += 1;
        state.totalMinutesSpent = Math.max(0, state.totalMinutesSpent - 1);
        const skipMsg = `${spec.flavorHit ?? `You use ${skill.name}!`} ${enemy.name} apologizes and clears out. (Free skip ${state.dailyFreeSkipsUsed}/${maxSkips} today — 1 Minute refunded!)`;
        messages.push(skipMsg);
        combat.log.push(skipMsg);
        appendLog(state, skipMsg, 'combat');
        state.activeCombat = null;
        state.rngState = rng.getState();
        return { ok: true, messages, data: { outcome: 'ran' } };
      }
    }

    const statValue = derived.effectiveStats[spec.stat];
    const effDef = getEffectiveMonsterDefense(enemy);

    let landed = true;
    let isCrit = false;

    if (spec.attackKind === 'melee' || spec.attackKind === 'ranged') {
      isCrit = spec.guaranteedCrit === true || rng.chance(derived.critChance);
      const guaranteed = spec.guaranteedHit === true;
      const hitChance = calcPhysicalHitChance(statValue, effDef);
      landed = isCrit || guaranteed || rng.chance(hitChance);
    } else if (spec.attackKind === 'spell') {
      landed = spec.guaranteedHit !== false;
    } else {
      // 'debuff'
      landed = spec.guaranteedHit !== false;
    }

    if (!landed) {
      messages.push(
        spec.flavorMiss ?? `Your ${skill.name} misses ${enemy.name}!`,
      );
    } else {
      // Damage phase (if not pure debuff)
      if (spec.attackKind !== 'debuff') {
        const enemyHpBefore = enemy.hp;
        const hits = Math.max(1, spec.multiHitCount ?? 1);
        const quartersBonus =
          spec.quartersDamageDivisor && spec.quartersDamageDivisor > 0
            ? Math.min(
                spec.quartersDamageCap ?? 20,
                Math.floor(state.quarters / spec.quartersDamageDivisor),
              )
            : 0;

        let totalDamage = 0;
        const hitDamages: number[] = [];
        let consumedMark = false;
        let triggeredStunCitedBonus = false;
        let hadWeakness = false;
        let hadResisted = false;

        for (let h = 0; h < hits; h++) {
          let rawDmg = 0;
          if (spec.attackKind === 'spell') {
            // The final boss's CRT-shielded office dampens raw spell damage using Defense, matching physical mitigation.
            const bossSpellMitigation = enemy.isFinalBoss ? Math.floor(effDef * 0.35) : 0;
            rawDmg =
              Math.max(
                10,
                Math.max(1, statValue * (spec.statScaling ?? 1.2)) +
                  (spec.flatDamage ?? 0) +
                  derived.spellDamage -
                  bossSpellMitigation,
              ) *
              (1 + derived.spellDamagePct / 100) *
              (spec.damageMultiplier ?? 1);
          } else {
            const roll = rng.float(0.15, 0.25);
            rawDmg =
              calcPhysicalBaseDamage(
                statValue,
                effDef,
                derived.weaponPower,
                roll,
                derived.flatDamage + (spec.flatDamage ?? 0) + quartersBonus,
              ) * (spec.damageMultiplier ?? 1);
            if (isCrit) rawDmg *= 2;
          }

          if (
            spec.bonusMultiplierIfStunnedOrCited &&
            spec.bonusMultiplierIfStunnedOrCited > 1 &&
            (enemy.stunTurns > 0 || enemy.cited)
          ) {
            rawDmg *= spec.bonusMultiplierIfStunnedOrCited;
            triggeredStunCitedBonus = true;
          }

          if (enemy.marked) {
            rawDmg *= 1.5;
            enemy.marked = false;
            consumedMark = true;
          }

          let hitDmg = 0;
          if (spec.secondaryElement) {
            const halfA = applyElementalDamage(rawDmg * 0.5, spec.element, enemy.element);
            const halfB = applyElementalDamage(
              rawDmg * 0.5,
              spec.secondaryElement,
              enemy.element,
            );
            hitDmg = halfA.damage + halfB.damage;
            // Against the 5-element cycling final boss, dual-element spells cap weakness at 1.4x
            // so a 2-element nuke can't trivially double-dip 3 out of 5 turns.
            if (enemy.isFinalBoss && (halfA.relation === 'weak' || halfB.relation === 'weak')) {
              const bossCap = Math.max(1, Math.round(rawDmg * 1.35));
              hitDmg = Math.min(hitDmg, bossCap);
            }
            if (halfA.relation === 'weak' || halfB.relation === 'weak') hadWeakness = true;
            if (halfA.relation === 'same' && halfB.relation === 'same') hadResisted = true;
          } else {
            const res = applyElementalDamage(rawDmg, spec.element, enemy.element);
            hitDmg = res.damage;
            if (res.relation === 'weak') hadWeakness = true;
            if (res.relation === 'same') hadResisted = true;
          }
          totalDamage += hitDmg;
          hitDamages.push(hitDmg);
        }

        const { dealt, cappedAtPhase } = applyDamageToEnemy(enemy, totalDamage);

        const tags: string[] = [];
        if (hits > 1) tags.push(`${hits} HITS: ${hitDamages.join('+')}`);
        if (isCrit) tags.push('CRIT!');
        if (triggeredStunCitedBonus) {
          tags.push(`${spec.bonusMultiplierIfStunnedOrCited}x STUN/CITED FINISHER!`);
        }
        if (quartersBonus > 0) tags.push(`+${quartersBonus}Q BONUS/HIT`);
        if (consumedMark) tags.push('MARKED +50%');
        if (hadWeakness) tags.push('2x WEAKNESS!');
        if (hadResisted) tags.push('RESISTED TO 1');
        if (cappedAtPhase) tags.push(`PHASE ${cappedAtPhase} THRESHOLD!`);
        const tagStr = tags.length > 0 ? ` [${tags.join(', ')}]` : '';
        const elemStr = spec.secondaryElement
          ? ` ${spec.element}+${spec.secondaryElement}`
          : spec.element !== 'neutral'
            ? ` ${spec.element}`
            : '';
        const hitLine = spec.flavorHit
          ? `${spec.flavorHit} (${dealt}${elemStr} dmg!)${tagStr}`
          : `You use ${skill.name} on ${enemy.name} for ${dealt}${elemStr} damage!${tagStr}`;
        messages.push(hitLine);

        // Goth L10: Overkill MP refund
        if (
          spec.refundMpPctOnOverkill &&
          spec.refundMpPctOnOverkill > 0 &&
          enemy.hp <= 0 &&
          totalDamage > enemyHpBefore
        ) {
          const refund = Math.max(
            1,
            Math.floor((effectiveMpCost * spec.refundMpPctOnOverkill) / 100),
          );
          const beforeMp = state.mp;
          state.mp = Math.min(derived.maxMp, state.mp + refund);
          const gainedMp = state.mp - beforeMp;
          messages.push(`Overkill! ${skill.name} refunds ${gainedMp} MP!`);
        }
      } else {
        messages.push(
          spec.flavorHit ?? `You use ${skill.name} on ${enemy.name}!`,
        );
      }

      // Secondary status effects
      if (spec.stunChance && spec.stunChance > 0 && rng.chance(spec.stunChance)) {
        const turns = spec.stunTurns ?? 1;
        enemy.stunTurns = Math.max(enemy.stunTurns, turns);
        messages.push(`${enemy.name} is Stunned for ${turns} round!`);
      }
      if (spec.inflictsCited) {
        enemy.cited = true;
        messages.push(
          `${enemy.name} is Cited! (-25% Attack and Defense for the rest of combat.)`,
        );
      }
      if (spec.blindTurns && spec.blindTurns > 0) {
        enemy.blindTurns = Math.max(enemy.blindTurns, spec.blindTurns);
        messages.push(`${enemy.name} is Blinded! (-20% hit chance.)`);
      }
      if (spec.appliesMarked) {
        enemy.marked = true;
        messages.push(`${enemy.name} is Marked! (Your next attack deals +50% damage.)`);
      }
      if (spec.defShredPct && spec.defShredPct > 0) {
        enemy.defShredPct = Math.max(enemy.defShredPct, spec.defShredPct);
        messages.push(`${enemy.name}'s Defense drops by ${spec.defShredPct}%!`);
      }
      if (spec.bleed) {
        const dotDmg = Math.max(
          1,
          Math.round(
            spec.bleed.baseDamage +
              derived.effectiveStats.edge * spec.bleed.edgeScaling,
          ),
        );
        enemy.bleed = {
          turnsRemaining: spec.bleed.turns,
          damagePerTurn: dotDmg,
        };
        messages.push(
          `${enemy.name} is Bleeding (${dotDmg} dmg/round for ${spec.bleed.turns} rounds)!`,
        );
      }
      if (spec.stealsLoot && !enemy.lootStolen) {
        enemy.lootStolen = true;
        let stolenItemId: string | null = null;
        for (const drop of monster.drops) {
          if (enemy.stolenDropItemIds.includes(drop.itemId)) continue;
          const stealChance = clamp(
            drop.chance * (1 + derived.itemDropPct / 100),
            0,
            100,
          );
          if (rng.chance(stealChance)) {
            stolenItemId = drop.itemId;
            break;
          }
        }
        if (stolenItemId) {
          enemy.stolenDropItemIds.push(stolenItemId);
          addItem(state, stolenItemId, 1);
          const stolenName = content.items[stolenItemId]?.name ?? stolenItemId;
          messages.push(`You swipe a ${stolenName} right off ${enemy.name}!`);
          appendLog(state, `Swiped ${stolenName} from ${enemy.name}.`, 'loot');
        } else {
          const minSteal = Math.max(1, Math.floor(monster.quartersMin * 0.5));
          const maxSteal = Math.max(minSteal + 1, Math.ceil(monster.quartersMax * 0.75));
          const stolenQuarters = rng.int(minSteal, maxSteal);
          state.quarters += stolenQuarters;
          messages.push(`You swipe ${stolenQuarters} Quarters while ${enemy.name} coughs!`);
          appendLog(state, `Swiped ${stolenQuarters} Quarters from ${enemy.name}.`, 'loot');
        }
      }
    }
  } else if (action.type === 'item') {
    const item = content.items[action.itemId];
    if (!item || !item.combatEffect) {
      return { ok: false, error: 'That item cannot be used in combat.', messages: [] };
    }
    if (getItemCount(state, item.id) < 1) {
      return { ok: false, error: `You don't have any ${item.name} left.`, messages: [] };
    }
    removeItem(state, item.id, 1);
    const fx = item.combatEffect;

    if (fx.flavorUse) {
      messages.push(fx.flavorUse);
    } else {
      messages.push(`You use ${item.name}!`);
    }

    if (fx.damage && fx.damage > 0) {
      const elem = fx.damageElement ?? 'neutral';
      const { damage, relation } = applyElementalDamage(
        fx.damage,
        elem,
        enemy.element,
      );
      const { dealt, cappedAtPhase } = applyDamageToEnemy(enemy, damage);
      const relStr =
        relation === 'weak'
          ? ' [2x WEAKNESS!]'
          : relation === 'same'
            ? ' [RESISTED TO 1]'
            : '';
      const gateStr = cappedAtPhase ? ` [PHASE ${cappedAtPhase} THRESHOLD!]` : '';
      messages.push(`${item.name} hits ${enemy.name} for ${dealt} ${elem} damage!${relStr}${gateStr}`);
    }
    if (fx.healHp && fx.healHp > 0) {
      const prev = state.hp;
      state.hp = Math.min(derived.maxHp, state.hp + fx.healHp);
      messages.push(`Restored ${state.hp - prev} HP.`);
    }
    if (fx.healMp && fx.healMp > 0) {
      const prev = state.mp;
      state.mp = Math.min(derived.maxMp, state.mp + fx.healMp);
      messages.push(`Restored ${state.mp - prev} MP.`);
    }
    if (fx.stunTurns && fx.stunTurns > 0) {
      enemy.stunTurns = Math.max(enemy.stunTurns, fx.stunTurns);
      messages.push(`${enemy.name} is Stunned!`);
    }
    if (fx.blindTurns && fx.blindTurns > 0) {
      enemy.blindTurns = Math.max(enemy.blindTurns, fx.blindTurns);
      messages.push(`${enemy.name} is Blinded!`);
    }
    if (fx.inflictsCited) {
      enemy.cited = true;
      messages.push(`${enemy.name} is Cited!`);
    }
    if (fx.appliesMarked) {
      enemy.marked = true;
      messages.push(`${enemy.name} is Marked!`);
    }
    if (fx.buff) {
      addOrRefreshBuff(state, fx.buff);
      messages.push(`Gained buff: ${fx.buff.name} (${fx.buff.durationMinutes}m).`);
    }
  }

  // --- Companion In-Combat Proc (Haunted Furby) ---
  if (enemy.hp > 0 && state.activeCombat && state.activeCompanionId) {
    const compDef = content.companions[state.activeCompanionId];
    const compWeight = getActiveCompanionWeight(state);
    if (compDef?.role === 'combat_damage' && compWeight > 0) {
      if (rng.chance(35)) {
        const { damage } = applyElementalDamage(compWeight, 'static', enemy.element);
        const { dealt } = applyDamageToEnemy(enemy, damage);
        if (dealt > 0) {
          messages.push(`${compDef.name} zaps ${enemy.name} for ${dealt} static damage!`);
        }
      }
      if (enemy.hp > 0 && rng.chance(15)) {
        enemy.stunTurns = Math.max(enemy.stunTurns, 1);
        messages.push(`${compDef.name}'s unblinking stare Stuns ${enemy.name}!`);
      }
    }
  }

  // --- Bleed DoT Tick ---
  if (enemy.hp > 0 && enemy.bleed && enemy.bleed.turnsRemaining > 0) {
    const bleedDmg = enemy.bleed.damagePerTurn;
    const { dealt } = applyDamageToEnemy(enemy, bleedDmg);
    enemy.bleed.turnsRemaining -= 1;
    if (dealt > 0) {
      messages.push(`${enemy.name} takes ${dealt} Bleed damage!`);
    }
    if (enemy.bleed.turnsRemaining <= 0) {
      enemy.bleed = null;
    }
  }

  // --- Check Victory ---
  if (enemy.hp <= 0) {
    combat.log.push(...messages);
    const result = finalizeVictory(
      state,
      enemy,
      combat.zoneId,
      monster,
      content,
      rng,
      messages,
    );
    state.rngState = rng.getState();
    return { ok: true, messages, data: result };
  }

  // --- Final Boss Phase Transitions ---
  advanceFinalBossPhase(enemy, content, messages);

  // --- Monster Counter-Attack ---
  const retaliation = executeMonsterAttack(state, enemy, monster, content, rng);
  messages.push(...retaliation.messages);
  combat.log.push(...messages);

  if (retaliation.playerDefeated) {
    const defeatResult = finalizeDefeat(state, enemy, content, rng, messages);
    state.rngState = rng.getState();
    return { ok: true, messages, data: defeatResult };
  }

  combat.round += 1;
  state.rngState = rng.getState();
  return { ok: true, messages, data: { outcome: 'ongoing' } };
}
