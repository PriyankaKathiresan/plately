import type { IRecipe } from "@/types";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

interface RecipeCardProps {
  recipe: IRecipe;
  slot: "breakfast" | "lunch" | "dinner";
}

const slotColors: Record<string, "orange" | "teal" | "gray"> = {
  breakfast: "orange",
  lunch: "teal",
  dinner: "gray",
};

const slotIcons: Record<string, string> = {
  breakfast: "🌅",
  lunch: "☀️",
  dinner: "🌙",
};

export default function RecipeCard({ recipe, slot }: RecipeCardProps) {
  return (
    <Card padding="sm" className="flex flex-col gap-2 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-base">{slotIcons[slot]}</span>
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--neutral-400)]">
            {slot}
          </span>
        </div>
        {recipe.isVeg ? (
          <Badge color="green">🟢 Veg</Badge>
        ) : (
          <Badge color="red">🔴 Non-veg</Badge>
        )}
      </div>

      <h3 className="font-semibold text-sm text-[var(--neutral-900)] leading-snug">
        {recipe.name}
      </h3>

      <Badge color={slotColors[slot]}>{recipe.cuisine}</Badge>

      <div className="grid grid-cols-4 gap-1 mt-1 pt-2 border-t border-[var(--border)]">
        {[
          { label: "Cal", value: recipe.nutrition.calories },
          { label: "P", value: `${recipe.nutrition.protein}g` },
          { label: "C", value: `${recipe.nutrition.carbs}g` },
          { label: "F", value: `${recipe.nutrition.fat}g` },
        ].map(({ label, value }) => (
          <div key={label} className="text-center">
            <p className="text-xs font-bold text-[var(--neutral-700)]">{value}</p>
            <p className="text-[10px] text-[var(--neutral-400)]">{label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
