import type { Metadata } from "next";
import Link from "next/link";
import { canonicalUrl, SITE_NAME, SITE_URL } from "@/lib/site";
import { STAMP_PRESETS } from "@/lib/stamp-presets";

export const metadata: Metadata = {
  title: `Online Stamp & Digital Seal Templates | ${SITE_NAME}`,
  description:
    "Browse the complete catalog of StampBeam online stamp templates: Japanese Hanko & Kakuin, German Firmenstempel, French SIRET stamps, round corporate seals, and date stamps.",
  alternates: { canonical: canonicalUrl("/stamps") },
  openGraph: {
    title: `Online Stamp & Digital Seal Templates | ${SITE_NAME}`,
    description:
      "Browse every jurisdiction-ready company seal, Japanese Hanko, tax-ID stamp, and vector SVG stamp template in StampBeam.",
    url: canonicalUrl("/stamps"),
    images: [{ url: "/og/stamps-catalog.png", width: 1200, height: 630, alt: "StampBeam Stamp Template Catalog" }],
  },
};

export default function StampsCatalogPage() {
  const categories = Array.from(new Set(STAMP_PRESETS.map((p) => p.category)));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${SITE_NAME} Stamp & Seal Template Catalog`,
    url: `${SITE_URL}/stamps`,
    numberOfItems: STAMP_PRESETS.length,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="sb-hero">
        <div className="sb-container">
          <nav className="sb-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Stamp Catalog</span>
          </nav>
          <h1 className="sb-h1">Online Stamp &amp; Seal Template Catalog</h1>
          <p className="sb-lead">
            Select a legal jurisdiction or stamp format below to open the live browser studio with exact millimeter proportions, borders, and 300/600 DPI export presets.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {categories.map((cat) => (
              <a
                key={cat}
                href={`#cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="sb-btn sb-btn-secondary"
                style={{ minHeight: 38, padding: "0 14px", fontSize: 13 }}
              >
                {cat}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sb-section">
        <div className="sb-container" style={{ display: "grid", gap: 48 }}>
          {categories.map((cat) => {
            const items = STAMP_PRESETS.filter((p) => p.category === cat);
            return (
              <div key={cat} id={`cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                <span className="sb-eyebrow-label">{cat}</span>
                <h2 className="sb-h2">{cat} Stamp Templates</h2>
                <div className="sb-grid-4" style={{ marginTop: 18 }}>
                  {items.map((preset) => (
                    <Link
                      key={preset.slug}
                      href={`/stamps/${preset.slug}`}
                      className="sb-card sb-card-link"
                    >
                      <span className="sb-tag">{preset.category}</span>
                      <h3 className="sb-h3" style={{ marginTop: 10 }}>
                        {preset.coreKeyword}
                      </h3>
                      <p style={{ margin: 0, fontSize: 13.5, color: "var(--sb-ink-soft)" }}>
                        {preset.heroLead.slice(0, 95)}…
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
