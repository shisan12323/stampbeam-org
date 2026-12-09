import { NextResponse } from "next/server";
import { fulfillOrderIdempotent } from "@/lib/credits";
import { getCfEnv } from "@/lib/d1";

async function verifySignature(rawBody: string, signatureHeader: string, secret: string): Promise<boolean> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(rawBody));
  const expected = Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  const cleaned = signatureHeader.replace(/^sha256=/i, "").trim().toLowerCase();
  if (cleaned.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < cleaned.length; i++) {
    diff |= cleaned.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const env = await getCfEnv();
    const secret = env.ANYWAY_WEBHOOK_SECRET || process.env.ANYWAY_WEBHOOK_SECRET || "";

    if (secret) {
      const sig =
        request.headers.get("x-anyway-signature") ||
        request.headers.get("x-webhook-signature") ||
        "";
      if (!sig || !(await verifySignature(rawBody, sig, secret))) {
        return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
      }
    }

    const payload = JSON.parse(rawBody) as {
      event?: string;
      type?: string;
      data?: {
        id?: string;
        orderId?: string;
        status?: string;
        metadata?: { site?: string; orderId?: string };
      };
      metadata?: { site?: string; orderId?: string };
    };

    const metadata = payload.data?.metadata || payload.metadata || {};
    // Cross-site webhook guard: return 200 ignored for events belonging to sibling sites.
    if (metadata.site && metadata.site !== "stampbeam.org") {
      return NextResponse.json({ ok: true, status: "ignored", reason: "other_site" }, { status: 200 });
    }

    const eventType = (payload.event || payload.type || "").toLowerCase();
    const isCompleted =
      eventType.includes("paid") ||
      eventType.includes("completed") ||
      eventType.includes("succeeded") ||
      payload.data?.status === "paid";

    if (!isCompleted) {
      return NextResponse.json({ ok: true, status: "ignored", reason: "non_paid_event" }, { status: 200 });
    }

    const orderId = metadata.orderId || payload.data?.orderId || payload.data?.id || "";
    if (!orderId) {
      return NextResponse.json({ ok: true, status: "ignored", reason: "missing_order_id" }, { status: 200 });
    }

    const result = await fulfillOrderIdempotent(orderId, payload.data?.id);
    if (result.status === "not_found") {
      // Cross-site or unknown order ID: acknowledge with 200 ignored to prevent retry storms.
      return NextResponse.json({ ok: true, status: "ignored", reason: "order_not_found" }, { status: 200 });
    }

    return NextResponse.json({ ok: true, status: result.status, balance: result.balance });
  } catch {
    return NextResponse.json({ error: "Malformed webhook payload." }, { status: 400 });
  }
}
