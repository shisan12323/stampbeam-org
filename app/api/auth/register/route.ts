import { NextResponse } from "next/server";
import { registerUser, setSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      displayName?: string;
    };
    const result = await registerUser(body.email || "", body.password || "", body.displayName);
    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }
    await setSessionCookie(result.token);
    return NextResponse.json({ user: result.user }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Registration failed." }, { status: 500 });
  }
}
