import mongoose, { Schema, Document, Model, Types } from "mongoose";
import type { DayOfWeek } from "@/types";

export interface DayMealsDocument {
  day: DayOfWeek;
  breakfast: Types.ObjectId;
  lunch: Types.ObjectId;
  dinner: Types.ObjectId;
}

export interface IMealPlanDocument extends Document {
  userId: Types.ObjectId;
  weekStartDate: Date;
  days: DayMealsDocument[];
  createdAt: Date;
  updatedAt: Date;
}

const DayMealsSchema = new Schema<DayMealsDocument>(
  {
    day: {
      type: String,
      required: true,
      enum: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
    },
    breakfast: { type: Schema.Types.ObjectId, ref: "Recipe", required: true },
    lunch: { type: Schema.Types.ObjectId, ref: "Recipe", required: true },
    dinner: { type: Schema.Types.ObjectId, ref: "Recipe", required: true },
  },
  { _id: false }
);

const MealPlanSchema = new Schema<IMealPlanDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    weekStartDate: { type: Date, required: true },
    days: { type: [DayMealsSchema], required: true },
  },
  { timestamps: true }
);

// One plan per user per week
MealPlanSchema.index({ userId: 1, weekStartDate: 1 }, { unique: true });

const MealPlan: Model<IMealPlanDocument> =
  mongoose.models.MealPlan ??
  mongoose.model<IMealPlanDocument>("MealPlan", MealPlanSchema);

export default MealPlan;
