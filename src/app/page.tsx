import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { verifyToken, AUTH_COOKIE } from "@/lib/auth";

export default async function RootPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;

  if (token) {
    try {
      await verifyToken(token);
      redirect("/dashboard");
    } catch {
      // invalid token — fall through to login
    }
  }
  redirect("/login");
}
