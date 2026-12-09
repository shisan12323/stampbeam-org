import { cookies } from "next/headers";
import { getCfEnv, getD1, getMemoryStore, type FallbackUser } from "@/lib/d1";
import { evaluateFreeTrialGrant, FREE_TRIAL_CREDITS, recordTrialSignalAndSealDevice } from "@/lib/anti-abuse";

export const SESSION_COOKIE_NAME = "sb_session";
export const WELCOME_CREDITS = FREE_TRIAL_CREDITS;
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days

export interface SessionUser {
  id: string;
  email: string;
  displayName: string;
  isGuest: boolean;
  credits: number;
  createdAt: string;
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function fromHex(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function base64UrlEncode(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlDecode(input: string): string {
  const pad = input.length % 4 === 0 ? "" : "=".repeat(4 - (input.length % 4));
  const b64 = input.replace(/-/g, "+").replace(/_/g, "/") + pad;
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

async function getSessionSecret(): Promise<string> {
  const env = await getCfEnv();
  return (
    env.SESSION_SECRET ||
    process.env.SESSION_SECRET ||
    "stampbeam-org-default-hmac-session-key-change-in-prod"
  );
}

export async function hashPassword(password: string, existingSaltHex?: string): Promise<{ hash: string; salt: string }> {
  const saltBytes = existingSaltHex
    ? fromHex(existingSaltHex)
    : crypto.getRandomValues(new Uint8Array(16));
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const derived = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBytes.buffer as ArrayBuffer,
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    256
  );
  return {
    hash: toHex(new Uint8Array(derived)),
    salt: toHex(saltBytes),
  };
}

export async function verifyPassword(password: string, expectedHash: string, saltHex: string): Promise<boolean> {
  const { hash } = await hashPassword(password, saltHex);
  if (hash.length !== expectedHash.length) return false;
  let diff = 0;
  for (let i = 0; i < hash.length; i++) {
    diff |= hash.charCodeAt(i) ^ expectedHash.charCodeAt(i);
  }
  return diff === 0;
}

async function signPayload(payloadB64: string): Promise<string> {
  const secret = await getSessionSecret();
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payloadB64));
  return toHex(new Uint8Array(sig));
}

export interface SessionTokenPayload {
  uid: string;
  em?: string;
  dn?: string;
  g?: boolean;
  cr?: number;
}

export async function createSessionToken(
  userId: string,
  meta?: { email?: string; displayName?: string; isGuest?: boolean; credits?: number }
): Promise<{ token: string; expiresAt: string }> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = JSON.stringify({
    uid: userId,
    exp,
    jti: crypto.randomUUID(),
    em: meta?.email,
    dn: meta?.displayName,
    g: meta?.isGuest,
    cr: typeof meta?.credits === "number" ? meta.credits : undefined,
  });
  const payloadB64 = base64UrlEncode(payload);
  const sig = await signPayload(payloadB64);
  return {
    token: `${payloadB64}.${sig}`,
    expiresAt: new Date(exp * 1000).toISOString(),
  };
}

export async function verifySessionToken(token: string): Promise<SessionTokenPayload | null> {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sigHex] = parts;
  const expectedSig = await signPayload(payloadB64);
  if (sigHex.length !== expectedSig.length) return null;
  let diff = 0;
  for (let i = 0; i < sigHex.length; i++) {
    diff |= sigHex.charCodeAt(i) ^ expectedSig.charCodeAt(i);
  }
  if (diff !== 0) return null;
  try {
    const parsed = JSON.parse(base64UrlDecode(payloadB64)) as {
      uid?: string;
      exp?: number;
      em?: string;
      dn?: string;
      g?: boolean;
      cr?: number;
    };
    if (!parsed.uid || !parsed.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return {
      uid: parsed.uid,
      em: parsed.em,
      dn: parsed.dn,
      g: parsed.g,
      cr: typeof parsed.cr === "number" ? parsed.cr : undefined,
    };
  } catch {
    return null;
  }
}

export async function setSessionCookie(token: string): Promise<void> {
  const jar = await cookies();
  jar.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const jar = await cookies();
  jar.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

function mapUser(row: FallbackUser): SessionUser {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    isGuest: Boolean(row.is_guest),
    credits: Number(row.credits),
    createdAt: row.created_at,
  };
}

export async function findUserById(userId: string): Promise<SessionUser | null> {
  const db = await getD1();
  if (db) {
    const row = await db
      .prepare(
        "SELECT id, email, password_hash, password_salt, display_name, is_guest, credits, created_at, updated_at FROM users WHERE id = ?"
      )
      .bind(userId)
      .first<FallbackUser>();
    return row ? mapUser(row) : null;
  }
  const row = getMemoryStore().users.get(userId);
  return row ? mapUser(row) : null;
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  const verified = await verifySessionToken(token);
  if (!verified) return null;

  const db = await getD1();
  if (db) {
    return findUserById(verified.uid);
  }

  // Stateless cross-isolate fallback when Cloudflare D1 is not bound yet
  const mem = getMemoryStore();
  let row = mem.users.get(verified.uid);
  const tokenCredits = typeof verified.cr === "number" ? verified.cr : 0;
  if (!row) {
    const now = new Date().toISOString();
    const fallbackEmail = verified.em || `${verified.uid}@guest.stampbeam.org`;
    row = {
      id: verified.uid,
      email: fallbackEmail,
      password_hash: "",
      password_salt: "",
      display_name: verified.dn || `Guest ${verified.uid.slice(-4).toUpperCase()}`,
      is_guest: verified.g === false ? 0 : 1,
      credits: tokenCredits,
      created_at: now,
      updated_at: now,
    };
    mem.users.set(row.id, row);
    mem.usersByEmail.set(row.email, row.id);
  } else if (typeof verified.cr === "number" && row.credits !== verified.cr) {
    row.credits = verified.cr;
  }
  return mapUser(row);
}

export async function syncFallbackSessionCredits(user: SessionUser, newCredits: number): Promise<void> {
  const db = await getD1();
  if (db) return;
  const { token } = await createSessionToken(user.id, {
    email: user.email,
    displayName: user.displayName,
    isGuest: user.isGuest,
    credits: newCredits,
  });
  await setSessionCookie(token);
}

export async function registerUser(
  rawEmail: string,
  password: string,
  displayName?: string,
  request?: Request
): Promise<{ user: SessionUser; token: string } | { error: string; status: number }> {
  const email = rawEmail.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address.", status: 400 };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters.", status: 400 };
  }

  const now = new Date().toISOString();
  const id = `usr_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const { hash, salt } = await hashPassword(password);
  const name = (displayName || email.split("@")[0]).trim().slice(0, 60);
  const decision = await evaluateFreeTrialGrant({ request, email });
  const initialCredits = decision.grantCredits;
  const db = await getD1();

  if (db) {
    const existing = await db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
    if (existing) {
      return { error: "An account with this email already exists.", status: 409 };
    }
    await db
      .prepare(
        "INSERT INTO users (id, email, password_hash, password_salt, display_name, is_guest, credits, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?)"
      )
      .bind(id, email, hash, salt, name, initialCredits, now, now)
      .run();
    if (initialCredits > 0) {
      await db
        .prepare(
          "INSERT INTO credit_ledger (id, user_id, delta, balance_after, reason, reference_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(
          `led_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`,
          id,
          initialCredits,
          initialCredits,
          "welcome_bonus",
          null,
          now
        )
        .run();
    }
  } else {
    const mem = getMemoryStore();
    if (mem.usersByEmail.has(email)) {
      return { error: "An account with this email already exists.", status: 409 };
    }
    const row: FallbackUser = {
      id,
      email,
      password_hash: hash,
      password_salt: salt,
      display_name: name,
      is_guest: 0,
      credits: initialCredits,
      created_at: now,
      updated_at: now,
    };
    mem.users.set(id, row);
    mem.usersByEmail.set(email, id);
    if (initialCredits > 0) {
      mem.ledger.push({
        id: `led_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`,
        user_id: id,
        delta: initialCredits,
        balance_after: initialCredits,
        reason: "welcome_bonus",
        reference_id: null,
        created_at: now,
      });
    }
  }

  await recordTrialSignalAndSealDevice(id, decision);

  const { token, expiresAt } = await createSessionToken(id, {
    email,
    displayName: name,
    isGuest: false,
    credits: initialCredits,
  });
  if (db) {
    const tokenHash = toHex(
      new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token)))
    );
    await db
      .prepare(
        "INSERT INTO sessions (id, user_id, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?, ?)"
      )
      .bind(`ses_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`, id, tokenHash, expiresAt, now)
      .run();
  }

  return {
    user: {
      id,
      email,
      displayName: name,
      isGuest: false,
      credits: initialCredits,
      createdAt: now,
    },
    token,
  };
}

export async function loginUser(
  rawEmail: string,
  password: string
): Promise<{ user: SessionUser; token: string } | { error: string; status: number }> {
  const email = rawEmail.trim().toLowerCase();
  const db = await getD1();
  let row: FallbackUser | null = null;

  if (db) {
    row = await db
      .prepare(
        "SELECT id, email, password_hash, password_salt, display_name, is_guest, credits, created_at, updated_at FROM users WHERE email = ?"
      )
      .bind(email)
      .first<FallbackUser>();
  } else {
    const mem = getMemoryStore();
    const uid = mem.usersByEmail.get(email);
    row = uid ? mem.users.get(uid) ?? null : null;
  }

  if (!row) {
    return { error: "Invalid email or password.", status: 401 };
  }

  const valid = await verifyPassword(password, row.password_hash, row.password_salt);
  if (!valid) {
    return { error: "Invalid email or password.", status: 401 };
  }

  const { token, expiresAt } = await createSessionToken(row.id, {
    email: row.email,
    displayName: row.display_name,
    isGuest: Boolean(row.is_guest),
    credits: Number(row.credits),
  });
  if (db) {
    const tokenHash = toHex(
      new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token)))
    );
    await db
      .prepare(
        "INSERT INTO sessions (id, user_id, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?, ?)"
      )
      .bind(
        `ses_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`,
        row.id,
        tokenHash,
        expiresAt,
        new Date().toISOString()
      )
      .run();
  }

  return { user: mapUser(row), token };
}

export async function createGuestUser(request?: Request): Promise<{ user: SessionUser; token: string }> {
  const shortId = crypto.randomUUID().replace(/-/g, "").slice(0, 10);
  const id = `gst_${shortId}`;
  const email = `guest-${shortId}@guest.stampbeam.org`;
  const displayName = `Guest ${shortId.slice(0, 4).toUpperCase()}`;
  const now = new Date().toISOString();
  const { hash, salt } = await hashPassword(crypto.randomUUID());
  const decision = await evaluateFreeTrialGrant({ request, email });
  const initialCredits = decision.grantCredits;
  const db = await getD1();

  if (db) {
    await db
      .prepare(
        "INSERT INTO users (id, email, password_hash, password_salt, display_name, is_guest, credits, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?)"
      )
      .bind(id, email, hash, salt, displayName, initialCredits, now, now)
      .run();
    if (initialCredits > 0) {
      await db
        .prepare(
          "INSERT INTO credit_ledger (id, user_id, delta, balance_after, reason, reference_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(
          `led_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`,
          id,
          initialCredits,
          initialCredits,
          "guest_welcome_bonus",
          null,
          now
        )
        .run();
    }
  } else {
    const mem = getMemoryStore();
    mem.users.set(id, {
      id,
      email,
      password_hash: hash,
      password_salt: salt,
      display_name: displayName,
      is_guest: 1,
      credits: initialCredits,
      created_at: now,
      updated_at: now,
    });
    mem.usersByEmail.set(email, id);
  }

  await recordTrialSignalAndSealDevice(id, decision);

  const { token } = await createSessionToken(id, {
    email,
    displayName,
    isGuest: true,
    credits: initialCredits,
  });
  return {
    user: {
      id,
      email,
      displayName,
      isGuest: true,
      credits: initialCredits,
      createdAt: now,
    },
    token,
  };
}
