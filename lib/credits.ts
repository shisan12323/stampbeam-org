import { getD1, getMemoryStore, type FallbackOrder } from "@/lib/d1";

export interface CreditPack {
  id: "starter" | "business" | "studio";
  name: string;
  priceUsd: number;
  amountCents: number;
  credits: number;
  perExportLabel: string;
  badge?: string;
  features: string[];
}

export const CREDIT_PACKS: CreditPack[] = [
  {
    id: "starter",
    name: "Starter Pack",
    priceUsd: 9,
    amountCents: 900,
    credits: 30,
    perExportLabel: "$0.30 / export",
    features: [
      "30 credits that never expire",
      "300 DPI & 600 DPI transparent PNG",
      "Crisp Vector SVG & Print-Ready PDF",
      "Cloud library archive for saved seals",
    ],
  },
  {
    id: "business",
    name: "Business Pack",
    priceUsd: 24,
    amountCents: 2400,
    credits: 100,
    perExportLabel: "$0.24 / export",
    badge: "Most Popular",
    features: [
      "100 credits that never expire",
      "Full commercial usage rights",
      "Custom logo & emblem stamp exports",
      "Priority cloud archive across teams",
    ],
  },
  {
    id: "studio",
    name: "Studio Pack",
    priceUsd: 59,
    amountCents: 5900,
    credits: 300,
    perExportLabel: "$0.19 / export",
    badge: "Best Value",
    features: [
      "300 credits that never expire",
      "Built for agencies, notaries & print shops",
      "Unlimited cloud stamp revisions",
      "Direct 600 DPI laser-engraving vector SVG",
    ],
  },
];

export function getPackById(packId: string): CreditPack | undefined {
  return CREDIT_PACKS.find((p) => p.id === packId);
}

export async function deductUserCredits(
  userId: string,
  amount: number,
  reason: string,
  referenceId?: string
): Promise<{ ok: true; balance: number } | { ok: false; error: string; balance: number }> {
  const cost = Math.max(1, Math.floor(amount));
  const now = new Date().toISOString();
  const db = await getD1();

  if (db) {
    const upd = await db
      .prepare("UPDATE users SET credits = credits - ?, updated_at = ? WHERE id = ? AND credits >= ?")
      .bind(cost, now, userId, cost)
      .run();
    const changed = Number((upd as { meta?: { changes?: number } })?.meta?.changes ?? 0);
    const userRow = await db
      .prepare("SELECT credits FROM users WHERE id = ?")
      .bind(userId)
      .first<{ credits: number }>();
    if (!userRow) return { ok: false, error: "Account not found.", balance: 0 };
    if (changed === 0) {
      return { ok: false, error: "Insufficient credits.", balance: Number(userRow.credits) };
    }
    const nextBalance = Number(userRow.credits);
    await db
      .prepare(
        "INSERT INTO credit_ledger (id, user_id, delta, balance_after, reason, reference_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      )
      .bind(
        `led_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`,
        userId,
        -cost,
        nextBalance,
        reason,
        referenceId || null,
        now
      )
      .run();
    return { ok: true, balance: nextBalance };
  }

  const mem = getMemoryStore();
  const user = mem.users.get(userId);
  if (!user) return { ok: false, error: "Account not found.", balance: 0 };
  if (user.credits < cost) {
    return { ok: false, error: "Insufficient credits.", balance: user.credits };
  }
  user.credits -= cost;
  user.updated_at = now;
  mem.ledger.push({
    id: `led_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`,
    user_id: userId,
    delta: -cost,
    balance_after: user.credits,
    reason,
    reference_id: referenceId || null,
    created_at: now,
  });
  return { ok: true, balance: user.credits };
}

export async function grantUserCredits(
  userId: string,
  amount: number,
  reason: string,
  referenceId?: string
): Promise<{ ok: boolean; balance: number }> {
  const add = Math.max(1, Math.floor(amount));
  const now = new Date().toISOString();
  const db = await getD1();

  if (db) {
    const userRow = await db
      .prepare("SELECT credits FROM users WHERE id = ?")
      .bind(userId)
      .first<{ credits: number }>();
    if (!userRow) return { ok: false, balance: 0 };
    const nextBalance = userRow.credits + add;
    await db
      .prepare("UPDATE users SET credits = ?, updated_at = ? WHERE id = ?")
      .bind(nextBalance, now, userId)
      .run();
    await db
      .prepare(
        "INSERT INTO credit_ledger (id, user_id, delta, balance_after, reason, reference_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      )
      .bind(
        `led_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`,
        userId,
        add,
        nextBalance,
        reason,
        referenceId || null,
        now
      )
      .run();
    return { ok: true, balance: nextBalance };
  }

  const mem = getMemoryStore();
  const user = mem.users.get(userId);
  if (!user) return { ok: false, balance: 0 };
  user.credits += add;
  user.updated_at = now;
  mem.ledger.push({
    id: `led_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`,
    user_id: userId,
    delta: add,
    balance_after: user.credits,
    reason,
    reference_id: referenceId || null,
    created_at: now,
  });
  return { ok: true, balance: user.credits };
}

export async function createOrderRecord(order: FallbackOrder): Promise<void> {
  const db = await getD1();
  if (db) {
    await db
      .prepare(
        "INSERT INTO orders (id, user_id, pack_id, amount_cents, currency, credits, status, provider, provider_order_id, checkout_url, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      )
      .bind(
        order.id,
        order.user_id,
        order.pack_id,
        order.amount_cents,
        order.currency,
        order.credits,
        order.status,
        order.provider,
        order.provider_order_id,
        order.checkout_url,
        order.created_at,
        order.updated_at
      )
      .run();
    return;
  }
  getMemoryStore().orders.set(order.id, order);
}

export async function fulfillOrderIdempotent(
  orderId: string,
  providerOrderId?: string
): Promise<{ status: "fulfilled" | "already_paid" | "not_found"; balance?: number }> {
  const now = new Date().toISOString();
  const db = await getD1();

  if (db) {
    const order = await db
      .prepare(
        "SELECT id, user_id, credits, status FROM orders WHERE id = ? OR provider_order_id = ?"
      )
      .bind(orderId, providerOrderId || orderId)
      .first<{ id: string; user_id: string; credits: number; status: string }>();
    if (!order) return { status: "not_found" };
    if (order.status === "paid") return { status: "already_paid" };

    const upd = await db
      .prepare("UPDATE orders SET status = 'paid', provider_order_id = COALESCE(?, provider_order_id), updated_at = ? WHERE id = ? AND status != 'paid'")
      .bind(providerOrderId || null, now, order.id)
      .run();
    const changed = Number((upd as { meta?: { changes?: number } })?.meta?.changes ?? 0);
    if (changed === 0) return { status: "already_paid" };
    const res = await grantUserCredits(order.user_id, order.credits, "credit_pack_purchase", order.id);
    return { status: "fulfilled", balance: res.balance };
  }

  const mem = getMemoryStore();
  let order = mem.orders.get(orderId);
  if (!order && providerOrderId) {
    for (const item of mem.orders.values()) {
      if (item.provider_order_id === providerOrderId) {
        order = item;
        break;
      }
    }
  }
  if (!order) return { status: "not_found" };
  if (order.status === "paid") return { status: "already_paid" };
  order.status = "paid";
  if (providerOrderId) order.provider_order_id = providerOrderId;
  order.updated_at = now;
  const res = await grantUserCredits(order.user_id, order.credits, "credit_pack_purchase", order.id);
  return { status: "fulfilled", balance: res.balance };
}
