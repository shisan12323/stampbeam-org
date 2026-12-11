"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, Lock, Mail, ShieldCheck, Sparkles, X } from "lucide-react";
import { CREDIT_PACKS, type CreditPack } from "@/lib/credit-packs";
import { getAttribution, trackFunnelEvent } from "@/lib/tracking";

export interface PaywallPreviewSummary {
  badge: string;
  headline: string;
  lines: string[];
  blurredLines?: string[];
  watermarkText?: string;
}

interface PaywallModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  deliverableLabel?: string;
  previewImageSrc?: string | null;
  previewSummary?: PaywallPreviewSummary | null;
  onFallbackDraft?: () => void;
  fallbackDraftLabel?: string;
}

const EMAIL_STORAGE_KEY = "sb_checkout_email_v1";

export function PaywallModal({
  open,
  onClose,
  title = "Unlock Clean 600 DPI Stamp, Vector SVG & PDF Stamping",
  deliverableLabel = "Clean 600 DPI Alpha PNG + Laser Vector SVG + Print PDF",
  previewImageSrc,
  previewSummary,
  onFallbackDraft,
  fallbackDraftLabel = "Download Free Watermarked Draft PNG First",
}: PaywallModalProps) {
  const [loadingPack, setLoadingPack] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [leadSaved, setLeadSaved] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(EMAIL_STORAGE_KEY);
      if (saved) setEmail(saved);
    } catch {
      // Ignore storage errors
    }
  }, []);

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

  const persistLeadEmail = (rawEmail: string, packId: string) => {
    const clean = rawEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) return;
    try {
      window.localStorage.setItem(EMAIL_STORAGE_KEY, clean);
    } catch {
      // Ignore
    }
    void fetch("/api/leads/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: clean,
        packId,
        returnTo: window.location.pathname,
        deliverable: deliverableLabel,
        source: "paywall_modal",
        attribution: getAttribution(),
      }),
    })
      .then((r) => {
        if (r.ok) setLeadSaved(true);
      })
      .catch(() => undefined);
  };

  const startCheckout = async (pack: CreditPack) => {
    setLoadingPack(pack.id);
    setError(null);
    const cleanEmail = email.trim();
    if (cleanEmail) {
      persistLeadEmail(cleanEmail, pack.id);
    }
    trackFunnelEvent("begin_checkout", { pack_id: pack.id, value: pack.priceUsd, currency: "USD" });
    try {
      const res = await fetch("/api/credits/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          packId: pack.id,
          returnTo: window.location.pathname,
          customerEmail: cleanEmail || undefined,
          attribution: getAttribution(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        checkoutUrl?: string;
        error?: string;
        message?: string;
        user?: unknown;
      };
      window.dispatchEvent(new Event("sb-auth-updated"));
      if (!res.ok || !data.checkoutUrl) {
        setError(data.error || data.message || "Unable to open checkout right now. Please retry.");
        return;
      }
      window.location.href = data.checkoutUrl;
    } catch {
      setError("Network error while opening checkout. Please check your connection.");
    } finally {
      setLoadingPack(null);
    }
  };

  const summary: PaywallPreviewSummary = previewSummary || {
    badge: "600 DPI ALPHA PNG · CO2 LASER SVG",
    headline: "Your Custom Seal Artwork Is Ready",
    lines: ["✓ True Transparent Background (Zero White Box)", "✓ Scalable Vector SVG for Rubber/Laser Engravers", "✓ Direct Local PDF Stamping + Commercial Rights"],
    watermarkText: "WATERMARK REMOVED ON UNLOCK",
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
      <div className="sb-modal-panel beh-split-modal">
        {/* Goal-Gradient Progress Strip (Step 3 of 3 — 95% Complete) */}
        <div className="beh-progress-strip">
          <div className="beh-progress-steps">
            <span className="beh-step-done"><CheckCircle2 size={13} aria-hidden="true" /> 1. Built Locally</span>
            <span className="beh-step-arrow">→</span>
            <span className="beh-step-done"><CheckCircle2 size={13} aria-hidden="true" /> 2. Verified</span>
            <span className="beh-step-arrow">→</span>
            <span className="beh-step-active"><Lock size={12} aria-hidden="true" /> 3. Unlock Clean Export (95% Done)</span>
          </div>
          <button type="button" className="sb-modal-close" aria-label="Close upgrade dialog" onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="beh-split-body">
          {/* LEFT COLUMN: Endowment Effect — Live Visual Proof of User's Completed Work */}
          <aside className="beh-preview-col" aria-label="Finished asset preview">
            <div className="beh-preview-stage">
              <span className="beh-preview-badge">{summary.badge}</span>
              {previewImageSrc ? (
                <div className="beh-preview-img-box">
                  <img src={previewImageSrc} alt="Preview of your prepared asset" />
                  <div className="beh-wm-ribbon">{summary.watermarkText || "WATERMARK REMOVED ON UNLOCK"}</div>
                </div>
              ) : (
                <div className="beh-preview-doc-card">
                  <div className="beh-preview-doc-title">{summary.headline}</div>
                  <div className="beh-preview-doc-lines">
                    {summary.lines.map((line) => (
                      <div key={line} className="beh-preview-line">{line}</div>
                    ))}
                  </div>
                  {summary.blurredLines && summary.blurredLines.length > 0 && (
                    <div className="beh-preview-blur-block" aria-hidden="true">
                      {summary.blurredLines.map((bLine, i) => (
                        <div key={i} className="beh-preview-blur-line">{bLine}</div>
                      ))}
                    </div>
                  )}
                  <div className="beh-wm-ribbon">{summary.watermarkText || "WATERMARK REMOVED ON UNLOCK"}</div>
                </div>
              )}
            </div>

            <div className="beh-draft-guard">
              <strong><Sparkles size={13} aria-hidden="true" /> Your Work Is Auto-Saved</strong>
              <p>
                Ready to download: <b>{deliverableLabel}</b>. After one-time checkout, you return straight back to
                this exact page with your draft intact.
              </p>
            </div>

            <div className="beh-guarantee-box">
              <ShieldCheck size={18} color="#047857" style={{ flexShrink: 0 }} aria-hidden="true" />
              <div>
                <strong>7-Day 100% Money-Back Guarantee</strong>
                <span>Zero recurring subscription. If the clean output doesn&apos;t fit your workflow, email support@stampbeam.org within 7 days for a full refund.</span>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: Price Anchoring + Pre-Checkout Email + 3-Tier Buyout */}
          <div className="beh-pricing-col">
            <div className="beh-anchor-banner">
              <span>Skip $45+ physical stamp shipping & $15/mo subscriptions — $1.27/seal one-time</span>
            </div>
            <h2 className="sb-modal-title" style={{ marginTop: 8 }}>{title}</h2>

            {error && (
              <div className="beh-modal-error" role="alert">
                <span>{error}</span>
              </div>
            )}

            <div className="beh-email-box">
              <label htmlFor="sb-paywall-email" className="beh-email-label">
                <Mail size={13} aria-hidden="true" />
                <span>Email for receipt &amp; draft backup (optional — pre-fills checkout)</span>
              </label>
              <div className="beh-email-row">
                <input
                  id="sb-paywall-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setLeadSaved(false);
                  }}
                  onBlur={() => {
                    if (email.trim()) persistLeadEmail(email, "business");
                  }}
                  placeholder="you@company.com"
                  className="beh-email-input"
                  autoComplete="email"
                />
                {leadSaved && <span className="beh-email-saved">✓ Saved</span>}
              </div>
            </div>

            <div className="sb-modal-pack-grid beh-pack-grid-3">
              {CREDIT_PACKS.map((pack) => {
                const popular = pack.id === "business";
                const count = pack.credits;
                const unitCost = (pack.priceUsd / Math.max(1, count)).toFixed(count >= 100 ? 3 : 2);
                return (
                  <div key={pack.id} className={`sb-modal-pack ${popular ? "sb-modal-pack-popular" : ""}`}>
                    <div className="sb-modal-pack-top">
                      <span className="sb-modal-pack-badge">{popular ? "★ Most Popular" : pack.badge || "One-Time"}</span>
                      <span className="sb-modal-pack-credits">{count} Seals</span>
                    </div>
                    <div className="sb-modal-pack-name">{pack.name}</div>
                    <div className="sb-modal-pack-price">
                      <strong>${pack.priceUsd}</strong>
                      <span>USD once · ${unitCost}/seal</span>
                    </div>
                    <ul className="sb-modal-pack-list">
                      {pack.features.slice(0, 3).map((f) => (
                        <li key={f}>
                          <Check size={13} color="#047857" style={{ flexShrink: 0, marginTop: 2 }} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className={`beh-unlock-btn ${popular ? "beh-unlock-btn-popular" : ""}`}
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
              <span><ShieldCheck size={14} color="#047857" aria-hidden="true" /> Encrypted Checkout (Anyway MoR)</span>
              <span>· Instant Credit Activation</span>
              <span>· Permanent Credits Never Expire</span>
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
      </div>
    </div>
  );
}
