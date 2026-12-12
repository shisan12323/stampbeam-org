"use client";

import { useState } from "react";
import { Check, Coins, Sparkles } from "lucide-react";
import { CREDIT_PACKS } from "@/lib/credit-packs";
import { getAttribution, trackFunnelEvent } from "@/lib/tracking";

export function PricingClient() {
  const [loadingPack, setLoadingPack] = useState<string | null>(null);
  const [message, setMessage] = useState<{ text: string; isError?: boolean } | null>(null);

  const handleBuy = async (packId: string) => {
    setLoadingPack(packId);
    setMessage(null);
    const chosen = CREDIT_PACKS.find((p) => p.id === packId);
    trackFunnelEvent("begin_checkout", { pack_id: packId, value: chosen?.priceUsd ?? 19, currency: "USD" });
    try {
      const meRes = await fetch("/api/auth/me");
      const meData = (await meRes.json()) as { user?: { id: string } | null };
      if (!meData.user) {
        const guestRes = await fetch("/api/auth/guest", { method: "POST" });
        if (!guestRes.ok) {
          setMessage({ text: "Please sign in on /auth before checkout.", isError: true });
          return;
        }
        window.dispatchEvent(new Event("sb-auth-updated"));
      }

      const resp = await fetch("/api/credits/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packId,
          returnTo: window.location.pathname || "/pricing",
          attribution: getAttribution(),
        }),
      });
      const data = (await resp.json().catch(() => ({}))) as {
        checkoutUrl?: string;
        error?: string;
      };

      if (resp.ok && data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }

      setMessage({
        text: data.error || "Checkout is temporarily unavailable. Please retry or contact support@stampbeam.org.",
        isError: true,
      });
    } finally {
      setLoadingPack(null);
    }
  };

  return (
    <div>
      <div className="sb-grid-3">
        {CREDIT_PACKS.map((pack) => (
          <div
            key={pack.id}
            className="sb-card"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderColor: pack.id === "business" ? "var(--sb-vermilion)" : undefined,
              borderWidth: pack.id === "business" ? 2 : 1,
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <h2 className="sb-h3" style={{ margin: 0 }}>
                  {pack.name}
                </h2>
                {pack.badge && <span className="sb-tag">{pack.badge}</span>}
              </div>

              <div style={{ margin: "16px 0 4px", display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontSize: 38, fontWeight: 800, fontFamily: "var(--sb-font-serif)" }}>
                  ${pack.priceUsd}
                </span>
                <span style={{ color: "var(--sb-ink-muted)", fontSize: 14 }}>one-time</span>
              </div>

              <p style={{ margin: "0 0 16px", fontWeight: 700, color: "var(--sb-vermilion-dark)" }}>
                <Coins size={15} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
                {pack.credits} credits ({pack.perExportLabel})
              </p>

              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 22px", display: "grid", gap: 10 }}>
                {pack.features.map((feat) => (
                  <li key={feat} style={{ display: "flex", gap: 8, fontSize: 14.5, color: "var(--sb-ink-soft)" }}>
                    <Check size={17} style={{ color: "var(--sb-vermilion)", flexShrink: 0, marginTop: 2 }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className={`sb-btn ${pack.id === "business" ? "sb-btn-primary" : "sb-btn-secondary"}`}
              style={{ width: "100%" }}
              disabled={loadingPack !== null}
              onClick={() => handleBuy(pack.id)}
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>{loadingPack === pack.id ? "Starting Checkout..." : `Buy ${pack.credits} Credits`}</span>
            </button>
          </div>
        ))}
      </div>

      {message && (
        <div className={`sb-status-banner ${message.isError ? "sb-status-error" : ""}`}>
          {message.text}
        </div>
      )}
    </div>
  );
}

export function DirectCheckoutButton({
  packId,
  priceUsd,
  label,
  primary = true,
}: {
  packId: string;
  priceUsd: number;
  label: string;
  primary?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const handleClick = async () => {
    setBusy(true);
    setErr(null);
    trackFunnelEvent("begin_checkout", { pack_id: packId, value: priceUsd, currency: "USD" });
    try {
      const meRes = await fetch("/api/auth/me");
      const meData = (await meRes.json().catch(() => ({}))) as { user?: { id: string } | null };
      if (!meData.user) {
        const guestRes = await fetch("/api/auth/guest", { method: "POST" });
        if (guestRes.ok) window.dispatchEvent(new Event("sb-auth-updated"));
      }
      const resp = await fetch("/api/credits/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packId,
          returnTo: window.location.pathname || "/pricing",
          attribution: getAttribution(),
        }),
      });
      const data = (await resp.json().catch(() => ({}))) as { checkoutUrl?: string; error?: string };
      if (!resp.ok || !data.checkoutUrl) {
        setErr(data.error || "Unable to open checkout right now.");
        return;
      }
      window.location.href = data.checkoutUrl;
    } catch {
      setErr("Network error while starting checkout.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ marginTop: "auto", width: "100%" }}>
      <button
        type="button"
        className={`sb-btn ${primary ? "sb-btn-primary" : "sb-btn-secondary"}`}
        style={{ width: "100%", textAlign: "center" }}
        disabled={busy}
        onClick={() => void handleClick()}
      >
        <span>{busy ? "Starting Checkout..." : label}</span>
      </button>
      {err && <div style={{ fontSize: 12, color: "#b91c1c", marginTop: 6 }}>{err}</div>}
    </div>
  );
}
