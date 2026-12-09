import type { Metadata } from "next";
import Link from "next/link";
import { canonicalUrl, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Support | StampBeam",
  description: "Reach StampBeam support for custom stamp templates, billing inquiries, or technical help.",
  alternates: { canonical: canonicalUrl("/contact") },
  openGraph: {
    title: "Contact Support | StampBeam",
    url: canonicalUrl("/contact"),
    images: [{ url: "/og/contact.png", width: 1200, height: 630, alt: "Contact StampBeam" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/contact.png"] },
};

export default function ContactPage() {
  return (
    <section className="sb-section">
      <div className="sb-container">
        <div className="sb-badge">Direct Support</div>
        <h1 className="sb-h1">Contact StampBeam</h1>
        <p className="sb-lead">
          Need help with a specific regional stamp format, high-DPI print export, or credit pack
          order? Write to us directly and we will respond within one business day.
        </p>

        <div className="sb-grid-2" style={{ gap: 24, alignItems: "start", marginTop: 24 }}>
          <div className="sb-card">
            <h2 className="sb-h2">Support Channels</h2>
            <p style={{ color: "var(--sb-ink-soft)" }}>
              <strong>Email:</strong>{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                style={{ color: "var(--sb-vermilion)", textDecoration: "underline" }}
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <p style={{ color: "var(--sb-ink-soft)" }}>
              Please include your account email or order reference when writing about credits or
              billing. For template requests, mention the country, stamp shape, and required fields.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
              <Link href="/#studio" className="sb-btn sb-btn-primary">
                Open Stamp Studio
              </Link>
              <Link href="/pricing" className="sb-btn sb-btn-secondary">
                View Credit Packs
              </Link>
            </div>
          </div>

          <figure className="sb-og-figure">
            <img src="/og/contact.png" alt="Contact StampBeam Support" width={1200} height={630} />
            <figcaption className="sb-og-caption">
              StampBeam Support — {CONTACT_EMAIL}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
