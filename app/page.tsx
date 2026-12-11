import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { StampStudio } from "@/components/StampStudio";
import { SaasConversionShowcase } from "@/components/SaasConversionShowcase";
import { CREDIT_PACKS } from "@/lib/credits";
import { getLocaleDict, NON_EN_LOCALES } from "@/lib/i18n";
import { canonicalUrl, SITE_NAME, SITE_URL } from "@/lib/site";
import { STAMP_PRESETS } from "@/lib/stamp-presets";

const dict = getLocaleDict("en");

const FEATURED_SLUGS = [
  "japanese-hanko-maker",
  "japanese-kakuin-square-seal",
  "round-company-seal-generator",
  "german-firmenstempel-ust-idnr",
  "french-tampon-entreprise-siret",
  "rectangular-date-stamp-online",
  "us-llc-corporate-seal",
  "transparent-png-stamp-maker",
];

const HOME_FAQS = [
  {
    q: "How does this online stamp maker create transparent PNG, vector SVG, and print PDF files?",
    a: "StampBeam renders every digital seal mathematically on an HTML5 Canvas and pure SVG geometry engine right in your browser. Free previews export at 150 DPI PNG, while Pro exports output 300/600 DPI alpha-transparent PNG, scalable vector SVG for laser engravers, and centered print-ready PDF.",
  },
  {
    q: "Can I design authentic Japanese Hanko (丸印) and square Kakuin (角印) company seals?",
    a: "Yes. Switch to Hanko or Kakuin shape in the online stamp maker to arrange Kanji vertically (縦書き) or horizontally (横書き) in traditional Mincho or Gothic typography with authentic vermilion red (朱肉) ink and subtle distressed grain.",
  },
  {
    q: "Does StampBeam support German Firmenstempel (USt-IdNr) and French Tampon Entreprise (SIRET)?",
    a: "Yes. Our corporate tax-ID stamp templates pre-configure structured multi-line blocks for legal entity name, street address, Handelsregister / USt-IdNr, or French RCS / SIRET / TVA Intracommunautaire numbers.",
  },
  {
    q: "Are my company seal designs uploaded to external servers when I preview them?",
    a: "No. Canvas rendering, distressed ink texture simulation, logo embedding, and file generation execute 100% client-side in your browser tab. Designs are only archived when you explicitly click Save to Cloud Library.",
  },
  {
    q: "Do I need a monthly subscription to download high-resolution digital stamps?",
    a: "Never. Design unlimited stamps and download watermarked draft previews 100% free. Unlock clean 300/600 DPI transparent PNG, laser-ready Vector SVG, Print PDF, and direct PDF stamping with permanent one-time packs starting at $19 (7-day money-back guarantee).",
  },
  {
    q: "What is the difference between AI Smart Mode and Classic Manual Mode?",
    a: "AI Smart Mode turns a plain-language prompt or reference stamp photo into a ready-to-edit digital seal layout in seconds. Classic Manual Mode gives full pixel-level control over geometry, ring borders, ink hex color, font, distressing, and custom emblem uploads.",
  },
];

export const metadata: Metadata = {
  title: dict.metaTitle,
  description: dict.metaDescription,
  alternates: {
    canonical: canonicalUrl("/"),
    languages: {
      "x-default": canonicalUrl("/"),
      en: canonicalUrl("/"),
      ...Object.fromEntries(NON_EN_LOCALES.map((loc) => [loc, canonicalUrl(`/${loc}`)])),
    },
  },
  openGraph: {
    title: dict.metaTitle,
    description: dict.metaDescription,
    url: canonicalUrl("/"),
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "StampBeam Online Stamp Maker Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: dict.metaTitle,
    description: dict.metaDescription,
    images: ["/og/home.png"],
  },
};

export default function HomePage() {
  const featured = FEATURED_SLUGS.map((slug) => STAMP_PRESETS.find((p) => p.slug === slug)).filter(
    (p): p is (typeof STAMP_PRESETS)[number] => Boolean(p)
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        applicationCategory: "DesignApplication",
        operatingSystem: "Web",
        url: `${SITE_URL}/`,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: dict.metaDescription,
      },
      {
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Above the Fold: Compact SaaS Hero + Seal Standards Bar + Live Studio */}
      <section className="sb-hero beh-hero-tight">
        <div className="sb-container">
          <div style={{ textAlign: "center", maxWidth: 780, margin: "0 auto 16px" }}>
            <div className="beh-hero-pill">
              <span>⚡ 600 DPI Alpha PNG + Laser Vector SVG · Free Live Studio · One-Time Buyout From $19</span>
            </div>
            <h1 className="sb-h1" style={{ margin: "0 auto 8px" }}>Online Company Stamp &amp; Hanko Maker</h1>
            <p className="sb-lead" style={{ margin: "0 auto 12px" }}>
              Design print-grade transparent PNG, CO2 laser SVG, and direct PDF seals in 60 seconds — 100% private in your browser.
            </p>
            <div className="beh-eco-strip" aria-label="Supported seal formats and jurisdictions">
              <span>600 DPI Alpha PNG</span>
              <span>CO2 Laser SVG</span>
              <span>Direct PDF Stamping</span>
              <span>US Notary &amp; LLC</span>
              <span>EU Tax &amp; Japan Hanko</span>
              <span>7-Day 100% Guarantee</span>
            </div>
          </div>
          <StampStudio />
        </div>
      </section>

      <SaasConversionShowcase />

      {/* H2 #1: Curated Flagship Stamp Templates (Scalable Hub-and-Spoke) */}
      <section id="templates" className="sb-section">
        <div className="sb-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
            <div>
              <span className="sb-eyebrow-label">Flagship Templates</span>
              <h2 className="sb-h2" style={{ marginBottom: 6 }}>Popular Company Seal &amp; Digital Stamp Templates</h2>
              <p style={{ margin: 0, color: "var(--sb-ink-soft)", maxWidth: 640 }}>
                Start from a jurisdiction-ready corporate seal, Japanese Hanko, or tax-ID stamp preset—or explore our full expanding catalog.
              </p>
            </div>
            <Link href="/stamps" className="sb-btn sb-btn-secondary">
              <span>Browse All Stamp Templates</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="sb-grid-4">
            {featured.map((preset) => (
              <Link key={preset.slug} href={`/stamps/${preset.slug}`} className="sb-card sb-card-link">
                <span className="sb-tag">{preset.category}</span>
                <h3 className="sb-h3" style={{ marginTop: 10, marginBottom: 0 }}>
                  {preset.coreKeyword}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #2: Vector Precision & Print Architecture */}
      <section className="sb-section sb-section-alt">
        <div className="sb-container">
          <div className="sb-grid-2" style={{ alignItems: "center", gap: 36 }}>
            <div>
              <span className="sb-eyebrow-label">Print &amp; Digital Precision</span>
              <h2 className="sb-h2">Built for Electronic PDF Signing &amp; Physical Rubber Engraving</h2>
              <p style={{ color: "var(--sb-ink-soft)", margin: "0 0 20px" }}>
                Unlike blurry legacy stamp generators, StampBeam calculates curved perimeter typography, inner star dividers, and micro-distressed ink noise in mathematical vector coordinates.
              </p>
              <div style={{ display: "grid", gap: 12 }}>
                {dict.features.map((feat) => (
                  <div key={feat.title} className="sb-card" style={{ padding: 18 }}>
                    <h3 className="sb-h3">{feat.title}</h3>
                    <p style={{ margin: 0, fontSize: 14.5, color: "var(--sb-ink-soft)" }}>{feat.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <figure className="sb-og-figure">
              <img
                src="/og/home.png"
                alt="StampBeam online stamp maker showing circular corporate seal, Japanese Hanko, and vector SVG export"
                width={1200}
                height={630}
              />
              <figcaption className="sb-og-caption">
                Transparent alpha PNG (300/600 DPI), mathematical Vector SVG, and print-centered PDF from one online stamp maker.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* H2 #3: Supported Stamp Geometry & Global Jurisdictions */}
      <section className="sb-section">
        <div className="sb-container">
          <span className="sb-eyebrow-label">Global Standards</span>
          <h2 className="sb-h2">Supported Digital Stamp Formats &amp; Business Jurisdictions</h2>
          <p className="sb-lead">
            One online stamp maker engineered for international contracts, invoices, notary packets, and official filings.
          </p>
          <div className="sb-grid-4">
            {[
              {
                tag: "ROUND & OVAL",
                title: "Corporate & Notary Seals",
                body: "Curved top and bottom ring text, double-border strokes, star separators, and center logo or registration number for US LLCs, UK Ltds, and global corporations.",
              },
              {
                tag: "JAPAN 印鑑",
                title: "Hanko (丸印) & Kakuin (角印)",
                body: "Vertical Kanji layout (縦書き), traditional Mincho/Gothic glyphs, vermilion Shunikku ink presets, and balanced inner seal framing.",
              },
              {
                tag: "EU TAX-ID",
                title: "Firmenstempel & Tampon SIRET",
                body: "Clean rectangular multi-line corporate address blocks formatted for German USt-IdNr / HRB and French SIRET / RCS / TVA numbers.",
              },
              {
                tag: "WORKFLOW",
                title: "Date, Approved & Paid Stamps",
                body: "Accounting status stamps, dynamic ISO/EU/US date lines, and distressed rubber ink textures for PDF invoices and warehouse slips.",
              },
            ].map((item) => (
              <div key={item.title} className="sb-card">
                <span className="sb-tag">{item.tag}</span>
                <h3 className="sb-h3" style={{ marginTop: 12 }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--sb-ink-soft)" }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #4: 3-Step Production Workflow */}
      <section className="sb-section sb-section-alt">
        <div className="sb-container">
          <span className="sb-eyebrow-label">Workflow</span>
          <h2 className="sb-h2">How to Create a Custom Online Stamp in 3 Steps</h2>
          <div className="sb-grid-3" style={{ marginTop: 22 }}>
            {dict.steps.map((step, idx) => (
              <div key={step.title} className="sb-card">
                <span className="sb-tag">STEP 0{idx + 1}</span>
                <h3 className="sb-h3" style={{ marginTop: 12 }}>{step.title}</h3>
                <p style={{ margin: 0, fontSize: 14.5, color: "var(--sb-ink-soft)" }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #5: AI Smart Mode vs Classic Manual Mode */}
      <section className="sb-section">
        <div className="sb-container">
          <span className="sb-eyebrow-label">Dual-Mode Studio</span>
          <h2 className="sb-h2">AI Smart Mode vs. Classic Manual Stamp Editor</h2>
          <p className="sb-lead">
            Draft a compliant company seal in one prompt with AI, or switch instantly to Classic Manual Mode for exact millimeter, border, and ink adjustments.
          </p>
          <div className="sb-grid-2">
            <div className="sb-card">
              <span className="sb-tag">AI SMART MODE</span>
              <h3 className="sb-h3" style={{ marginTop: 12 }}>Instant Natural-Language &amp; Reference Matching</h3>
              <ul style={{ margin: "10px 0 0", paddingLeft: 18, display: "grid", gap: 8, color: "var(--sb-ink-soft)", fontSize: 14.5 }}>
                <li>Describe your entity name, tax ID, language, and stamp style in one sentence.</li>
                <li>Auto-selects optimal geometry (round, oval, square Kakuin, or rectangular tax seal).</li>
                <li>Optionally sample dominant ink hex and aspect ratio from an old stamp photo locally.</li>
              </ul>
            </div>
            <div className="sb-card">
              <span className="sb-tag">CLASSIC MANUAL MODE</span>
              <h3 className="sb-h3" style={{ marginTop: 12 }}>Full Deterministic Canvas &amp; Vector Controls</h3>
              <ul style={{ margin: "10px 0 0", paddingLeft: 18, display: "grid", gap: 8, color: "var(--sb-ink-soft)", fontSize: 14.5 }}>
                <li>Direct sliders for outer/inner ring text, border style, rotation, and ink distressing.</li>
                <li>Upload crisp SVG/PNG company emblems straight into the center crest.</li>
                <li>Zero AI latency—100% offline deterministic rendering inside your browser.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #6: Privacy & Enterprise Export Standards */}
      <section className="sb-section sb-section-alt">
        <div className="sb-container">
          <span className="sb-eyebrow-label">Trust &amp; Security</span>
          <h2 className="sb-h2">Client-Side Privacy &amp; Commercial Licensing</h2>
          <div className="sb-grid-3" style={{ marginTop: 22 }}>
            {[
              {
                title: "100% Browser-Local Rendering",
                body: "Company registration numbers, tax IDs, and custom logos stay inside your browser Canvas while designing and previewing your digital seal.",
              },
              {
                title: "Laser-Engraver Vector SVG",
                body: "Pro Vector SVG exports preserve razor-sharp paths with zero raster artifacts—ready for Trodat, Colop, Shiny, or Shachihata stamp makers.",
              },
              {
                title: "Full Commercial Usage Rights",
                body: "Every exported digital stamp belongs to your business for unlimited invoices, PDF contracts, letterheads, and physical rubber stamps.",
              },
            ].map((item) => (
              <div key={item.title} className="sb-card">
                <h3 className="sb-h3">{item.title}</h3>
                <p style={{ margin: 0, fontSize: 14.5, color: "var(--sb-ink-soft)" }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #7: Transparent One-Time Credit Packs */}
      <section className="sb-section">
        <div className="sb-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
            <div>
              <span className="sb-eyebrow-label">Pricing</span>
              <h2 className="sb-h2" style={{ marginBottom: 6 }}>Pay-Once Credit Packs — Zero Subscriptions</h2>
              <p style={{ margin: 0, color: "var(--sb-ink-soft)" }}>
                Preview unlimited stamps free. Unlock 300/600 DPI PNG, Vector SVG, and Print PDF with permanent credits.
              </p>
            </div>
            <Link href="/pricing" className="sb-btn sb-btn-dark">
              <span>View Credit Packs</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="sb-grid-3">
            {CREDIT_PACKS.map((pack) => (
              <div key={pack.id} className="sb-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3 className="sb-h3" style={{ margin: 0 }}>{pack.name}</h3>
                  {pack.badge && <span className="sb-tag">{pack.badge}</span>}
                </div>
                <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", fontFamily: "var(--sb-font-sans)" }}>
                  ${pack.priceUsd} <span style={{ fontSize: 13.5, fontWeight: 500, color: "var(--sb-ink-muted)" }}>/ {pack.credits} credits</span>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 6, fontSize: 14, color: "var(--sb-ink-soft)" }}>
                  {pack.features.slice(0, 3).map((f) => (
                    <li key={f} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <Check size={14} aria-hidden="true" style={{ color: "var(--sb-vermilion)", flexShrink: 0 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #8: Frequently Asked Questions */}
      <section className="sb-section sb-section-alt">
        <div className="sb-container">
          <span className="sb-eyebrow-label">FAQ</span>
          <h2 className="sb-h2">Frequently Asked Questions About Online Stamp Making</h2>
          <div className="sb-grid-2" style={{ marginTop: 22 }}>
            {HOME_FAQS.map((item) => (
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
