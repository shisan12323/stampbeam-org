"use client";

import { useEffect, useState } from "react";
import { Check, Lock, ShieldCheck, Sparkles, X } from "lucide-react";
import { CREDIT_PACKS, type CreditPack } from "@/lib/credit-packs";
import { getAttribution, trackFunnelEvent } from "@/lib/tracking";

interface PaywallModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  deliverableLabel?: string;
  onFallbackDraft?: () => void;
  fallbackDraftLabel?: string;
}

export function PaywallModal({
  open,
  onClose,
  title = "Unlock Clean 600 DPI Stamp, Vector SVG & PDF Stamping",
  deliverableLabel = "Unwatermarked 300/600 DPI Transparent PNG + Vector SVG + Print PDF",
  onFallbackDraft,
  fallbackDraftLabel = "Download Free Watermarked Draft PNG First",
}: PaywallModalProps) {
  const [loadingPack, setLoadingPack] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      trackFunnelEvent("paywall_open", { deliverable: deliverableLabel });
    }
  }, [open, deliverableLabel]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const startCheckout = async (pack: CreditPack) => {
    setLoadingPack(pack.id);
    setError(null);
    trackFunnelEvent("begin_checkout", { pack_id: pack.id, value: pack.priceUsd, currency: "USD" });
    try {
      const res = await fetch("/api/credits/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          packId: pack.id,
          returnTo: window.location.pathname,
          attribution: getAttribution(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        checkoutUrl?: string;
        error?: string;
      };
      window.dispatchEvent(new Event("sb-auth-updated"));
      if (!res.ok || !data.checkoutUrl) {
        setError(data.error || "Unable to open checkout right now. Please retry.");
        return;
      }
      window.location.href = data.checkoutUrl;
    } catch {
      setError("Network error while opening checkout. Please check your connection.");
    } finally {
      setLoadingPack(null);
    }
  };

  return (
    <div
      className="sb-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sb-modal-panel">
        <div className="sb-modal-header">
          <div>
            <span className="sb-modal-eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              <span>ONE-TIME BUYOUT · ZERO SUBSCRIPTION · YOUR SEAL DESIGN IS AUTO-SAVED</span>
            </span>
            <h2 className="sb-modal-title">{title}</h2>
            <p className="sb-modal-sub">
              Ready to download: <strong>{deliverableLabel}</strong>. Pick a permanent credit pack — you return directly
              to this exact seal with every line and ink setting preserved.
            </p>
          </div>
          <button type="button" className="sb-modal-close" aria-label="Close upgrade dialog" onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {error && (
          <div className="sb-status-banner sb-status-error" style={{ marginBottom: 14 }}>
            <span>{error}</span>
          </div>
        )}

        <div className="sb-modal-pack-grid">
          {CREDIT_PACKS.map((pack) => {
            const popular = pack.id === "business";
            return (
              <div key={pack.id} className={`sb-modal-pack ${popular ? "sb-modal-pack-popular" : ""}`}>
                <div className="sb-modal-pack-top">
                  <span className="sb-modal-pack-badge">{pack.badge || "Starter Buyout"}</span>
                  <span className="sb-modal-pack-credits">{pack.credits} Seals</span>
                </div>
                <div className="sb-modal-pack-name">{pack.name}</div>
                <div className="sb-modal-pack-price">
                  <strong>${pack.priceUsd}</strong>
                  <span>USD one-time</span>
                </div>
                <ul className="sb-modal-pack-list">
                  {pack.features.slice(0, 3).map((f) => (
                    <li key={f}>
                      <Check size={14} color="#c42b23" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`sb-btn ${popular ? "sb-btn-primary" : "sb-btn-secondary"}`}
                  style={{ width: "100%", marginTop: "auto" }}
                  disabled={loadingPack !== null}
                  onClick={() => void startCheckout(pack)}
                >
                  <Lock size={14} aria-hidden="true" />
                  <span>{loadingPack === pack.id ? "Opening Checkout..." : `Unlock Now — $${pack.priceUsd}`}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="sb-modal-trust">
          <span>
            <ShieldCheck size={14} color="#166534" aria-hidden="true" /> 7-Day 100% Money-Back Guarantee
          </span>
          <span>· Commercial License Included</span>
          <span>· Zero Auto-Renewal</span>
          <span>· 0 Bytes Uploaded</span>
        </div>

        {onFallbackDraft && (
          <div className="sb-modal-footer-alt">
            <button
              type="button"
              className="sb-modal-link-btn"
              onClick={() => {
                onClose();
                onFallbackDraft();
              }}
            >
              <span>{fallbackDraftLabel}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
