import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken, AUTH_COOKIE } from "@/lib/auth";
import Navbar from "@/components/layout/Navbar";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;

  if (!token) redirect("/login");

  let user: { name: string; email: string } | null = null;
  try {
    const payload = await verifyToken(token);
    user = { name: payload.name, email: payload.email };
  } catch {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar user={user} />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>
      <footer className="border-t border-[var(--border)] py-4 text-center text-xs text-[var(--neutral-400)]">
        Plately © {new Date().getFullYear()} — Plan smart, eat well 🍛
      </footer>
    </div>
  );
}
