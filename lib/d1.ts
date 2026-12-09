import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  run(): Promise<{ success: boolean; meta?: Record<string, unknown> }>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: boolean }>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatement;
}

export interface CloudflareEnv {
  DB?: D1DatabaseLike;
  R2_BUCKET?: R2BucketLike;
  SESSION_SECRET?: string;
  ANYWAY_API_KEY?: string;
  ANYWAY_ORG_ID?: string;
  ANYWAY_MERCHANT_API_BASE_URL?: string;
  ANYWAY_PRODUCT_MAP?: string;
  ANYWAY_WEBHOOK_SECRET?: string;
  SITE_URL?: string;
}

export interface R2ObjectBodyLike {
  arrayBuffer(): Promise<ArrayBuffer>;
  httpMetadata?: { contentType?: string; cacheControl?: string };
}

export interface R2BucketLike {
  put(
    key: string,
    value: ArrayBuffer | Uint8Array | string,
    options?: { httpMetadata?: { contentType?: string; cacheControl?: string } }
  ): Promise<unknown>;
  get(key: string): Promise<R2ObjectBodyLike | null>;
  delete(key: string): Promise<void>;
}

export async function getCfEnv(): Promise<CloudflareEnv> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    return ((ctx as { env?: CloudflareEnv })?.env || {}) as CloudflareEnv;
  } catch {
    return {};
  }
}

export async function getD1(): Promise<D1DatabaseLike | null> {
  const env = await getCfEnv();
  return env.DB ?? null;
}

// Local / unbound-D1 fallback store so API routes work gracefully without throwing.
export interface FallbackUser {
  id: string;
  email: string;
  password_hash: string;
  password_salt: string;
  display_name: string;
  is_guest: number;
  credits: number;
  created_at: string;
  updated_at: string;
}

export interface FallbackOrder {
  id: string;
  user_id: string;
  pack_id: string;
  amount_cents: number;
  currency: string;
  credits: number;
  status: string;
  provider: string;
  provider_order_id: string | null;
  checkout_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface FallbackStamp {
  id: string;
  user_id: string;
  title: string;
  shape: string;
  preset_slug: string | null;
  config_json: string;
  r2_key: string | null;
  created_at: string;
  updated_at: string;
}

export interface FallbackLedger {
  id: string;
  user_id: string;
  delta: number;
  balance_after: number;
  reason: string;
  reference_id: string | null;
  created_at: string;
}

interface MemoryStore {
  users: Map<string, FallbackUser>;
  usersByEmail: Map<string, string>;
  orders: Map<string, FallbackOrder>;
  stamps: Map<string, FallbackStamp>;
  ledger: FallbackLedger[];
  r2: Map<string, { data: Uint8Array; contentType: string }>;
}

const globalForStore = globalThis as unknown as { __sbMemoryStore?: MemoryStore };

export function getMemoryStore(): MemoryStore {
  if (!globalForStore.__sbMemoryStore) {
    globalForStore.__sbMemoryStore = {
      users: new Map(),
      usersByEmail: new Map(),
      orders: new Map(),
      stamps: new Map(),
      ledger: [],
      r2: new Map(),
    };
  }
  return globalForStore.__sbMemoryStore;
}
