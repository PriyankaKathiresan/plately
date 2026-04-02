"use client";
import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

const base =
  "inline-flex items-center justify-center font-medium rounded-lg transition-all focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--primary-500)] text-white hover:bg-[var(--primary-600)] active:bg-[var(--primary-700)] focus-visible:outline-[var(--primary-500)] shadow-sm",
  secondary:
    "bg-[var(--secondary-500)] text-white hover:bg-[var(--secondary-600)] active:bg-[var(--secondary-700)] focus-visible:outline-[var(--secondary-500)] shadow-sm",
  outline:
    "border border-[var(--primary-500)] text-[var(--primary-600)] hover:bg-[var(--primary-50)] active:bg-[var(--primary-100)] focus-visible:outline-[var(--primary-500)]",
  ghost:
    "text-[var(--neutral-700)] hover:bg-[var(--neutral-100)] active:bg-[var(--neutral-200)] focus-visible:outline-[var(--neutral-400)]",
  danger:
    "bg-red-500 text-white hover:bg-red-600 active:bg-red-700 focus-visible:outline-red-500 shadow-sm",
};

const sizes: Record<Size, string> = {
  sm: "text-sm px-3 py-1.5 gap-1.5",
  md: "text-sm px-4 py-2 gap-2",
  lg: "text-base px-6 py-3 gap-2",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "primary", size = "md", loading = false, children, disabled, className = "", ...props },
    ref
  ) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      )}
      {children}
    </button>
  )
);
Button.displayName = "Button";
export default Button;
