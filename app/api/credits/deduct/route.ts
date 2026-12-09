import { NextResponse } from "next/server";
import {
  createGuestUser,
  getSessionUser,
  setSessionCookie,
  syncFallbackSessionCredits,
} from "@/lib/auth";
import { deductUserCredits } from "@/lib/credits";

export async function POST(request: Request) {
  try {
    let user = await getSessionUser();
    if (!user) {
      const created = await createGuestUser(request);
      await setSessionCookie(created.token);
      user = created.user;
    }
    const body = (await request.json()) as {
      amount?: number;
      reason?: string;
      referenceId?: string;
    };
    const amount = Math.min(10, Math.max(1, Number(body.amount || 1)));
    const reason = (body.reason || "hd_export").slice(0, 64);

    const result = await deductUserCredits(user.id, amount, reason, body.referenceId);
    if (!result.ok) {
      return NextResponse.json(
        { error: result.error, credits: result.balance },
        { status: 402 }
      );
    }
    await syncFallbackSessionCredits(user, result.balance);
    return NextResponse.json({
      ok: true,
      credits: result.balance,
      user: { ...user, credits: result.balance },
    });
  } catch {
    return NextResponse.json({ error: "Credit deduction failed." }, { status: 500 });
  }
}
