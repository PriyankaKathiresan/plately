// ─── User ────────────────────────────────────────────────────
export interface IUser {
  _id: string;
  name: string;
  email: string;
  createdAt: Date;
}

export interface AuthPayload {
  userId: string;
  email: string;
  name: string;
}

// ─── Nutrition ───────────────────────────────────────────────
export interface Nutrition {
  calories: number;
  protein: number;  // grams
  carbs: number;    // grams
  fat: number;      // grams
}

// ─── Recipe ──────────────────────────────────────────────────
export type CuisineType =
  | "North Indian"
  | "South Indian"
  | "East Indian"
  | "West Indian"
  | "Street Food"
  | "Dessert"
  | "Breakfast";

export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface RecipeStep {
  stepNumber: number;
  instruction: string;
}

export interface IRecipe {
  _id: string;
  name: string;
  cuisine: CuisineType;
  mealType: MealType;
  ingredients: Ingredient[];
  steps: RecipeStep[];
  nutrition: Nutrition;
  servings: number;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  imageUrl?: string;
  tags: string[];
  isVeg: boolean;
}

// ─── Meal Plan ───────────────────────────────────────────────
export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface DayMeals {
  day: DayOfWeek;
  breakfast: IRecipe;
  lunch: IRecipe;
  dinner: IRecipe;
}

export interface IMealPlan {
  _id: string;
  userId: string;
  weekStartDate: Date;
  days: DayMeals[];
  createdAt: Date;
}

// ─── Grocery List ────────────────────────────────────────────
export interface GroceryItem {
  name: string;
  quantity: number;
  unit: string;
  checked: boolean;
}

// ─── Nutrition Summary ───────────────────────────────────────
export interface NutritionSummary {
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  dailyAverage: Nutrition;
}

// ─── API Response ────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
