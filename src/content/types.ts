// Pure data contracts for Anchor Store content registries.
// The engine reads these types without touching the DOM or hardcoding content.

export type PlayerClass = 'security' | 'goth' | 'hustler';

export type StatName = 'guts' | 'edge' | 'hustle';

export type Element =
  | 'neutral'
  | 'grease'
  | 'ac'
  | 'static'
  | 'perfume'
  | 'cringe';

export type MallElement = Exclude<Element, 'neutral'>;

export type OrganTrack = 'stomach' | 'liver' | 'jitters';

export type EquipmentSlot =
  | 'hat'
  | 'weapon'
  | 'offhand'
  | 'shirt'
  | 'pants'
  | 'acc1'
  | 'acc2'
  | 'acc3';

export type EquipableItemSlot =
  | 'hat'
  | 'weapon'
  | 'offhand'
  | 'shirt'
  | 'pants'
  | 'accessory';

export type WeaponKind = 'melee' | 'ranged' | 'occult';

export type ItemCategory =
  | 'equipment'
  | 'food'
  | 'booze'
  | 'buzz'
  | 'combat'
  | 'ingredient'
  | 'quest';

export type ElementalRecord = Partial<Record<MallElement, number>>;

export interface StatModifiers {
  guts?: number;
  edge?: number;
  hustle?: number;
  gutsPct?: number;
  edgePct?: number;
  hustlePct?: number;
  maxHp?: number;
  maxMp?: number;
  maxHpPct?: number;
  maxMpPct?: number;
  initiative?: number;
  critChance?: number;
  dodgeChance?: number;
  flatDamage?: number;
  spellDamage?: number;
  spellDamagePct?: number;
  armor?: number;
  quartersPct?: number;
  itemDropPct?: number;
  nonCombatPct?: number;
  combatPct?: number;
  resistances?: ElementalRecord;
}

export interface BuffDef {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  modifiers: StatModifiers;
}

export interface CombatItemEffect {
  damage?: number;
  damageElement?: Element;
  healHp?: number;
  healMp?: number;
  stunTurns?: number;
  blindTurns?: number;
  inflictsCited?: boolean;
  appliesMarked?: boolean;
  buff?: BuffDef;
  flavorUse?: string;
}

export interface ConsumableSpec {
  track: OrganTrack;
  size: number;
  minutesMin: number;
  minutesMax: number;
  healHp?: number;
  healMp?: number;
  substats?: Partial<Record<StatName, number>>;
  buff?: BuffDef;
}

export interface EquipmentSpec {
  slot: EquipableItemSlot;
  weaponKind?: WeaponKind;
  weaponPower?: number;
  weaponElement?: Element;
  modifiers: StatModifiers;
  /** Key used by the SVG paper-doll renderer (ignored by the engine). */
  visualKey?: string;
}

export interface ItemDef {
  id: string;
  name: string;
  category: ItemCategory;
  description: string;
  buyPrice?: number;
  sellPrice?: number;
  equipment?: EquipmentSpec;
  consumable?: ConsumableSpec;
  combatEffect?: CombatItemEffect;
}

export type SkillType = 'combat' | 'passive' | 'buff';

export type SkillAttackKind = 'melee' | 'ranged' | 'spell' | 'debuff';

export interface BleedEffectSpec {
  turns: number;
  baseDamage: number;
  edgeScaling: number;
}

export interface SkillCombatSpec {
  attackKind: SkillAttackKind;
  stat: StatName;
  element: Element;
  /** Multiplier applied to base physical or scaled spell damage (default 1). */
  damageMultiplier?: number;
  /** Flat damage added before elemental multipliers. */
  flatDamage?: number;
  /** Multiplier on the skill's scaling stat for spells (e.g. 1.2 * Edge). */
  statScaling?: number;
  /** Spells & debuffs always hit unless explicitly set false. */
  guaranteedHit?: boolean;
  /** Chance (0-100) to stun the monster. */
  stunChance?: number;
  stunTurns?: number;
  /** Applies Cited (-25% monster Attack & Defense for rest of combat). */
  inflictsCited?: boolean;
  /** Applies Bleed DoT. */
  bleed?: BleedEffectSpec;
  /** Applies Blind (-20% monster hit chance) for N turns. */
  blindTurns?: number;
  /** Applies Marked (player's next attack deals +50% damage). */
  appliesMarked?: boolean;
  /** Reduces monster Defense by this percentage (0-100) for rest of combat. */
  defShredPct?: number;
  /** Steals bonus Quarters or an unrolled item drop on hit (once per combat). */
  stealsLoot?: boolean;
  /** Dual-use: free 0-Minute skip vs normal monsters (up to maxDailyFreeSkips/day), or staggers a Boss (Stun + Marked). */
  freeSkipOrStaggerBoss?: boolean;
  maxDailyFreeSkips?: number;
  /** Security L10: extra damage multiplier when enemy is Stunned or Cited (e.g. 2). */
  bonusMultiplierIfStunnedOrCited?: number;
  /** Goth L10: secondary element for split dual-element nukes (e.g. Static + Perfume). */
  secondaryElement?: Element;
  /** Goth L10: refund this % of MP cost on overkill (e.g. 50). */
  refundMpPctOnOverkill?: number;
  /** Hustler L10: multi-hit barrage count (e.g. 3). */
  multiHitCount?: number;
  /** Hustler L10: all hits are guaranteed critical strikes. */
  guaranteedCrit?: boolean;
  /** Hustler L10: flat bonus dmg per hit = min(cap, floor(quarters / divisor)) without spending Quarters. */
  quartersDamageDivisor?: number;
  quartersDamageCap?: number;
  flavorHit?: string;
  flavorMiss?: string;
}

export interface SkillDef {
  id: string;
  name: string;
  playerClass: PlayerClass;
  unlockLevel: number;
  type: SkillType;
  mpCost: number;
  /** Optional additional MP cost equal to round(maxMp * mpCostPctMaxMp / 100) for high-tier ultimates. */
  mpCostPctMaxMp?: number;
  description: string;
  combat?: SkillCombatSpec;
  passiveModifiers?: StatModifiers;
  /** If set, unlocks Tier 2 and Tier 3 crafting recipes for this track. */
  unlocksCraftTrack?: OrganTrack;
  unlocksCraftMaxTier?: number;
  buff?: BuffDef;
}

export interface MonsterDrop {
  itemId: string;
  /** Base drop chance from 0 to 100. */
  chance: number;
}

export interface MonsterDef {
  id: string;
  name: string;
  zoneId: string;
  level: number;
  element: Element;
  maxHp: number;
  attack: number;
  defense: number;
  initiative: number;
  quartersMin: number;
  quartersMax: number;
  /** Total substats awarded on victory (distributed 50% prime, 25% each off-stat). */
  substats: number;
  drops: MonsterDrop[];
  isBoss?: boolean;
  /** True for the 3-phase final campaign boss in the Locked Management Office. */
  isFinalBoss?: boolean;
  description: string;
  attackMessages?: string[];
  defeatMessage?: string;
  /** Visual key for procedural SVG monster doodle (ignored by engine). */
  visualKey?: string;
}

export interface NonCombatOutcome {
  description: string;
  quarters?: number;
  items?: { itemId: string; quantity: number }[];
  substats?: Partial<Record<StatName, number>>;
  minutes?: number;
  organCost?: { track: OrganTrack; amount: number };
  organUpgrade?: { track: OrganTrack; bonus: number; label: string };
  healHp?: number;
  healMp?: number;
  buff?: BuffDef;
  unlockCompanionId?: string;
  questProgress?: { questId: string; amount: number };
  /** Opens one of the 5 Escalator Tower elemental security shutters. */
  opensShutter?: MallElement;
}

export interface NonCombatChoice {
  id: string;
  label: string;
  /** Optional class restriction or affinity. */
  requiredClass?: PlayerClass;
  /** Optional minimum elemental resistance required to select this choice (e.g. Tower Shutters). */
  requiredResistance?: {
    element: MallElement;
    amount: number;
  };
  /** Optional item ID required (in inventory or equipped) to select this choice. */
  requiredItemId?: string;
  /** If true, consumes 1x requiredItemId from inventory when chosen. */
  consumeRequiredItem?: boolean;
  /** Optional stat check. If omitted, `success` always runs. */
  statCheck?: {
    stat: StatName;
    difficulty: number;
  };
  success: NonCombatOutcome;
  failure?: NonCombatOutcome;
}

export interface NonCombatDef {
  id: string;
  title: string;
  zoneId: string;
  description: string;
  /** Optional condition: only trigger once per run. */
  oncePerRun?: boolean;
  /** Optional minimum character level to trigger this non-combat. */
  minLevel?: number;
  /** If true, triggers reliably once as soon as minLevel is met in this zone. */
  priorityAtMinLevel?: boolean;
  /** If set, marks this non-combat as one of the 5 Escalator Tower elemental shutters. */
  shutterElement?: MallElement;
  choices: NonCombatChoice[];
}

export interface ZoneDef {
  id: string;
  name: string;
  level: number;
  dominantElement: Element;
  description: string;
  unlockedByDefault?: boolean;
  /** Base non-combat trigger rate percentage (defaults to 15). */
  baseNonCombatRate?: number;
  monsterIds: string[];
  bossMonsterId?: string;
  nonCombatIds: string[];
  questId?: string;
}

export interface RecipeIngredient {
  itemId: string;
  quantity: number;
}

export type RecipeTrack = OrganTrack | 'gear' | 'combat';

export interface RecipeDef {
  id: string;
  name: string;
  tier: 1 | 2 | 3;
  track: RecipeTrack;
  outputItemId: string;
  outputQuantity: number;
  ingredients: RecipeIngredient[];
  /** Skill ID required to craft this recipe (for Tier 2/3 recipes). */
  requiredSkillId?: string;
  description: string;
}

export type CompanionRole =
  | 'item_drops'
  | 'quarters'
  | 'substats'
  | 'combat_damage'
  | 'post_combat_restore';

export interface CompanionDef {
  id: string;
  name: string;
  role: CompanionRole;
  description: string;
  flavorText: string;
}

export interface BossRequirement {
  /** Quest key item required in inventory before the boss spawns (never consumed on loss; re-earnable via zone non-combats). */
  requiredItemId?: string;
  /** Number of quest key items required (defaults to 1, e.g. 3 pieces). */
  requiredItemCount?: number;
  /** Minimum elemental resistance needed to survive entering the boss lair. */
  minResistance?: {
    element: MallElement;
    amount: number;
  };
  /** Human-readable prep hint displayed in the Directory / Info Desk / PA log. */
  hint: string;
}

export interface QuestClue {
  itemId: string;
  title: string;
  summary: string;
}

export interface DialogueLine {
  speaker: string;
  text: string;
}

export interface QuestStory {
  /** Named mall person helped by this quest. */
  npcName: string;
  /** Short role/tag for that person (e.g. "9-Year-Old Waiting for Mom"). */
  npcRole: string;
  /** Concrete 1-sentence summary of their funny/sad 1997 predicament. */
  problemSummary: string;
  /** 2-4 lines of dialogue shown when the quest unlocks/is offered. */
  offerLines: DialogueLine[];
  /** 2-4 lines of dialogue shown on turn-in / completion. */
  turnInLines: DialogueLine[];
}

export interface InfoDeskNpcDef {
  id: string;
  name: string;
  nameTag: string;
  catchphrase: string;
  greeting: string;
  throughline: string;
}

export interface QuestDef {
  id: string;
  name: string;
  zoneId: string;
  unlockLevel: number;
  description: string;
  completionText: string;
  /** Number of progress ticks needed (zone wins or NC quest progress). */
  targetProgress: number;
  /** If set, once progress >= targetProgress (and bossRequirement is met), the next adventure spawns this boss. */
  bossMonsterId?: string;
  /** If true, quest completes only when all 5 Escalator Tower elemental shutters are opened. */
  requiresAllShutters?: boolean;
  /** Optional prep requirement (elemental resistance and/or zone non-combat quest item) before boss spawns. */
  bossRequirement?: BossRequirement;
  /** Zone IDs unlocked when this quest completes. */
  unlocksZoneIds?: string[];
  /** Prerequisite quest ID that must be completed first. */
  prerequisiteQuestId?: string;
  rewardQuarters?: number;
  rewardItems?: { itemId: string; quantity: number }[];
  rewardSubstats?: number;
  unlocksCompanionId?: string;
  /** Mystery clue item & Case File note unlocked upon quest completion. */
  clue?: QuestClue;
  /** Story wrapper: named mall person, offer scene, and turn-in payoff scene. */
  story?: QuestStory;
}

export interface ShopItemEntry {
  itemId: string;
  price: number;
}

export interface ShopDef {
  id: string;
  name: string;
  description: string;
  /** Optional zone ID that must be unlocked before this shop opens. */
  unlockZoneId?: string;
  items: ShopItemEntry[];
}

export interface MallPerkDef {
  id: string;
  name: string;
  playerClass: PlayerClass;
  unlockLevel: number;
  description: string;
  modifiers: StatModifiers;
}

export interface StarterKitDef {
  weaponId?: string;
  items?: { itemId: string; quantity: number }[];
}

export interface RevealDefeatTaunt {
  taunt: string;
  hint: string;
}

export interface EpilogueEntry {
  npcName: string;
  role: string;
  line: string;
}

export interface RevealEndingContent {
  silverDollarText: string;
  paAnnouncement: string;
  epilogueIntro: string;
  epilogueLines: EpilogueEntry[];
  rewindBoothTeaser: string;
}

export interface RevealContent {
  villainName: string;
  villainTitle: string;
  villainDisplayName: string;
  crtBeatTitle: string;
  crtBeatLines: string[];
  chairTurnBeatTitle: string;
  backstoryLines: string[];
  clueCallbacks: Record<string, string>;
  clueFallbackLine: string;
  marleneBeatTitle: string;
  marleneBeatLines: DialogueLine[];
  phaseNames: { 1: string; 2: string; 3: string };
  phase2StartLine: string;
  phase2TelegraphLine: string;
  phase2UnleashLine: string;
  phase2CancelledLine: string;
  phase3HealLine: string;
  defeatTaunts: RevealDefeatTaunt[];
  ending: RevealEndingContent;
}

/**
 * Full content registry bundle passed into pure engine functions.
 * Keeping registries injected keeps the engine decoupled and trivially testable.
 */
export interface ContentRegistry {
  items: Record<string, ItemDef>;
  skills: Record<string, SkillDef>;
  mallPerks?: Record<string, MallPerkDef>;
  monsters: Record<string, MonsterDef>;
  nonCombats: Record<string, NonCombatDef>;
  zones: Record<string, ZoneDef>;
  recipes: Record<string, RecipeDef>;
  companions: Record<string, CompanionDef>;
  quests: Record<string, QuestDef>;
  shops: Record<string, ShopDef>;
  starterKits?: Record<PlayerClass, StarterKitDef>;
  reveal?: RevealContent;
}
