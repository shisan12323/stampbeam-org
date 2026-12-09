import { NextResponse } from "next/server";
import { registerUser, setSessionCookie } from "@/lib/auth";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";

export async function POST(request: Request) {
  try {
    const rl = await checkApiRateLimit(request, { scope: "auth_register", limit: 12, windowSec: 900 });
    if (!rl.allowed) {
      return rateLimitErrorResponse(rl, "Too many registration attempts. Please try again in a few minutes.");
    }
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      displayName?: string;
    };
    const result = await registerUser(body.email || "", body.password || "", body.displayName, request);
    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }
    await setSessionCookie(result.token);
    return NextResponse.json({ user: result.user }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Registration failed." }, { status: 500 });
  }
}
