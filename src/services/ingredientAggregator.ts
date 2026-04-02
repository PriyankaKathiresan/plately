import type { GroceryItem, DayMeals, Ingredient } from "@/types";

/**
 * Normalize ingredient names for consistent grouping
 * (lowercase, trimmed, singular-ish).
 */
function normalizeKey(name: string): string {
  return name.toLowerCase().trim().replace(/\s+/g, " ");
}

/**
 * Aggregate all ingredients from a 7-day meal plan into a grocery checklist.
 * Quantities with the same unit are summed; different units stay separate.
 */
export function aggregateIngredients(days: DayMeals[]): GroceryItem[] {
  // Map key: "ingredient-name||unit"
  const map = new Map<string, GroceryItem>();

  for (const day of days) {
    const allRecipes = [day.breakfast, day.lunch, day.dinner];

    for (const recipe of allRecipes) {
      for (const ing of recipe.ingredients as Ingredient[]) {
        const nameKey = normalizeKey(ing.name);
        const mapKey = `${nameKey}||${ing.unit.toLowerCase().trim()}`;

        if (map.has(mapKey)) {
          const existing = map.get(mapKey)!;
          existing.quantity = parseFloat(
            (existing.quantity + ing.quantity).toFixed(3)
          );
        } else {
          map.set(mapKey, {
            name: ing.name.trim(),
            quantity: ing.quantity,
            unit: ing.unit,
            checked: false,
          });
        }
      }
    }
  }

  // Sort alphabetically for a clean checklist
  return Array.from(map.values()).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}
