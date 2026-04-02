"use client";
import { useState, useEffect, useCallback } from "react";
import type { GroceryItem, NutritionSummary } from "@/types";
import Checkbox from "@/components/ui/Checkbox";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import NutritionSummaryCard from "@/components/nutrition/NutritionSummaryCard";
import Link from "next/link";

interface GroceryData {
  groceryList: GroceryItem[];
  nutrition: NutritionSummary;
}

export default function GroceryPage() {
  const [data, setData] = useState<GroceryData | null>(null);
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/grocery-list");
      const json = await res.json();
      if (res.ok) {
        setData(json.data);
        setChecked(new Set());
      } else {
        setError(json.error ?? "Failed to load grocery list");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  function toggle(idx: number) {
    setChecked((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  }

  function uncheckAll() { setChecked(new Set()); }
  function checkAll() {
    if (!data) return;
    setChecked(new Set(data.groceryList.map((_, i) => i)));
  }

  const totalItems = data?.groceryList.length ?? 0;
  const checkedCount = checked.size;

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--neutral-900)]">Grocery List</h1>
        <p className="text-sm text-[var(--neutral-500)] mt-0.5">
          All ingredients for your weekly meal plan, combined and sorted
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-12 rounded-xl bg-[var(--neutral-100)] animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <Card className="text-center py-12">
          <div className="text-4xl mb-3">🛒</div>
          <p className="text-[var(--neutral-600)] mb-4">{error}</p>
          <Link href="/meal-plan">
            <Button>Generate a Meal Plan first</Button>
          </Link>
        </Card>
      ) : data && (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Grocery checklist */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Progress bar */}
            <Card padding="sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[var(--neutral-700)]">
                  {checkedCount} / {totalItems} items
                </span>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={checkAll}>
                    Check All
                  </Button>
                  <Button variant="ghost" size="sm" onClick={uncheckAll}>
                    Uncheck All
                  </Button>
                </div>
              </div>
              <div className="h-2 rounded-full bg-[var(--neutral-100)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--primary-500)] transition-all duration-300"
                  style={{ width: totalItems ? `${(checkedCount / totalItems) * 100}%` : "0%" }}
                />
              </div>
            </Card>

            {/* Items */}
            <Card padding="none" className="divide-y divide-[var(--border)]">
              {data.groceryList.map((item, idx) => (
                <div key={idx} className="px-4 py-3">
                  <Checkbox
                    label={item.name}
                    sublabel={`${item.quantity} ${item.unit}`}
                    checked={checked.has(idx)}
                    onChange={() => toggle(idx)}
                  />
                </div>
              ))}
            </Card>
          </div>

          {/* Nutrition sidebar */}
          <div className="lg:col-span-1">
            <NutritionSummaryCard summary={data.nutrition} />
          </div>
        </div>
      )}
    </div>
  );
}
