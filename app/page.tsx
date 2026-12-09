import type { Metadata } from "next";
import Link from "next/link";
import { StampStudio } from "@/components/StampStudio";
import { getLocaleDict, NON_EN_LOCALES } from "@/lib/i18n";
import { canonicalUrl, SITE_NAME, SITE_URL } from "@/lib/site";
import { STAMP_PRESETS } from "@/lib/stamp-presets";

const dict = getLocaleDict("en");

export const metadata: Metadata = {
  title: dict.metaTitle,
  description: dict.metaDescription,
  alternates: {
    canonical: canonicalUrl("/"),
    languages: {
      en: canonicalUrl("/"),
      ...Object.fromEntries(NON_EN_LOCALES.map((loc) => [loc, canonicalUrl(`/${loc}`)])),
    },
  },
  openGraph: {
    title: dict.metaTitle,
    description: dict.metaDescription,
    url: canonicalUrl("/"),
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: dict.heroTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: dict.metaTitle,
    description: dict.metaDescription,
    images: ["/og/home.png"],
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    applicationCategory: "DesignApplication",
    operatingSystem: "Web",
    url: `${SITE_URL}/`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: dict.metaDescription,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="sb-hero">
        <div className="sb-container">
          <div className="sb-badge">{dict.heroBadge}</div>
          <h1 className="sb-h1">{dict.heroTitle}</h1>
          <p className="sb-lead">{dict.heroSubtitle}</p>
          <div className="sb-trust-strip" aria-label="Enterprise Specifications">
            <div className="sb-trust-item">
              <span className="sb-trust-k">Print Precision</span>
              <span className="sb-trust-v">300 / 600 DPI PNG, SVG &amp; PDF</span>
            </div>
            <div className="sb-trust-item">
              <span className="sb-trust-k">Jurisdictions</span>
              <span className="sb-trust-v">JP Hanko · DE USt-IdNr · FR SIRET · US</span>
            </div>
            <div className="sb-trust-item">
              <span className="sb-trust-k">Privacy Engine</span>
              <span className="sb-trust-v">100% Client-Side Canvas &amp; Vector</span>
            </div>
            <div className="sb-trust-item">
              <span className="sb-trust-k">Licensing</span>
              <span className="sb-trust-v">Pay-Once Credits · Zero Subscription</span>
            </div>
          </div>
          <StampStudio />
        </div>
      </section>

      <section id="templates" className="sb-section">
        <div className="sb-container">
          <span className="sb-eyebrow-label">Jurisdiction Templates</span>
          <h2 className="sb-h2">{dict.sectionTemplatesTitle}</h2>
          <p className="sb-lead">{dict.sectionTemplatesSub}</p>

          <div className="sb-grid-4">
            {STAMP_PRESETS.map((preset) => (
              <Link
                key={preset.slug}
                href={`/stamps/${preset.slug}`}
                className="sb-card sb-card-link"
              >
                <span className="sb-tag">{preset.category}</span>
                <h3 className="sb-h3" style={{ marginTop: 10 }}>
                  {preset.coreKeyword}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--sb-ink-soft)" }}>
                  {preset.heroLead.slice(0, 110)}...
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sb-section sb-section-alt">
        <div className="sb-container">
          <div className="sb-grid-2" style={{ alignItems: "center", gap: 28 }}>
            <div>
              <span className="sb-eyebrow-label">Enterprise Architecture</span>
              <h2 className="sb-h2">{dict.sectionFeaturesTitle}</h2>
              <div style={{ display: "grid", gap: 14, marginTop: 16 }}>
                {dict.features.map((feat) => (
                  <div key={feat.title} className="sb-card">
                    <h3 className="sb-h3">{feat.title}</h3>
                    <p style={{ margin: 0, fontSize: 15, color: "var(--sb-ink-soft)" }}>
                      {feat.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <figure className="sb-og-figure">
              <img
                src="/og/home.png"
                alt="StampBeam Editorial Vermilion Stamp Studio Overview"
                width={1200}
                height={630}
              />
              <figcaption className="sb-og-caption">
                StampBeam renders circular corporate seals, Japanese Hanko &amp; Kakuin, and European
                tax-ID stamps with transparent alpha export.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="sb-section">
        <div className="sb-container">
          <span className="sb-eyebrow-label">Production Workflow</span>
          <h2 className="sb-h2">{dict.sectionHowTitle}</h2>
          <div className="sb-grid-3" style={{ marginTop: 18 }}>
            {dict.steps.map((step) => (
              <div key={step.title} className="sb-card">
                <h3 className="sb-h3">{step.title}</h3>
                <p style={{ margin: 0, fontSize: 15, color: "var(--sb-ink-soft)" }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sb-section sb-section-alt">
        <div className="sb-container">
          <span className="sb-eyebrow-label">Compliance FAQ</span>
          <h2 className="sb-h2">{dict.sectionFaqTitle}</h2>
          <div className="sb-grid-2" style={{ marginTop: 16 }}>
            {dict.faqs.map((item) => (
              <div key={item.q} className="sb-faq-item">
                <h3 className="sb-faq-q">{item.q}</h3>
                <p className="sb-faq-a">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
