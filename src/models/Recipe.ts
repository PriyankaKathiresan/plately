import mongoose, { Schema, Document, Model } from "mongoose";
import type { CuisineType, MealType, Ingredient, RecipeStep, Nutrition } from "@/types";

export interface IRecipeDocument extends Document {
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

const IngredientSchema = new Schema<Ingredient>(
  {
    name: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 0 },
    unit: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const StepSchema = new Schema<RecipeStep>(
  {
    stepNumber: { type: Number, required: true },
    instruction: { type: String, required: true },
  },
  { _id: false }
);

const NutritionSchema = new Schema<Nutrition>(
  {
    calories: { type: Number, required: true, min: 0 },
    protein: { type: Number, required: true, min: 0 },
    carbs: { type: Number, required: true, min: 0 },
    fat: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const RecipeSchema = new Schema<IRecipeDocument>(
  {
    name: { type: String, required: true, trim: true, index: true },
    cuisine: {
      type: String,
      required: true,
      enum: [
        "North Indian",
        "South Indian",
        "East Indian",
        "West Indian",
        "Street Food",
        "Dessert",
        "Breakfast",
      ],
    },
    mealType: {
      type: String,
      required: true,
      enum: ["breakfast", "lunch", "dinner", "snack"],
      index: true,
    },
    ingredients: { type: [IngredientSchema], required: true },
    steps: { type: [StepSchema], default: [] },
    nutrition: { type: NutritionSchema, required: true },
    servings: { type: Number, required: true, default: 2, min: 1 },
    prepTimeMinutes: { type: Number, required: true, min: 0 },
    cookTimeMinutes: { type: Number, required: true, min: 0 },
    imageUrl: { type: String },
    tags: { type: [String], default: [] },
    isVeg: { type: Boolean, required: true, default: true },
  },
  { timestamps: true }
);

RecipeSchema.index({ cuisine: 1, mealType: 1 });

const Recipe: Model<IRecipeDocument> =
  mongoose.models.Recipe ??
  mongoose.model<IRecipeDocument>("Recipe", RecipeSchema);

export default Recipe;
