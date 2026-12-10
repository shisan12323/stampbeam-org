import { NextResponse } from "next/server";
import { createGuestUser, getSessionUser, setSessionCookie } from "@/lib/auth";
import { createOrderRecord, getPackById } from "@/lib/credits";
import { getCfEnv } from "@/lib/d1";
import { SITE_URL } from "@/lib/site";
import {
  createAnywayCheckoutSessionOfficial,
  parseAnywayProductMap,
} from "@/lib/anyway-protocol";

export async function POST(request: Request) {
  try {
    let user = await getSessionUser();
    if (!user) {
      const created = await createGuestUser();
      await setSessionCookie(created.token);
      user = created.user;
    }

    const body = (await request.json()) as { packId?: string };
    const pack = getPackById(body.packId || "");
    if (!pack) {
      return NextResponse.json({ error: "Invalid credit pack." }, { status: 400 });
    }

    const env = await getCfEnv();
    const apiKey =
      env.ANYWAY_API_KEY ||
      env.ANYWAY_MERCHANT_API_KEY ||
      process.env.ANYWAY_API_KEY ||
      process.env.ANYWAY_MERCHANT_API_KEY ||
      "";
    const orgId = env.ANYWAY_ORG_ID || process.env.ANYWAY_ORG_ID || "";
    const baseUrl =
      env.ANYWAY_MERCHANT_API_BASE_URL ||
      process.env.ANYWAY_MERCHANT_API_BASE_URL ||
      "https://merchant-api-prod.anyway.sh";
    const reqUrl = new URL(request.url);
    const originUrl = reqUrl.origin || env.SITE_URL || SITE_URL;

    const productMap = parseAnywayProductMap(
      env.ANYWAY_PRODUCT_MAP || process.env.ANYWAY_PRODUCT_MAP
    );

    const orderId = `ord_${crypto.randomUUID().replace(/-/g, "").slice(0, 18)}`;
    const now = new Date().toISOString();
    const productEntry = productMap[pack.id];

    if (!apiKey || !orgId || !productEntry?.productId) {
      await createOrderRecord({
        id: orderId,
        user_id: user.id,
        pack_id: pack.id,
        amount_cents: pack.amountCents,
        currency: "USD",
        credits: pack.credits,
        status: "pending_config",
        provider: "anyway",
        provider_order_id: null,
        checkout_url: null,
        created_at: now,
        updated_at: now,
      });
      return NextResponse.json(
        {
          error:
            "Checkout is being finalized for this region. Contact support@stampbeam.org or use your 10 free welcome credits in the studio.",
          orderId,
          configured: false,
        },
        { status: 503 }
      );
    }

    let session: { sessionId: string; checkoutUrl: string };
    try {
      session = await createAnywayCheckoutSessionOfficial({
        apiKey,
        merchantApiBaseUrl: baseUrl,
        productId: productEntry.productId,
        amountCents: pack.amountCents,
        currency: "USD",
        merchantReference: orderId,
        customerEmail: user.isGuest ? undefined : user.email,
        successUrl: `${originUrl}/pricing?checkout=success&order=${orderId}`,
        cancelUrl: `${originUrl}/pricing?checkout=cancelled`,
        metadata: {
          site: "stampbeam.org",
          orderId,
          userId: user.id,
          packId: pack.id,
          credits: String(pack.credits),
        },
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unable to create checkout session.";
      return NextResponse.json({ error: msg }, { status: 502 });
    }

    await createOrderRecord({
      id: orderId,
      user_id: user.id,
      pack_id: pack.id,
      amount_cents: pack.amountCents,
      currency: "USD",
      credits: pack.credits,
      status: "pending",
      provider: "anyway",
      provider_order_id: session.sessionId,
      checkout_url: session.checkoutUrl,
      created_at: now,
      updated_at: now,
    });

    return NextResponse.json({ orderId, checkoutUrl: session.checkoutUrl });
  } catch {
    return NextResponse.json({ error: "Checkout request failed." }, { status: 500 });
  }
}
