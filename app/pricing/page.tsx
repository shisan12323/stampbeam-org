import type { Metadata } from "next";
import Link from "next/link";
import { PricingClient } from "@/components/PricingClient";
import { SaasConversionShowcase } from "@/components/SaasConversionShowcase";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing & One-Time Credit Packs | StampBeam",
  description:
    "Simple one-time credit packs from $19 for 300/600 DPI clean transparent PNG, Vector SVG, Print-Ready PDF, and PDF contract stamping. Zero subscriptions. 7-day money-back guarantee.",
  alternates: { canonical: canonicalUrl("/pricing") },
  openGraph: {
    title: "Pricing & One-Time Credit Packs | StampBeam",
    description:
      "Starter ($19 / 15 seals), Business ($39 / 60 seals), and Studio ($79 / 250 seals). One-time payment, credits never expire.",
    url: canonicalUrl("/pricing"),
    images: [{ url: "/og/pricing.png", width: 1200, height: 630, alt: "StampBeam Credit Packs" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/pricing.png"],
  },
};

export default function PricingPage() {
  return (
    <>
    <section className="sb-section">
      <div className="sb-container">
        <div className="sb-badge">One-Time Buyout • Zero Subscriptions • 7-Day Money-Back Guarantee</div>
        <h1 className="sb-h1">Transparent One-Time Credit Packs</h1>
        <p className="sb-lead">
          Design unlimited stamps and download watermarked draft previews 100% free. Unlock clean 300/600 DPI
          transparent PNGs, laser-ready Vector SVG, print PDFs, and direct PDF contract stamping with a permanent
          one-time credit pack.
        </p>

        <PricingClient />

        <div className="sb-grid-2" style={{ marginTop: 40, alignItems: "center", gap: 28 }}>
          <figure className="sb-og-figure">
            <img
              src="/og/pricing.png"
              alt="StampBeam One-Time Credit Packs Summary"
              width={1200}
              height={630}
            />
            <figcaption className="sb-og-caption">
              One credit unlocks any 300/600 DPI clean PNG, Vector SVG, or Print-Ready PDF export.
            </figcaption>
          </figure>

          <div className="sb-card">
            <h2 className="sb-h2">Included With Every Pack</h2>
            <p style={{ color: "var(--sb-ink-soft)" }}>
              Whether you export a single Japanese Hanko or manufacture 200 corporate stamps for clients,
              your credits remain permanently in your account with zero monthly billing.
            </p>
            <p style={{ color: "var(--sb-ink-soft)" }}>
              Need a custom invoice or refund assistance? Review our{" "}
              <Link href="/refund-policy" style={{ color: "var(--sb-vermilion)", textDecoration: "underline" }}>
                Refund Policy
              </Link>{" "}
              or reach us at{" "}
              <a href="mailto:support@stampbeam.org" style={{ color: "var(--sb-vermilion)", textDecoration: "underline" }}>
                support@stampbeam.org
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
    <SaasConversionShowcase />
    </>
  );
}
