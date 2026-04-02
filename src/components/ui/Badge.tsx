type Color = "orange" | "teal" | "gray" | "green" | "red";

interface BadgeProps {
  children: React.ReactNode;
  color?: Color;
  className?: string;
}

const colors: Record<Color, string> = {
  orange: "bg-[var(--primary-100)] text-[var(--primary-700)]",
  teal: "bg-[var(--secondary-100)] text-[var(--secondary-700)]",
  gray: "bg-[var(--neutral-100)] text-[var(--neutral-600)]",
  green: "bg-green-100 text-green-700",
  red: "bg-red-100 text-red-700",
};

export default function Badge({ children, color = "gray", className = "" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${colors[color]} ${className}`}>
      {children}
    </span>
  );
}
