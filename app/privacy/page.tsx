import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | StampBeam",
  description:
    "How StampBeam handles browser-local stamp rendering, account sessions, cloud library storage, and payment privacy.",
  alternates: { canonical: canonicalUrl("/privacy") },
  openGraph: {
    title: "Privacy Policy | StampBeam",
    url: canonicalUrl("/privacy"),
    images: [{ url: "/og/privacy.png", width: 1200, height: 630, alt: "StampBeam Privacy Policy" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/privacy.png"] },
};

export default function PrivacyPage() {
  return (
    <section className="sb-section">
      <div className="sb-container sb-prose">
        <h1 className="sb-h1">Privacy Policy</h1>
        <p>Effective Date: December 9, 2026 • Brand: StampBeam (stampbeam.org)</p>

        <figure className="sb-og-figure" style={{ margin: "20px 0 24px" }}>
          <img src="/og/privacy.png" alt="StampBeam Privacy Policy" width={1200} height={630} />
          <figcaption className="sb-og-caption">
            Browser-local rendering keeps your business seal text on your own device by default.
          </figcaption>
        </figure>

        <h2>1. Browser-Local Rendering by Default</h2>
        <p>
          StampBeam renders stamp artwork locally in your browser using HTML5 Canvas and SVG. Text,
          tax numbers, and uploaded logos remain on your device unless you explicitly click
          &ldquo;Save to Cloud Library.&rdquo;
        </p>

        <h2>2. Account &amp; Cloud Library Information</h2>
        <p>
          When you create an account or guest session, StampBeam stores your email address (if
          provided), salted PBKDF2-SHA256 password hash, credit balance, and any stamp designs you
          explicitly archive to Cloudflare D1 and R2 storage.
        </p>

        <h2>3. Payments</h2>
        <p>
          One-time credit pack checkouts are processed by our payment partner. StampBeam does not
          store full credit card numbers on its servers.
        </p>

        <h2>4. Data Deletion &amp; Contact</h2>
        <p>
          You can delete saved stamps directly inside your Cloud Library at any time. To request
          full account deletion, email{" "}
          <a href="mailto:support@stampbeam.org" style={{ color: "var(--sb-vermilion)" }}>
            support@stampbeam.org
          </a>
          .
        </p>
      </div>
    </section>
  );
}
