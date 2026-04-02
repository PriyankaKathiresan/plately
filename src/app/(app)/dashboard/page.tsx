import { cookies } from "next/headers";
import { verifyToken, AUTH_COOKIE } from "@/lib/auth";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const features = [
  {
    icon: "📅",
    title: "Weekly Meal Plan",
    desc: "Auto-generate a balanced 7-day plan with diverse Indian recipes.",
    href: "/meal-plan",
    cta: "View Plan",
    color: "var(--primary-500)",
    bg: "var(--primary-50)",
  },
  {
    icon: "🛒",
    title: "Grocery List",
    desc: "Aggregated checklist of all ingredients for the week.",
    href: "/grocery",
    cta: "See List",
    color: "var(--secondary-500)",
    bg: "var(--secondary-50)",
  },
  {
    icon: "📊",
    title: "Nutrition Summary",
    desc: "Weekly calories, protein, carbs and fat breakdown.",
    href: "/grocery",
    cta: "View Nutrition",
    color: "#f59e0b",
    bg: "#fffbeb",
  },
];

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value!;
  const payload = await verifyToken(token);

  return (
    <div className="flex flex-col gap-8">
      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-700)] p-8 text-white">
        <p className="text-primary-100 text-sm font-medium mb-1">Welcome back 👋</p>
        <h1 className="text-3xl font-bold">{payload.name}</h1>
        <p className="mt-2 text-white/80 max-w-md">
          Plan your week&apos;s Indian meals, build your grocery list, and track your nutrition — all in one place.
        </p>
        <div className="mt-6">
          <Link href="/meal-plan">
            <Button variant="secondary" size="lg">
              Plan My Week →
            </Button>
          </Link>
        </div>
      </section>

      {/* Feature cards */}
      <section>
        <h2 className="text-lg font-bold text-[var(--neutral-800)] mb-4">What would you like to do?</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {features.map((f) => (
            <Card key={f.title} className="flex flex-col gap-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: f.bg }}
              >
                {f.icon}
              </div>
              <div>
                <h3 className="font-semibold text-[var(--neutral-900)]">{f.title}</h3>
                <p className="text-sm text-[var(--neutral-500)] mt-0.5">{f.desc}</p>
              </div>
              <div className="mt-auto">
                <Link href={f.href}>
                  <Button variant="outline" size="sm">
                    {f.cta}
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Quick tips */}
      <section>
        <Card className="bg-[var(--neutral-50)]">
          <h2 className="font-semibold text-[var(--neutral-800)] mb-3">💡 Tips</h2>
          <ul className="text-sm text-[var(--neutral-600)] space-y-2">
            <li>→ Generate your meal plan to get started — it picks 3 meals × 7 days with no repeats.</li>
            <li>→ Visit the Grocery List page after generating a plan to see aggregated ingredients.</li>
            <li>→ Nutrition data is per serving — adjust portions as needed.</li>
          </ul>
        </Card>
      </section>
    </div>
  );
}
