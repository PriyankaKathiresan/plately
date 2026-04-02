import type { DayMeals } from "@/types";
import RecipeCard from "./RecipeCard";

interface DayColumnProps {
  day: DayMeals;
}

export default function DayColumn({ day }: DayColumnProps) {
  return (
    <div className="flex flex-col gap-3 min-w-0">
      <h3 className="font-bold text-sm text-center text-[var(--neutral-700)] bg-[var(--neutral-100)] rounded-lg py-2">
        {day.day.slice(0, 3).toUpperCase()}
      </h3>
      <RecipeCard recipe={day.breakfast} slot="breakfast" />
      <RecipeCard recipe={day.lunch} slot="lunch" />
      <RecipeCard recipe={day.dinner} slot="dinner" />
    </div>
  );
}
