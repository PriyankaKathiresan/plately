import type { NutritionSummary } from "@/types";
import Card from "@/components/ui/Card";
import NutritionBar from "./NutritionBar";

interface Props {
  summary: NutritionSummary;
}

export default function NutritionSummaryCard({ summary }: Props) {
  const { dailyAverage } = summary;

  return (
    <Card>
      <h2 className="text-base font-bold text-[var(--neutral-900)] mb-4">
        📊 Weekly Nutrition Summary
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Calories", value: summary.totalCalories, unit: " kcal", color: "var(--primary-500)" },
          { label: "Total Protein", value: summary.totalProtein, unit: "g", color: "var(--secondary-500)" },
          { label: "Total Carbs", value: summary.totalCarbs, unit: "g", color: "#f59e0b" },
          { label: "Total Fat", value: summary.totalFat, unit: "g", color: "#8b5cf6" },
        ].map(({ label, value, unit, color }) => (
          <div key={label} className="text-center p-3 rounded-xl bg-[var(--neutral-50)]">
            <p className="text-2xl font-bold" style={{ color }}>
              {value.toLocaleString()}
            </p>
            <p className="text-xs text-[var(--neutral-500)] mt-0.5">{unit}</p>
            <p className="text-xs text-[var(--neutral-400)] mt-1">{label}</p>
          </div>
        ))}
      </div>

      <h3 className="text-sm font-semibold text-[var(--neutral-600)] mb-3">Daily Average</h3>
      <div className="flex flex-col gap-3">
        <NutritionBar label="Calories" value={dailyAverage.calories} unit=" kcal" max={2500} color="var(--primary-500)" />
        <NutritionBar label="Protein" value={dailyAverage.protein} unit="g" max={150} color="var(--secondary-500)" />
        <NutritionBar label="Carbs" value={dailyAverage.carbs} unit="g" max={350} color="#f59e0b" />
        <NutritionBar label="Fat" value={dailyAverage.fat} unit="g" max={100} color="#8b5cf6" />
      </div>
    </Card>
  );
}
