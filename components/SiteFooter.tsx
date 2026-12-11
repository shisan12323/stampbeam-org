import Link from "next/link";
import { EU_LOCALIZED_STAMPS } from "@/lib/eu-localized-stamps";
import { getLocaleDict, NON_EN_LOCALES, type Locale } from "@/lib/i18n";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const dict = getLocaleDict(locale);

  return (
    <footer className="sb-footer">
      <div className="sb-container">
        <div className="sb-footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <img src="/icon.svg" alt="StampBeam" width={30} height={30} />
              <strong style={{ fontSize: 18, fontFamily: "var(--sb-font-serif)", color: "#fff" }}>
                {SITE_NAME}
              </strong>
            </div>
            <p style={{ margin: "0 0 12px", fontSize: 14, color: "#cbc3b6", maxWidth: 300 }}>
              {dict.footerTagline}
            </p>
            <p style={{ margin: "0 0 8px", fontSize: 13, color: "#a9a195" }}>
              Support:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#faf8f4", textDecoration: "underline" }}>
                {CONTACT_EMAIL}
              </a>{" "}
              · 7-Day 100% Money-Back Guarantee
            </p>
            <p style={{ margin: 0, fontSize: 11.5, color: "#9ca3af", lineHeight: 1.5, maxWidth: 320 }}>
              Independent graphic seal design utility. Not affiliated with any government ministry, notary authority,
              USCIS, or eIDAS trust service provider.
            </p>
          </div>

          <div>
            <h3 className="sb-footer-title">Popular Seals</h3>
            <ul className="sb-footer-list">
              <li>
                <Link href="/stamps/japanese-hanko-maker">Japanese Hanko Maker</Link>
              </li>
              <li>
                <Link href="/stamps/japanese-kakuin-square-seal">Japanese Kakuin Square Seal</Link>
              </li>
              <li>
                <Link href="/stamps/round-company-seal-generator">Round Company Seal</Link>
              </li>
              <li>
                <Link href="/stamps/german-firmenstempel-ust-idnr">German Firmenstempel</Link>
              </li>
              <li>
                <Link href="/stamps/french-tampon-entreprise-siret">French Tampon SIRET</Link>
              </li>
              <li>
                <Link href="/stamps/transparent-png-stamp-maker">Transparent PNG Stamp</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="sb-footer-title">Languages (13)</h3>
            <ul className="sb-footer-list" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px 14px" }}>
              <li>
                <Link href="/">English (EN)</Link>
              </li>
              {NON_EN_LOCALES.map((code) => (
                <li key={code}>
                  <Link href={`/${code}`}>{getLocaleDict(code).nativeName} ({code.toUpperCase()})</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="sb-footer-title">Company &amp; Legal</h3>
            <ul className="sb-footer-list">
              <li>
                <Link href="/pricing">Credit Packs &amp; Pricing</Link>
              </li>
              <li>
                <Link href="/about">About StampBeam</Link>
              </li>
              <li>
                <Link href="/contact">Contact Support</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms of Service</Link>
              </li>
              <li>
                <Link href="/refund-policy">Refund Policy</Link>
              </li>
              <li>
                <Link href="/cookie-policy">Cookie Policy</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="sb-footer-eu-strip">
          <h3 className="sb-footer-title" style={{ marginBottom: 4 }}>
            Europe &amp; Nordic Company Stamps
          </h3>
          <div className="sb-footer-eu-links">
            {EU_LOCALIZED_STAMPS.map((item) => (
              <Link key={`${item.locale}-${item.slug}`} href={`/${item.locale}/${item.slug}`}>
                {item.shortNavLabel}
              </Link>
            ))}
          </div>
        </div>

        <div className="sb-footer-bottom">
          <span>© 2026 {SITE_NAME} (stampbeam.org). All rights reserved.</span>
          <span>Browser-local HTML5 Canvas &amp; Vector SVG Stamp Studio</span>
        </div>
      </div>
    </footer>
  );
}
