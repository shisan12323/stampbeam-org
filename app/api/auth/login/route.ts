import { NextResponse } from "next/server";
import { loginUser, setSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const result = await loginUser(body.email || "", body.password || "");
    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }
    await setSessionCookie(result.token);
    return NextResponse.json({ user: result.user });
  } catch {
    return NextResponse.json({ error: "Sign-in failed." }, { status: 500 });
  }
}
