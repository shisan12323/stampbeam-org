import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getOrderStatusForUser } from "@/lib/credits";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const orderId = (url.searchParams.get("order") || "").trim();
    if (!orderId || !/^ord_[a-zA-Z0-9_-]{6,64}$/.test(orderId)) {
      return NextResponse.json({ ok: false, error: "Invalid order id" }, { status: 400 });
    }
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ ok: false, error: "Not authenticated" }, { status: 401 });
    }
    const status = await getOrderStatusForUser(orderId, user.id);
    return NextResponse.json({
      ok: true,
      orderId,
      found: status.found,
      paid: status.paid,
      status: status.status,
      amountUsd: Number((status.amountCents / 100).toFixed(2)),
      packId: status.packId,
      creditsGranted: status.credits,
      userCredits: user.credits,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to query order status" }, { status: 500 });
  }
}
