import type { ContentRegistry, RecipeDef } from '../content/types';
import type { ActionResult, GameState } from './state';
import { addItem, appendLog, getItemCount, removeItem } from './state';

export interface RecipeStatus {
  recipe: RecipeDef;
  unlocked: boolean;
  hasIngredients: boolean;
  canCraft: boolean;
  reason?: string;
}

export function isRecipeUnlocked(
  state: GameState,
  recipe: RecipeDef,
  content: ContentRegistry,
): boolean {
  if (recipe.tier <= 1 && !recipe.requiredSkillId) {
    return true;
  }

  if (recipe.requiredSkillId) {
    if (state.learnedSkillIds.includes(recipe.requiredSkillId)) {
      return true;
    }
  }

  // Also allow track-level crafting passives (e.g., Food Court Clearance unlocks Tier 2 & 3 Food)
  if (
    recipe.track === 'stomach' ||
    recipe.track === 'liver' ||
    recipe.track === 'jitters'
  ) {
    for (const skillId of state.learnedSkillIds) {
      const skill = content.skills[skillId];
      if (
        skill?.unlocksCraftTrack === recipe.track &&
        (skill.unlocksCraftMaxTier ?? 3) >= recipe.tier
      ) {
        return true;
      }
    }
  }

  return false;
}

export function hasRecipeIngredients(
  state: GameState,
  recipe: RecipeDef,
): boolean {
  return recipe.ingredients.every(
    (ing) => getItemCount(state, ing.itemId) >= ing.quantity,
  );
}

export function getRecipeStatus(
  state: GameState,
  recipeId: string,
  content: ContentRegistry,
): RecipeStatus | null {
  const recipe = content.recipes[recipeId];
  if (!recipe) return null;

  const unlocked = isRecipeUnlocked(state, recipe, content);
  const hasIngredients = hasRecipeIngredients(state, recipe);

  let reason: string | undefined;
  if (!unlocked) {
    const reqSkillName = recipe.requiredSkillId
      ? content.skills[recipe.requiredSkillId]?.name ?? recipe.requiredSkillId
      : `Tier ${recipe.tier} crafting skill`;
    reason = `Requires skill: ${reqSkillName}.`;
  } else if (!hasIngredients) {
    reason = 'Missing required ingredients.';
  }

  return {
    recipe,
    unlocked,
    hasIngredients,
    canCraft: unlocked && hasIngredients,
    reason,
  };
}

export function listRecipesWithStatus(
  state: GameState,
  content: ContentRegistry,
): RecipeStatus[] {
  return Object.values(content.recipes)
    .map((r) => getRecipeStatus(state, r.id, content))
    .filter((s): s is RecipeStatus => s !== null);
}

export function craftRecipe(
  state: GameState,
  recipeId: string,
  content: ContentRegistry,
): ActionResult<{ itemId: string; quantity: number }> {
  if (state.activeCombat) {
    return {
      ok: false,
      error: 'You cannot craft in the middle of combat.',
      messages: [],
    };
  }
  const status = getRecipeStatus(state, recipeId, content);
  if (!status) {
    return { ok: false, error: `Unknown recipe: ${recipeId}`, messages: [] };
  }
  if (!status.canCraft) {
    return { ok: false, error: status.reason ?? 'Cannot craft recipe.', messages: [] };
  }

  const { recipe } = status;
  for (const ing of recipe.ingredients) {
    removeItem(state, ing.itemId, ing.quantity);
  }
  const qty = Math.max(1, recipe.outputQuantity);
  addItem(state, recipe.outputItemId, qty);

  const outName = content.items[recipe.outputItemId]?.name ?? recipe.outputItemId;
  const msg = `Crafted ${qty}x ${outName}!`;
  appendLog(state, msg, 'loot');
  return {
    ok: true,
    messages: [msg],
    data: { itemId: recipe.outputItemId, quantity: qty },
  };
}
