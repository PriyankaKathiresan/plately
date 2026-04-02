"use client";
import { InputHTMLAttributes } from "react";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  sublabel?: string;
}

export default function Checkbox({ label, sublabel, className = "", ...props }: CheckboxProps) {
  return (
    <label className={`flex items-start gap-3 cursor-pointer group ${className}`}>
      <div className="relative mt-0.5">
        <input
          type="checkbox"
          className="peer sr-only"
          {...props}
        />
        <div className="w-5 h-5 rounded border-2 border-[var(--neutral-300)] bg-white
          peer-checked:bg-[var(--primary-500)] peer-checked:border-[var(--primary-500)]
          peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--primary-500)] peer-focus-visible:ring-offset-1
          group-hover:border-[var(--primary-400)] transition-all flex items-center justify-center">
          <svg
            className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 hidden"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {/* checkmark overlay using CSS */}
        <svg
          className="absolute inset-0 w-5 h-5 text-white pointer-events-none scale-0 peer-checked:scale-100 transition-transform"
          viewBox="0 0 20 20"
          fill="none"
        >
          <path d="M5 10l3.5 3.5L15 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <span className={`text-sm font-medium transition-colors ${props.checked ? "line-through text-[var(--neutral-400)]" : "text-[var(--neutral-800)]"}`}>
          {label}
        </span>
        {sublabel && (
          <p className="text-xs text-[var(--neutral-500)] mt-0.5">{sublabel}</p>
        )}
      </div>
    </label>
  );
}
