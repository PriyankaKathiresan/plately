import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Recipe from "@/models/Recipe";
import MealPlan from "@/models/MealPlan";
import { generateWeeklyPlan } from "@/services/mealPlanGenerator";
import type { ApiResponse, IRecipe } from "@/types";

// GET  /api/meal-plan  — fetch the latest plan for the authed user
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

    return NextResponse.json<ApiResponse>({ success: true, data: plan });
  } catch (err) {
    console.error("[meal-plan GET]", err);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to fetch meal plan" },
      { status: 500 }
    );
  }
}

// POST /api/meal-plan  — generate (or regenerate) a weekly plan
export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get("x-user-id")!;
    await connectDB();

    // Fetch enough recipes in each meal slot for variety
    const [breakfasts, lunches, dinners] = await Promise.all([
      Recipe.find({ mealType: "breakfast" }).lean() as unknown as IRecipe[],
      Recipe.find({ mealType: "lunch" }).lean() as unknown as IRecipe[],
      Recipe.find({ mealType: "dinner" }).lean() as unknown as IRecipe[],
    ]);

    if (breakfasts.length < 7 || lunches.length < 7 || dinners.length < 7) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error:
            "Not enough recipes in the database. Please run the seed script first.",
        },
        { status: 422 }
      );
    }

    const days = generateWeeklyPlan({ breakfasts, lunches, dinners });

    // Compute the start of the current week (Monday)
    const now = new Date();
    const day = now.getDay(); // 0=Sun
    const mondayOffset = day === 0 ? -6 : 1 - day;
    const weekStartDate = new Date(now);
    weekStartDate.setDate(now.getDate() + mondayOffset);
    weekStartDate.setHours(0, 0, 0, 0);

    // Upsert: replace existing plan for this week
    const plan = await MealPlan.findOneAndUpdate(
      { userId, weekStartDate },
      {
        userId,
        weekStartDate,
        days: days.map((d) => ({
          day: d.day,
          breakfast: (d.breakfast as IRecipe)._id,
          lunch: (d.lunch as IRecipe)._id,
          dinner: (d.dinner as IRecipe)._id,
        })),
      },
      { upsert: true, new: true }
    )
      .populate("days.breakfast days.lunch days.dinner")
      .lean();

    return NextResponse.json<ApiResponse>(
      { success: true, data: plan, message: "Weekly meal plan generated!" },
      { status: 201 }
    );
  } catch (err) {
    console.error("[meal-plan POST]", err);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to generate meal plan" },
      { status: 500 }
    );
  }
}
