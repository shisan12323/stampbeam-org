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
  ANYWAY_MERCHANT_API_KEY?: string;
  ANYWAY_ORG_ID?: string;
  ANYWAY_MERCHANT_API_BASE_URL?: string;
  ANYWAY_WEBHOOK_SIGNING_KEY_URL?: string;
  ANYWAY_PRODUCT_MAP?: string;
  ANYWAY_WEBHOOK_SECRET?: string;
  SITE_URL?: string;
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  SUPABASE_SCHEMA?: string;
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

function createSupabaseD1Adapter(url: string, serviceRoleKey: string, schema: string): D1DatabaseLike {
  const endpoint = `${url.replace(/\/+$/, "")}/rest/v1/rpc/d1_exec`;
  const exec = async (sql: string, params: unknown[]) => {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
        "Content-Profile": schema,
        "Accept-Profile": schema,
      },
      body: JSON.stringify({
        p_sql: sql,
        p_params: params.map((v) => (v === undefined ? null : v)),
      }),
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => "");
      throw new Error(`Supabase SQL error (${res.status}): ${txt.slice(0, 220)}`);
    }
    return (await res.json()) as { rows?: Record<string, unknown>[]; changes?: number };
  };

  const makeStmt = (query: string, params: unknown[] = []): D1PreparedStatement => ({
    bind(...values: unknown[]) {
      return makeStmt(query, values);
    },
    async first<T = Record<string, unknown>>(colName?: string): Promise<T | null> {
      const data = await exec(query, params);
      const row = data.rows?.[0];
      if (!row) return null;
      if (colName) return (row[colName] as T) ?? null;
      return row as T;
    },
    async all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: boolean }> {
      const data = await exec(query, params);
      return { results: (data.rows ?? []) as T[], success: true };
    },
    async run(): Promise<{ success: boolean; meta?: Record<string, unknown> }> {
      const data = await exec(query, params);
      return { success: true, meta: { changes: Number(data.changes ?? 0) } };
    },
  });

  return {
    prepare(query: string) {
      return makeStmt(query);
    },
  };
}

export async function getD1(): Promise<D1DatabaseLike | null> {
  const env = await getCfEnv();
  if (env.DB) return env.DB;
  const supaUrl = env.SUPABASE_URL || process.env.SUPABASE_URL;
  const supaKey = env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supaUrl && supaKey) {
    return createSupabaseD1Adapter(supaUrl, supaKey, env.SUPABASE_SCHEMA || process.env.SUPABASE_SCHEMA || "stampbeam");
  }
  return null;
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
