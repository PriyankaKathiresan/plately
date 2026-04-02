import { NextResponse } from "next/server";
import { AUTH_COOKIE } from "@/lib/auth";
import type { ApiResponse } from "@/types";

export async function POST() {
  const response = NextResponse.json<ApiResponse>(
    { success: true, message: "Logged out successfully" },
    { status: 200 }
  );

  response.cookies.set(AUTH_COOKIE, "", {
    httpOnly: true,
    expires: new Date(0),
    path: "/",
  });

  return response;
}
