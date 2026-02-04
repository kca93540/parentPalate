import { Recipe } from '@/lib/data/recipes';
import { CartItem, HouseholdProfile } from '@/lib/types';
import { getHouseholdFactor, scaleQuantity } from './scaling';
import { dedupeCartItems, normalizeCartUnits } from './normalize';

export function buildCartItems(recipes: Recipe[], household: HouseholdProfile): CartItem[] {
  const householdFactor = getHouseholdFactor(household);

  const scaled = recipes.flatMap((recipe) =>
    recipe.ingredients.map((ingredient) => ({
      name: ingredient.name,
      quantity: scaleQuantity(ingredient.quantity, recipe.baseServings, householdFactor),
      unit: ingredient.unit,
      sourceRecipes: [recipe.title]
    }))
  );

  const normalized = normalizeCartUnits(scaled);
  return dedupeCartItems(normalized);
}

export function mergeCartItems(existing: CartItem[], incoming: CartItem[]) {
  return dedupeCartItems([...existing, ...incoming]);
}
