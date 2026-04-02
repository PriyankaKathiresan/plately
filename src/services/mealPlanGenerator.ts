import type { IRecipe, DayMeals, DayOfWeek } from "@/types";

const DAYS: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/**
 * Fisher-Yates shuffle — returns a new shuffled array.
 */
function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Pick `count` unique items from an array (shuffled first).
 * Throws if not enough items are available.
 */
function pickUnique<T>(pool: T[], count: number): T[] {
  if (pool.length < count) {
    throw new Error(
      `Not enough items in pool. Need ${count}, have ${pool.length}.`
    );
  }
  return shuffle(pool).slice(0, count);
}

export interface MealPools {
  breakfasts: IRecipe[];
  lunches: IRecipe[];
  dinners: IRecipe[];
}

/**
 * Generate a 7-day meal plan with no duplicate recipes within each slot.
 */
export function generateWeeklyPlan(pools: MealPools): DayMeals[] {
  const breakfasts = pickUnique(pools.breakfasts, 7);
  const lunches = pickUnique(pools.lunches, 7);
  const dinners = pickUnique(pools.dinners, 7);

  return DAYS.map((day, i) => ({
    day,
    breakfast: breakfasts[i],
    lunch: lunches[i],
    dinner: dinners[i],
  }));
}
