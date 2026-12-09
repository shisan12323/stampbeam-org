import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund Policy | StampBeam",
  description: "Clear 14-day refund policy for unused StampBeam one-time credit packs.",
  alternates: { canonical: canonicalUrl("/refund-policy") },
  openGraph: {
    title: "Refund Policy | StampBeam",
    url: canonicalUrl("/refund-policy"),
    images: [{ url: "/og/refund-policy.png", width: 1200, height: 630, alt: "StampBeam Refund Policy" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/refund-policy.png"] },
};

export default function RefundPolicyPage() {
  return (
    <section className="sb-section">
      <div className="sb-container sb-prose">
        <h1 className="sb-h1">Refund Policy</h1>
        <p>Effective Date: December 9, 2026 • Brand: StampBeam (stampbeam.org)</p>

        <figure className="sb-og-figure" style={{ margin: "20px 0 24px" }}>
          <img
            src="/og/refund-policy.png"
            alt="StampBeam Refund Policy"
            width={1200}
            height={630}
          />
          <figcaption className="sb-og-caption">
            14-day refund eligibility on unused credit packs and duplicate-charge protection.
          </figcaption>
        </figure>

        <h2>1. Free Studio Evaluation</h2>
        <p>
          Every user can design unlimited stamps and download free 150 DPI transparent PNGs, plus
          receive 10 free welcome credits upon creating an account, before purchasing a credit pack.
        </p>

        <h2>2. 14-Day Refund Window</h2>
        <p>
          If you purchase a credit pack and have not spent any credits from that pack, you may
          request a full refund within 14 calendar days of purchase. Duplicate charges or technical
          export failures are always refunded or credited promptly.
        </p>

        <h2>3. How to Request a Refund</h2>
        <p>
          Email{" "}
          <a href="mailto:support@stampbeam.org" style={{ color: "var(--sb-vermilion)" }}>
            support@stampbeam.org
          </a>{" "}
          with your account email and order reference ID. Approved refunds are issued back to the
          original payment method within 5–10 business days.
        </p>
      </div>
    </section>
  );
}
