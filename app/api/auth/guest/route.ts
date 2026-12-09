import { NextResponse } from "next/server";
import { createGuestUser, getSessionUser, setSessionCookie } from "@/lib/auth";

export async function POST() {
  try {
    const existing = await getSessionUser();
    if (existing) {
      return NextResponse.json({ user: existing });
    }
    const { user, token } = await createGuestUser();
    await setSessionCookie(token);
    return NextResponse.json({ user }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create guest session." }, { status: 500 });
  }
}
