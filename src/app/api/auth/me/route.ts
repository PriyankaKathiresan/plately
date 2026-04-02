import { NextRequest, NextResponse } from "next/server";
import type { ApiResponse } from "@/types";

export async function GET(request: NextRequest) {
  const userId = request.headers.get("x-user-id");
  const email = request.headers.get("x-user-email");
  const name = request.headers.get("x-user-name");

  return NextResponse.json<ApiResponse>({
    success: true,
    data: { userId, email, name },
  });
}
