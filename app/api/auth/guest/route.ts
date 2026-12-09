import { NextResponse } from "next/server";
import { createGuestUser, getSessionUser, setSessionCookie } from "@/lib/auth";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";

export async function POST(request: Request) {
  try {
    const existing = await getSessionUser();
    if (existing) {
      return NextResponse.json({ user: existing });
    }
    const rl = await checkApiRateLimit(request, { scope: "auth_guest", limit: 12, windowSec: 900 });
    if (!rl.allowed) {
      return rateLimitErrorResponse(rl, "Too many guest session requests. Please wait a moment and retry.");
    }
    const { user, token } = await createGuestUser(request);
    await setSessionCookie(token);
    return NextResponse.json({ user }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create guest session." }, { status: 500 });
  }
}
