import type { DayMeals, Nutrition, NutritionSummary } from "@/types";

function round(n: number): number {
  return Math.round(n * 10) / 10;
}

/**
 * Calculate weekly nutrition totals and daily averages from a meal plan.
 */
export function calculateNutritionSummary(days: DayMeals[]): NutritionSummary {
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;

  for (const day of days) {
    const meals = [day.breakfast, day.lunch, day.dinner];
    for (const recipe of meals) {
      const n = recipe.nutrition as Nutrition;
      totalCalories += n.calories;
      totalProtein += n.protein;
      totalCarbs += n.carbs;
      totalFat += n.fat;
    }
  }

  const numDays = days.length || 7;

  return {
    totalCalories: round(totalCalories),
    totalProtein: round(totalProtein),
    totalCarbs: round(totalCarbs),
    totalFat: round(totalFat),
    dailyAverage: {
      calories: round(totalCalories / numDays),
      protein: round(totalProtein / numDays),
      carbs: round(totalCarbs / numDays),
      fat: round(totalFat / numDays),
    },
  };
}
