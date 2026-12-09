import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { CREDIT_PACKS } from "@/lib/credits";

export async function GET() {
  const user = await getSessionUser();
  return NextResponse.json({
    packs: CREDIT_PACKS,
    credits: user?.credits ?? null,
    authenticated: Boolean(user),
  });
}
