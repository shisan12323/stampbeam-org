import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service | StampBeam",
  description: "Terms governing use of StampBeam digital seal tools, exports, and one-time credit packs.",
  alternates: { canonical: canonicalUrl("/terms") },
  openGraph: {
    title: "Terms of Service | StampBeam",
    url: canonicalUrl("/terms"),
    images: [{ url: "/og/terms.png", width: 1200, height: 630, alt: "StampBeam Terms of Service" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/terms.png"] },
};

export default function TermsPage() {
  return (
    <section className="sb-section">
      <div className="sb-container sb-prose">
        <h1 className="sb-h1">Terms of Service</h1>
        <p>Effective Date: December 9, 2026 • Brand: StampBeam (stampbeam.org)</p>

        <figure className="sb-og-figure" style={{ margin: "20px 0 24px" }}>
          <img src="/og/terms.png" alt="StampBeam Terms of Service" width={1200} height={630} />
          <figcaption className="sb-og-caption">
            Clear commercial usage rights and responsible lawful use of digital stamp artwork.
          </figcaption>
        </figure>

        <h2>1. Lawful Use</h2>
        <p>
          You are solely responsible for ensuring you have the legal authority to create and use any
          corporate seal, notary layout, professional license mark, or tax-ID stamp generated with
          StampBeam. Forgery, impersonation, or fraudulent document alteration is strictly prohibited.
        </p>

        <h2>2. Ownership of Exported Artwork</h2>
        <p>
          You retain full commercial and personal rights to the PNG, SVG, and PDF stamp files you
          export from StampBeam using your own text and uploaded logos.
        </p>

        <h2>3. Credits &amp; Availability</h2>
        <p>
          Purchased credit packs are one-time purchases with no recurring renewal and do not expire
          while your account remains active.
        </p>

        <h2>4. Contact</h2>
        <p>
          Questions regarding these terms may be sent to{" "}
          <a href="mailto:support@stampbeam.org" style={{ color: "var(--sb-vermilion)" }}>
            support@stampbeam.org
          </a>
          .
        </p>
      </div>
    </section>
  );
}
