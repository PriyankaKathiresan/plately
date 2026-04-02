"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import Button from "@/components/ui/Button";

interface NavbarProps {
  user: { name: string; email: string } | null;
}

const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/meal-plan", label: "Meal Plan" },
  { href: "/grocery", label: "Grocery List" },
];

export default function Navbar({ user }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-white/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg text-[var(--primary-600)]">
          <span className="text-2xl">🍱</span>
          Plately
        </Link>

        {/* Nav links */}
        {user && (
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-[var(--primary-50)] text-[var(--primary-600)]"
                    : "text-[var(--neutral-600)] hover:bg-[var(--neutral-100)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        {/* User / auth */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden sm:block text-sm text-[var(--neutral-500)] truncate max-w-[140px]">
                {user.name}
              </span>
              <Button
                variant="ghost"
                size="sm"
                loading={loggingOut}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          ) : (
            <Link href="/login">
              <Button size="sm">Sign In</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
