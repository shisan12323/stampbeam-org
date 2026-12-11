"use client";

export interface AttributionParams {
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  landing_path?: string;
}

const ATTR_KEY = "sb_attr_v1";
const PURCHASE_DEDUP_KEY = "sb_tracked_orders_v1";

function safeSetCookie(name: string, value: string, days = 90) {
  try {
    const expires = new Date(Date.now() + days * 86400_000).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
  } catch {
    // ignore
  }
}

export function captureAttributionFromUrl(): AttributionParams {
  if (typeof window === "undefined") return {};
  const existing = getAttribution();
  const params = new URLSearchParams(window.location.search);
  const keys: Array<keyof AttributionParams> = [
    "gclid",
    "gbraid",
    "wbraid",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ];
  let updated = false;
  const next: AttributionParams = { ...existing };
  for (const k of keys) {
    const val = params.get(k);
    if (val && val.trim()) {
      next[k] = val.trim().slice(0, 120);
      updated = true;
    }
  }
  if (!next.landing_path) {
    next.landing_path = window.location.pathname.slice(0, 140);
    updated = true;
  }
  if (updated) {
    try {
      window.localStorage.setItem(ATTR_KEY, JSON.stringify(next));
      safeSetCookie(ATTR_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function getAttribution(): AttributionParams {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(ATTR_KEY);
    if (raw) return JSON.parse(raw) as AttributionParams;
  } catch {
    // ignore
  }
  return {};
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackFunnelEvent(name: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  try {
    const attr = getAttribution();
    const payload = { ...params, site: "stampbeam.org", landing_path: attr.landing_path || window.location.pathname };
    if (typeof window.gtag === "function") {
      window.gtag("event", name, payload);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: name, ...payload });
    }
  } catch {
    // ignore
  }
}

export function trackVerifiedPurchase(params: { orderId: string; valueUsd: number; packId: string }) {
  if (typeof window === "undefined" || !params.orderId) return;
  try {
    const seenRaw = window.localStorage.getItem(PURCHASE_DEDUP_KEY);
    const seen = new Set<string>(seenRaw ? (JSON.parse(seenRaw) as string[]) : []);
    if (seen.has(params.orderId)) return;
    seen.add(params.orderId);
    window.localStorage.setItem(PURCHASE_DEDUP_KEY, JSON.stringify(Array.from(seen).slice(-50)));

    trackFunnelEvent("purchase", {
      transaction_id: params.orderId,
      value: params.valueUsd,
      currency: "USD",
      pack_id: params.packId,
    });

    const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";
    const adsLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL || "";
    if (adsId && adsLabel && typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: `${adsId}/${adsLabel}`,
        value: params.valueUsd,
        currency: "USD",
        transaction_id: params.orderId,
      });
    }
  } catch {
    // ignore
  }
}

export function saveDraftState<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function loadDraftState<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}
