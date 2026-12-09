import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy | StampBeam",
  description: "Minimal essential cookies used by StampBeam for secure authentication and language preference.",
  alternates: { canonical: canonicalUrl("/cookie-policy") },
  openGraph: {
    title: "Cookie Policy | StampBeam",
    url: canonicalUrl("/cookie-policy"),
    images: [{ url: "/og/cookie-policy.png", width: 1200, height: 630, alt: "StampBeam Cookie Policy" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/cookie-policy.png"] },
};

export default function CookiePolicyPage() {
  return (
    <section className="sb-section">
      <div className="sb-container sb-prose">
        <h1 className="sb-h1">Cookie Policy</h1>
        <p>Effective Date: December 9, 2026 • Brand: StampBeam (stampbeam.org)</p>

        <figure className="sb-og-figure" style={{ margin: "20px 0 24px" }}>
          <img
            src="/og/cookie-policy.png"
            alt="StampBeam Cookie Policy"
            width={1200}
            height={630}
          />
          <figcaption className="sb-og-caption">
            StampBeam uses only strictly necessary session and locale cookies.
          </figcaption>
        </figure>

        <h2>1. Essential Cookies We Set</h2>
        <ul>
          <li>
            <strong>sb_session</strong> (HttpOnly, SameSite=Lax): Signed HMAC-SHA256 session token
            that keeps you signed into your account and credit balance.
          </li>
          <li>
            <strong>sb_locale</strong> (SameSite=Lax): Remembers your chosen interface language
            (EN, DE, FR, JA, ES, or PT).
          </li>
        </ul>

        <h2>2. Managing Cookies</h2>
        <p>
          You can clear or block cookies in your browser settings at any time. Signing out from your
          StampBeam Library clears the <code>sb_session</code> cookie immediately.
        </p>
      </div>
    </section>
  );
}
