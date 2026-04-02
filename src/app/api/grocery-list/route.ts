import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import MealPlan from "@/models/MealPlan";
import { aggregateIngredients } from "@/services/ingredientAggregator";
import { calculateNutritionSummary } from "@/services/nutritionCalculator";
import type { ApiResponse, DayMeals } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get("x-user-id")!;
    await connectDB();

    const plan = await MealPlan.findOne({ userId })
      .sort({ createdAt: -1 })
      .populate("days.breakfast days.lunch days.dinner")
      .lean();

    if (!plan) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "No meal plan found. Generate one first!" },
        { status: 404 }
      );
    }

    const days = plan.days as unknown as DayMeals[];
    const groceryList = aggregateIngredients(days);
    const nutrition = calculateNutritionSummary(days);

    return NextResponse.json<ApiResponse>({
      success: true,
      data: { groceryList, nutrition },
    });
  } catch (err) {
    console.error("[grocery-list GET]", err);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to generate grocery list" },
      { status: 500 }
    );
  }
}
