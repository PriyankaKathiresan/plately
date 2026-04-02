interface NutritionBarProps {
  label: string;
  value: number;
  unit: string;
  max: number;
  color: string;
}

export default function NutritionBar({ label, value, unit, max, color }: NutritionBarProps) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-[var(--neutral-700)]">{label}</span>
        <span className="font-bold text-[var(--neutral-900)]">
          {value.toLocaleString()}{unit}
        </span>
      </div>
      <div className="h-2 rounded-full bg-[var(--neutral-100)] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
