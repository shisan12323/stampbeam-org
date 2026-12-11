"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { captureAttributionFromUrl, trackVerifiedPurchase } from "@/lib/tracking";

export function ConversionAttributionClient() {
  const [banner, setBanner] = useState<{ kind: "paid" | "pending" | "cancelled"; text: string } | null>(null);

  useEffect(() => {
    captureAttributionFromUrl();
    const params = new URLSearchParams(window.location.search);
    const checkoutState = params.get("checkout") || params.get("status");
    const orderId = params.get("order") || "";

    if (checkoutState === "cancelled") {
      setBanner({
        kind: "cancelled",
        text: "Checkout cancelled — your seal text, border, and ink settings are still saved safely in this browser.",
      });
      return;
    }

    if (checkoutState === "success" && orderId) {
      let cancelled = false;
      setBanner({
        kind: "pending",
        text: "Confirming your payment and activating your permanent clean seal export credits...",
      });

      const pollOrder = async () => {
        for (let attempt = 0; attempt < 6; attempt++) {
          if (cancelled) return;
          try {
            const res = await fetch(`/api/credits/order-status?order=${encodeURIComponent(orderId)}`, {
              cache: "no-store",
              credentials: "same-origin",
            });
            if (res.ok) {
              const data = (await res.json()) as {
                paid?: boolean;
                amountUsd?: number;
                packId?: string;
                creditsGranted?: number;
                userCredits?: number;
              };
              if (data.paid) {
                trackVerifiedPurchase({
                  orderId,
                  valueUsd: Number(data.amountUsd || 19),
                  packId: data.packId || "starter",
                });
                window.dispatchEvent(new Event("sb-auth-updated"));
                if (!cancelled) {
                  setBanner({
                    kind: "paid",
                    text: `Payment confirmed! ${data.creditsGranted || ""} permanent seal credits activated (Balance: ${data.userCredits ?? 0}). Your saved seal design is restored below — click Pro PNG, Vector SVG, or Stamp PDF now.`,
                  });
                }
                return;
              }
            }
          } catch {
            // retry
          }
          await new Promise((r) => setTimeout(r, 2000));
        }
        window.dispatchEvent(new Event("sb-auth-updated"));
        if (!cancelled) {
          setBanner({
            kind: "pending",
            text: "Payment received — credits activate within seconds. Refresh or click Export below; email support@stampbeam.org if delayed.",
          });
        }
      };

      void pollOrder();
      return () => {
        cancelled = true;
      };
    }
  }, []);

  if (!banner) return null;

  return (
    <div className={`sb-checkout-return sb-checkout-return-${banner.kind}`} role="status">
      <div className="sb-container sb-checkout-return-inner">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <CheckCircle2 size={18} aria-hidden="true" style={{ flexShrink: 0 }} />
          <span>{banner.text}</span>
        </div>
        <button type="button" className="sb-checkout-return-close" aria-label="Dismiss notice" onClick={() => setBanner(null)}>
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
