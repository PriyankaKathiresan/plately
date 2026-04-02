import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Recipe from "@/models/Recipe";
import type { ApiResponse, MealType, CuisineType } from "@/types";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = request.nextUrl;
    const mealType = searchParams.get("mealType") as MealType | null;
    const cuisine = searchParams.get("cuisine") as CuisineType | null;
    const isVeg = searchParams.get("isVeg");
    const search = searchParams.get("search");
    const limit = Math.min(parseInt(searchParams.get("limit") ?? "50"), 100);
    const page = Math.max(parseInt(searchParams.get("page") ?? "1"), 1);

    const filter: Record<string, unknown> = {};

    if (mealType) filter.mealType = mealType;
    if (cuisine) filter.cuisine = cuisine;
    if (isVeg === "true") filter.isVeg = true;
    if (isVeg === "false") filter.isVeg = false;
    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    const [recipes, total] = await Promise.all([
      Recipe.find(filter)
        .select("-steps")
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Recipe.countDocuments(filter),
    ]);

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        recipes,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  } catch (err) {
    console.error("[recipes GET]", err);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to fetch recipes" },
      { status: 500 }
    );
  }
}
