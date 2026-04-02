"use client";
import { useState, useEffect, useCallback } from "react";
import type { DayMeals } from "@/types";
import DayColumn from "@/components/meal-plan/DayColumn";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function MealPlanPage() {
  const [days, setDays] = useState<DayMeals[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  const fetchPlan = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/meal-plan");
      const data = await res.json();
      if (res.ok) {
        setDays(data.data?.days ?? null);
      } else {
        setDays(null);
      }
    } catch {
      setError("Failed to load meal plan.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPlan(); }, [fetchPlan]);

  async function generatePlan() {
    setGenerating(true);
    setError("");
    try {
      const res = await fetch("/api/meal-plan", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setDays(data.data?.days ?? null);
      } else {
        setError(data.error ?? "Generation failed");
      }
    } catch {
      setError("Failed to generate meal plan.");
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--neutral-900)]">Weekly Meal Plan</h1>
          <p className="text-sm text-[var(--neutral-500)] mt-0.5">
            3 meals × 7 days of diverse Indian cuisine
          </p>
        </div>
        <Button onClick={generatePlan} loading={generating} size="md">
          {days ? "🔄 Regenerate" : "✨ Plan My Week"}
        </Button>
      </div>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 rounded-lg px-4 py-3 border border-red-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-7 gap-3">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="h-9 rounded-lg bg-[var(--neutral-100)] animate-pulse" />
              {[0, 1, 2].map((j) => (
                <div key={j} className="h-36 rounded-xl bg-[var(--neutral-100)] animate-pulse" />
              ))}
            </div>
          ))}
        </div>
      ) : !days ? (
        <Card className="text-center py-16">
          <div className="text-5xl mb-4">🍽️</div>
          <h2 className="text-lg font-semibold text-[var(--neutral-800)]">No meal plan yet</h2>
          <p className="text-sm text-[var(--neutral-500)] mt-1 mb-6">
            Click the button above to generate your personalised weekly plan.
          </p>
          <Button onClick={generatePlan} loading={generating}>
            ✨ Plan My Week
          </Button>
        </Card>
      ) : (
        <>
          {/* Legend */}
          <div className="flex items-center gap-4 text-xs text-[var(--neutral-500)]">
            <span>🌅 Breakfast</span>
            <span>☀️ Lunch</span>
            <span>🌙 Dinner</span>
          </div>

          {/* 7-day grid */}
          <div className="overflow-x-auto pb-2">
            <div className="grid grid-cols-7 gap-3 min-w-[800px]">
              {days.map((day) => (
                <DayColumn key={day.day} day={day} />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
