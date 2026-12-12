import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ShieldAlert } from "lucide-react";
import { StampStudio } from "@/components/StampStudio";
import { DirectCheckoutButton } from "@/components/PricingClient";
import { SaasConversionShowcase } from "@/components/SaasConversionShowcase";
import { CREDIT_PACKS } from "@/lib/credits";
import {
  EU_LOCALIZED_STAMPS,
  getEuHreflangMap,
  getEuLocalizedStamp,
} from "@/lib/eu-localized-stamps";
import { canonicalUrl, SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return EU_LOCALIZED_STAMPS.map((item) => ({
    locale: item.locale,
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = getEuLocalizedStamp(locale, slug);
  if (!page) return {};

  const url = canonicalUrl(`/${page.locale}/${page.slug}`);
  return {
    title: page.title,
    description: page.metaDescription,
    alternates: {
      canonical: url,
      languages: getEuHreflangMap(canonicalUrl),
    },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url,
      locale: page.htmlLang,
      images: [{ url: page.ogImage, width: 1200, height: 630, alt: page.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.metaDescription,
      images: [page.ogImage],
    },
  };
}

export default async function EuLocalizedStampInnerPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const page = getEuLocalizedStamp(locale, slug);
  if (!page) {
    notFound();
  }

  const variant = page.layoutVariant;
  const pageUrl = canonicalUrl(`/${page.locale}/${page.slug}`);
  const relatedEuPages = EU_LOCALIZED_STAMPS.filter(
    (item) => item.locale !== page.locale
  );

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: `${page.h1} — ${SITE_NAME}`,
        inLanguage: page.htmlLang,
        applicationCategory: "DesignApplication",
        operatingSystem: "Web",
        url: pageUrl,
        image: `${SITE_URL}${page.ogImage}`,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description: page.metaDescription,
      },
      {
        "@type": "HowTo",
        name: page.stepsHeading,
        inLanguage: page.htmlLang,
        step: page.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.detail,
        })),
      },
      {
        "@type": "BreadcrumbList",
        inLanguage: page.htmlLang,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: page.breadcrumbs.home, item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: page.breadcrumbs.localeLabel,
            item: canonicalUrl(`/${page.locale}`),
          },
          { "@type": "ListItem", position: 3, name: page.breadcrumbs.current, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        inLanguage: page.htmlLang,
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  const breadcrumbsNav = (
    <nav className="sb-breadcrumbs" aria-label="Breadcrumb">
      <Link href="/"><span>{page.breadcrumbs.home}</span></Link>
      <span>/</span>
      <Link href={`/${page.locale}`}><span>{page.breadcrumbs.localeLabel}</span></Link>
      <span>/</span>
      <span>{page.breadcrumbs.current}</span>
    </nav>
  );

  const trustPillsRow = (
    <div className="sb-trust-pills" style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "0 0 18px" }}>
      {page.trustBadges.map((b) => (
        <span
          key={b}
          style={{
            fontSize: 12.5,
            fontWeight: 600,
            padding: "5px 11px",
            borderRadius: 999,
            background: "#fff",
            border: "1px solid var(--sb-border, #dfd6c7)",
            color: "var(--sb-ink)",
          }}
        >
          ✓ {b}
        </span>
      ))}
    </div>
  );

  /* ── Editorial / Spec Blocks (Renders OG Image Visibly) ── */
  const editorialSplitSection = (
    <section key="editorial-split" className="sb-section">
      <div className="sb-container">
        <div className="sb-grid-2" style={{ alignItems: "start", gap: 32 }}>
          <div style={{ minWidth: 0 }}>
            <h2 className="sb-h2">{page.whyHeading}</h2>
            <p style={{ fontSize: 17, fontWeight: 700, color: "var(--sb-ink)", margin: "12px 0 14px", lineHeight: 1.55 }}>
              {page.whyLead}
            </p>
            {page.whyParagraphs.map((para, i) => (
              <p key={i} style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, lineHeight: 1.7, margin: "0 0 14px" }}>
                {para}
              </p>
            ))}
            <ul style={{ paddingLeft: 20, margin: "12px 0 0", display: "grid", gap: 8 }}>
              {page.useCases.map((uc) => (
                <li key={uc} style={{ color: "var(--sb-ink)", fontSize: 15 }}>
                  {uc}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display: "grid", gap: 18, minWidth: 0 }}>
            <div style={{ background: "#1b1a18", color: "#faf8f4", borderRadius: 16, padding: 22 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: "#fca5a5", textTransform: "uppercase", marginBottom: 10 }}>
                {page.specTitle}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))", gap: 12 }}>
                {page.specMetrics.map((m) => (
                  <div key={m.label} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 10, padding: "10px 12px" }}>
                    <div style={{ fontSize: 11, color: "#a8a29e", textTransform: "uppercase" }}>{m.label}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{m.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <figure className="sb-og-figure" style={{ margin: 0 }}>
              <img
                src={page.ogImage}
                alt={page.h1}
                width={1200}
                height={630}
                loading="eager"
              />
              <figcaption className="sb-og-caption">{page.ogCaption}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );

  const kpiAndEditorialSection = (
    <section key="kpi-editorial" className="sb-section">
      <div className="sb-container">
        <div className="sb-kpi-bar" style={{ marginBottom: 34 }}>
          {page.specMetrics.map((m) => (
            <div key={m.label} className="sb-kpi-tile">
              <div style={{ fontSize: 11, fontFamily: "var(--sb-font-mono)", textTransform: "uppercase", letterSpacing: "0.06em", color: "#94a3b8" }}>
                {m.label}
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, marginTop: 6, color: "#ffffff" }}>{m.value}</div>
            </div>
          ))}
        </div>

        <div className="sb-grid-2" style={{ alignItems: "center", gap: 32 }}>
          <div style={{ minWidth: 0 }}>
            <h2 className="sb-h2">{page.whyHeading}</h2>
            <p style={{ fontSize: 16.5, fontWeight: 700, color: "var(--sb-ink)", margin: "10px 0 12px", lineHeight: 1.55 }}>
              {page.whyLead}
            </p>
            {page.whyParagraphs.map((para, i) => (
              <p key={i} style={{ color: "var(--sb-ink-soft)", fontSize: 15, lineHeight: 1.7, margin: "0 0 12px" }}>
                {para}
              </p>
            ))}
            <ul style={{ paddingLeft: 20, margin: "10px 0 0", display: "grid", gap: 6 }}>
              {page.useCases.map((uc) => (
                <li key={uc} style={{ color: "var(--sb-ink)", fontSize: 14.5 }}>{uc}</li>
              ))}
            </ul>
          </div>
          <figure className="sb-og-figure" style={{ margin: 0 }}>
            <img src={page.ogImage} alt={page.h1} width={1200} height={630} loading="eager" />
            <figcaption className="sb-og-caption">{page.ogCaption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );

  const specImageSplitSection = (
    <section key="spec-image-split" className="sb-section">
      <div className="sb-container">
        <div className="sb-grid-2" style={{ alignItems: "start", gap: 32 }}>
          <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
            <figure className="sb-og-figure" style={{ margin: 0 }}>
              <img src={page.ogImage} alt={page.h1} width={1200} height={630} loading="eager" />
              <figcaption className="sb-og-caption">{page.ogCaption}</figcaption>
            </figure>
            <div className="sb-card" style={{ padding: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 700, fontFamily: "var(--sb-font-mono)", textTransform: "uppercase", color: "var(--sb-vermilion)", marginBottom: 10 }}>
                {page.specTitle}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))", gap: 10 }}>
                {page.specMetrics.map((m) => (
                  <div key={m.label} style={{ padding: "8px 10px", borderRadius: 8, background: "var(--sb-paper-muted)", border: "1px solid var(--sb-border)" }}>
                    <div style={{ fontSize: 10.5, color: "var(--sb-ink-muted)", textTransform: "uppercase" }}>{m.label}</div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 3 }}>{m.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ minWidth: 0 }}>
            <h2 className="sb-h2">{page.whyHeading}</h2>
            <p style={{ fontSize: 16.5, fontWeight: 700, color: "var(--sb-ink)", margin: "10px 0 12px", lineHeight: 1.55 }}>
              {page.whyLead}
            </p>
            {page.whyParagraphs.map((para, i) => (
              <p key={i} style={{ color: "var(--sb-ink-soft)", fontSize: 15, lineHeight: 1.7, margin: "0 0 12px" }}>
                {para}
              </p>
            ))}
            <ul style={{ paddingLeft: 20, margin: "12px 0 0", display: "grid", gap: 7 }}>
              {page.useCases.map((uc) => (
                <li key={uc} style={{ color: "var(--sb-ink)", fontSize: 14.5 }}>{uc}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );

  /* ── Visual Showcase Variants (Renders All 3 WebP Walkthrough Images) ── */
  const visuals3ColSection = (
    <section key="visuals-3col" className="sb-section sb-section-alt">
      <div className="sb-container">
        <h2 className="sb-h2">{page.visualsHeading}</h2>
        <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, maxWidth: 760, margin: "8px 0 22px" }}>
          {page.visualsIntro}
        </p>
        <div className="sb-grid-3" style={{ gap: 20 }}>
          {page.visuals.map((v) => (
            <figure key={v.src} className="sb-card" style={{ margin: 0, padding: 0, overflow: "hidden" }}>
              <img src={v.src} alt={v.alt} width={1200} height={750} style={{ width: "100%", height: "auto", display: "block" }} />
              <figcaption style={{ padding: 16 }}>
                <h3 className="sb-h3" style={{ margin: "0 0 6px", fontSize: 17 }}>{v.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--sb-ink-soft)", lineHeight: 1.55 }}>{v.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );

  const visualsHeroPlusTwoSection = (
    <section key="visuals-wide-two" className="sb-section sb-section-alt">
      <div className="sb-container">
        <h2 className="sb-h2">{page.visualsHeading}</h2>
        <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, maxWidth: 760, margin: "8px 0 22px" }}>
          {page.visualsIntro}
        </p>
        <figure className="sb-card" style={{ margin: "0 0 20px", padding: 0, overflow: "hidden" }}>
          <div className="sb-grid-2" style={{ gap: 0, alignItems: "center" }}>
            <img src={page.visuals[0].src} alt={page.visuals[0].alt} width={1200} height={750} style={{ width: "100%", height: "auto", display: "block" }} />
            <figcaption style={{ padding: 24 }}>
              <span className="sb-tag">{page.countryBadge}</span>
              <h3 className="sb-h3" style={{ margin: "12px 0 8px", fontSize: 21 }}>{page.visuals[0].title}</h3>
              <p style={{ margin: 0, fontSize: 15, color: "var(--sb-ink-soft)", lineHeight: 1.65 }}>{page.visuals[0].caption}</p>
            </figcaption>
          </div>
        </figure>
        <div className="sb-grid-2" style={{ gap: 20 }}>
          {page.visuals.slice(1).map((v) => (
            <figure key={v.src} className="sb-card" style={{ margin: 0, padding: 0, overflow: "hidden" }}>
              <img src={v.src} alt={v.alt} width={1200} height={750} style={{ width: "100%", height: "auto", display: "block" }} />
              <figcaption style={{ padding: 18 }}>
                <h3 className="sb-h3" style={{ margin: "0 0 6px", fontSize: 17 }}>{v.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--sb-ink-soft)", lineHeight: 1.55 }}>{v.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );

  const visualsAlternatingSection = (
    <section key="visuals-alt-rows" className="sb-section">
      <div className="sb-container">
        <h2 className="sb-h2">{page.visualsHeading}</h2>
        <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, maxWidth: 760, margin: "8px 0 22px" }}>
          {page.visualsIntro}
        </p>
        <div style={{ display: "grid", gap: 20 }}>
          {page.visuals.map((v, idx) => (
            <figure
              key={v.src}
              className={`sb-alt-visual-row${idx % 2 === 1 ? " sb-alt-visual-row-rev" : ""}`}
              style={{ margin: 0 }}
            >
              <div className="sb-alt-visual-media" style={{ borderRadius: 10, overflow: "hidden", border: "1px solid var(--sb-border)" }}>
                <img src={v.src} alt={v.alt} width={1200} height={750} style={{ width: "100%", height: "auto", display: "block" }} />
              </div>
              <figcaption className="sb-alt-visual-copy" style={{ minWidth: 0 }}>
                <span className="sb-tag">0{idx + 1} · {page.locale.toUpperCase()}</span>
                <h3 className="sb-h3" style={{ margin: "10px 0 8px", fontSize: 20 }}>{v.title}</h3>
                <p style={{ margin: 0, fontSize: 15, color: "var(--sb-ink-soft)", lineHeight: 1.65 }}>{v.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );

  const visualsBentoSection = (
    <section key="visuals-bento" className="sb-section sb-section-alt">
      <div className="sb-container">
        <h2 className="sb-h2">{page.visualsHeading}</h2>
        <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, maxWidth: 760, margin: "8px 0 22px" }}>
          {page.visualsIntro}
        </p>
        <div className="sb-bento-visuals">
          <figure className="sb-card" style={{ margin: 0, padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <img src={page.visuals[0].src} alt={page.visuals[0].alt} width={1200} height={750} style={{ width: "100%", height: "auto", display: "block" }} />
            <figcaption style={{ padding: 20, marginTop: "auto" }}>
              <span className="sb-tag">{page.countryBadge}</span>
              <h3 className="sb-h3" style={{ margin: "10px 0 6px", fontSize: 19 }}>{page.visuals[0].title}</h3>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--sb-ink-soft)", lineHeight: 1.6 }}>{page.visuals[0].caption}</p>
            </figcaption>
          </figure>
          <div className="sb-bento-stack">
            {page.visuals.slice(1).map((v) => (
              <figure key={v.src} className="sb-card" style={{ margin: 0, padding: 0, overflow: "hidden" }}>
                <img src={v.src} alt={v.alt} width={1200} height={750} style={{ width: "100%", height: "auto", display: "block" }} />
                <figcaption style={{ padding: 15 }}>
                  <h3 className="sb-h3" style={{ margin: "0 0 4px", fontSize: 16 }}>{v.title}</h3>
                  <p style={{ margin: 0, fontSize: 13.5, color: "var(--sb-ink-soft)", lineHeight: 1.5 }}>{v.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  /* ── Steps Variants ── */
  const stepsHorizontalCards = (
    <section key="steps-cards" className="sb-section">
      <div className="sb-container">
        <h2 className="sb-h2">{page.stepsHeading}</h2>
        <div className="sb-grid-3" style={{ marginTop: 20, gap: 20 }}>
          {page.steps.map((step) => (
            <article key={step.num} className="sb-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 42,
                  height: 42,
                  borderRadius: 10,
                  background: "#c42b23",
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: 16,
                  fontFamily: "ui-monospace, SFMono-Regular, monospace",
                }}
              >
                {step.num}
              </span>
              <h3 className="sb-h3" style={{ margin: 0, fontSize: 18 }}>{step.title}</h3>
              <p style={{ margin: 0, fontSize: 15, color: "var(--sb-ink-soft)", lineHeight: 1.6 }}>{step.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  const stepsTimelineRail = (
    <section key="steps-timeline" className="sb-section">
      <div className="sb-container">
        <h2 className="sb-h2">{page.stepsHeading}</h2>
        <div className="sb-timeline-rail">
          {page.steps.map((step) => (
            <article key={step.num} className="sb-timeline-node">
              <span className="sb-timeline-dot" aria-hidden="true">{step.num}</span>
              <h3 className="sb-h3" style={{ margin: "0 0 6px", fontSize: 18 }}>{step.title}</h3>
              <p style={{ margin: 0, fontSize: 15, color: "var(--sb-ink-soft)", lineHeight: 1.65 }}>{step.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  const stepsChecklistSection = (
    <section key="steps-checklist" className="sb-section sb-section-alt">
      <div className="sb-container">
        <h2 className="sb-h2">{page.stepsHeading}</h2>
        <div className="sb-checklist-steps">
          {page.steps.map((step) => (
            <div key={step.num} className="sb-checklist-step-row">
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "4px 10px",
                  borderRadius: 999,
                  background: "#fef2f2",
                  color: "#991b1b",
                  fontFamily: "var(--sb-font-mono)",
                  fontSize: 12,
                  fontWeight: 800,
                }}
              >
                {step.num}
              </span>
              <div style={{ minWidth: 0 }}>
                <h3 className="sb-h3" style={{ margin: "0 0 4px", fontSize: 17 }}>{step.title}</h3>
                <p style={{ margin: 0, fontSize: 14.5, color: "var(--sb-ink-soft)", lineHeight: 1.6 }}>{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const stepsQuickStartBanner = (
    <section key="steps-quickstart" className="sb-section" style={{ paddingBottom: 24 }}>
      <div className="sb-container">
        <div className="sb-quickstart-banner">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
            <h2 className="sb-h2" style={{ margin: 0, color: "#ffffff", fontSize: "clamp(22px, 2.6vw, 30px)" }}>
              {page.stepsHeading}
            </h2>
            <span style={{ fontFamily: "var(--sb-font-mono)", fontSize: 11.5, color: "#fca5a5", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              {page.countryBadge}
            </span>
          </div>
          <div className="sb-quickstart-grid">
            {page.steps.map((step) => (
              <article key={step.num} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: 16, border: "1px solid rgba(255,255,255,0.08)" }}>
                <span style={{ fontFamily: "var(--sb-font-mono)", fontSize: 12, fontWeight: 800, color: "#f87171" }}>
                  {step.num} / 03
                </span>
                <h3 className="sb-h3" style={{ margin: "6px 0 6px", color: "#ffffff", fontSize: 16.5 }}>{step.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "#cbd5e1", lineHeight: 1.55 }}>{step.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  const complianceSection = (
    <section key="compliance" className="sb-section sb-section-alt">
      <div className="sb-container">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <h2 className="sb-h2" style={{ margin: 0 }}>{page.complianceHeading}</h2>
          <span className="sb-tag">{page.statuteBadge}</span>
        </div>
        <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, lineHeight: 1.65, maxWidth: 860, margin: "10px 0 20px" }}>
          {page.complianceSummary}
        </p>
        <div className="sb-grid-2" style={{ gap: 16 }}>
          {page.mandatoryElements.map((el) => (
            <article key={el.tag} className="sb-card" style={{ borderLeft: "4px solid #c42b23", padding: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                <span style={{ fontSize: 11.5, fontWeight: 800, padding: "2px 8px", borderRadius: 6, background: "#fef2f2", color: "#991b1b", fontFamily: "monospace" }}>
                  {el.tag}
                </span>
                <h3 className="sb-h3" style={{ margin: 0, fontSize: 16 }}>{el.label}</h3>
              </div>
              <p style={{ margin: 0, fontSize: 14, color: "var(--sb-ink-soft)", lineHeight: 1.55 }}>{el.detail}</p>
            </article>
          ))}
        </div>
        <div className="sb-grid-3" style={{ marginTop: 16, gap: 16 }}>
          <div className="sb-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#78716c" }}>{page.ui.jurisdictionLabel}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--sb-ink)", marginTop: 5 }}>{page.jurisdiction}</div>
            <div style={{ fontSize: 13.5, color: "var(--sb-ink-soft)", marginTop: 4 }}>{page.standardDimensions}</div>
          </div>
          <div className="sb-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#78716c" }}>{page.ui.engravingLabel}</div>
            <div style={{ fontSize: 13.5, color: "var(--sb-ink)", marginTop: 5, lineHeight: 1.55 }}>{page.engravingSpec}</div>
          </div>
          <div className="sb-card" style={{ padding: 16, background: "#fffbeb", borderColor: "#fde68a" }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#92400e" }}>{page.ui.boundaryLabel}</div>
            <div style={{ fontSize: 13.5, color: "#78350f", marginTop: 5, lineHeight: 1.55 }}>{page.legalBoundary}</div>
          </div>
        </div>
      </div>
    </section>
  );

  const capabilitiesSection = (
    <section key="caps" className="sb-section sb-section-alt">
      <div className="sb-container">
        <h2 className="sb-h2">{page.capabilitiesHeading}</h2>
        <div className="sb-grid-3" style={{ marginTop: 18, gap: 18 }}>
          {page.capabilities.map((cap, idx) => (
            <div key={idx} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 4px" }}>
              <span
                style={{
                  flexShrink: 0,
                  width: 24,
                  height: 24,
                  borderRadius: 999,
                  background: "#dcfce7",
                  color: "#15803d",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: 2,
                }}
              >
                <Check size={14} aria-hidden="true" />
              </span>
              <p style={{ margin: 0, fontSize: 15, color: "var(--sb-ink)", lineHeight: 1.6 }}>{cap}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const scopeSection = (
    <section key="scope" className="sb-section">
      <div className="sb-container">
        <h2 className="sb-h2">{page.scopeHeading}</h2>
        <div className="sb-grid-2" style={{ marginTop: 18, gap: 20 }}>
          <article className="sb-card" style={{ borderTop: "4px solid #15803d" }}>
            <h3 className="sb-h3" style={{ color: "#166534", margin: "0 0 12px" }}>{page.inScopeTitle}</h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 10 }}>
              {page.inScope.map((item) => (
                <li key={item} style={{ fontSize: 15, color: "var(--sb-ink)", lineHeight: 1.55 }}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="sb-card" style={{ borderTop: "4px solid #b45309" }}>
            <h3 className="sb-h3" style={{ color: "#9a3412", margin: "0 0 12px" }}>{page.outScopeTitle}</h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 10 }}>
              {page.outScope.map((item) => (
                <li key={item} style={{ fontSize: 15, color: "var(--sb-ink-soft)", lineHeight: 1.55 }}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );

  const personasSection = (
    <section key="personas" className="sb-section sb-section-alt">
      <div className="sb-container">
        <h2 className="sb-h2">{page.personasHeading}</h2>
        <div className="sb-grid-3" style={{ marginTop: 18, gap: 20 }}>
          {page.personas.map((p) => (
            <article key={p.role} className="sb-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="sb-tag" style={{ alignSelf: "flex-start" }}>{p.badge}</span>
              <h3 className="sb-h3" style={{ margin: 0, fontSize: 18 }}>{p.role}</h3>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--sb-ink-soft)", lineHeight: 1.6 }}>
                <strong>{page.ui.scenarioLabel}:</strong> {p.scenario}
              </p>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--sb-ink)", lineHeight: 1.6 }}>
                <strong>{page.ui.outcomeLabel}:</strong> {p.outcome}
              </p>
              <p style={{ margin: "auto 0 0", paddingTop: 10, borderTop: "1px solid var(--sb-border, #e7dfd0)", fontSize: 13.5, fontWeight: 600, color: "#c42b23" }}>
                {page.ui.takeawayLabel}: {p.takeaway}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  /* ── 5 Distinct Hero Headers ── */
  const heroHeader =
    variant === 1 ? (
      <div className="sb-hero-centered">
        {breadcrumbsNav}
        <div className="sb-badge">{page.countryBadge}</div>
        <h1 className="sb-h1">{page.h1}</h1>
        <p className="sb-lead" style={{ textWrap: "balance" }}>{page.lead}</p>
        {trustPillsRow}
      </div>
    ) : variant === 2 ? (
      <>
        {breadcrumbsNav}
        <div className="sb-hero-exec-split">
          <div style={{ minWidth: 0 }}>
            <div className="sb-badge">{page.countryBadge}</div>
            <h1 className="sb-h1">{page.h1}</h1>
            <p className="sb-lead" style={{ textWrap: "balance", marginBottom: 14 }}>{page.lead}</p>
            {trustPillsRow}
          </div>
          <aside
            style={{
              background: "#14161b",
              color: "#f8fafc",
              borderRadius: 14,
              padding: 18,
              border: "1px solid rgba(255,255,255,0.1)",
              minWidth: 0,
            }}
          >
            <div style={{ fontFamily: "var(--sb-font-mono)", fontSize: 11, color: "#fca5a5", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              {page.statuteBadge}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, marginTop: 8 }}>{page.jurisdiction}</div>
            <div style={{ fontSize: 13, color: "#cbd5e1", marginTop: 6, lineHeight: 1.5 }}>{page.standardDimensions}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
              {page.specMetrics.slice(0, 2).map((m) => (
                <div key={m.label} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 8, padding: "8px 10px" }}>
                  <div style={{ fontSize: 10, color: "#94a3b8", textTransform: "uppercase" }}>{m.label}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, marginTop: 2 }}>{m.value}</div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </>
    ) : variant === 3 ? (
      <>
        {breadcrumbsNav}
        <div className="sb-hero-accent-frame">
          <span className="sb-eyebrow-label">{page.countryBadge}</span>
          <h1 className="sb-h1">{page.h1}</h1>
          <p className="sb-lead" style={{ textWrap: "balance", marginBottom: 14 }}>{page.lead}</p>
          {trustPillsRow}
        </div>
      </>
    ) : variant === 4 ? (
      <>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12 }}>
          {breadcrumbsNav}
          <span className="sb-tag">{page.countryBadge}</span>
        </div>
        <h1 className="sb-h1" style={{ marginBottom: 10 }}>{page.h1}</h1>
        <p className="sb-lead" style={{ textWrap: "balance", marginBottom: 14 }}>{page.lead}</p>
        {trustPillsRow}
      </>
    ) : (
      <>
        {breadcrumbsNav}
        <div className="sb-badge">{page.countryBadge}</div>
        <h1 className="sb-h1">{page.h1}</h1>
        <p className="sb-lead" style={{ textWrap: "balance" }}>{page.lead}</p>
        {trustPillsRow}
      </>
    );

  /* ── 5 Distinct Section Orders ── */
  const orderedBodySections =
    variant === 0
      ? [
          editorialSplitSection,
          visuals3ColSection,
          stepsHorizontalCards,
          complianceSection,
          capabilitiesSection,
          scopeSection,
          personasSection,
        ]
      : variant === 1
        ? [
            visualsHeroPlusTwoSection,
            stepsTimelineRail,
            complianceSection,
            editorialSplitSection,
            capabilitiesSection,
            scopeSection,
            personasSection,
          ]
        : variant === 2
          ? [
              complianceSection,
              visualsAlternatingSection,
              stepsChecklistSection,
              editorialSplitSection,
              capabilitiesSection,
              scopeSection,
              personasSection,
            ]
          : variant === 3
            ? [
                personasSection,
                visuals3ColSection,
                kpiAndEditorialSection,
                stepsHorizontalCards,
                complianceSection,
                capabilitiesSection,
                scopeSection,
              ]
            : [
                stepsQuickStartBanner,
                specImageSplitSection,
                complianceSection,
                visualsBentoSection,
                capabilitiesSection,
                scopeSection,
                personasSection,
              ];

  return (
    <div lang={page.htmlLang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <section className="sb-hero" data-layout-archetype={variant}>
        <div className="sb-container">
          {heroHeader}

          <StampStudio
            initialConfig={page.config}
            presetSlug={`${page.locale}-${page.slug}`}
            presetTitle={page.breadcrumbs.current}
            locale={page.locale}
          />
        </div>
      </section>

      <SaasConversionShowcase locale={page.locale} />

      {orderedBodySections}

      {/* H2 #8: One-Time Credit Packs Pricing */}
      <section className="sb-section sb-section-alt">
        <div className="sb-container">
          <h2 className="sb-h2">{page.pricingHeading}</h2>
          <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, maxWidth: 740, margin: "8px 0 20px" }}>
            {page.pricingSub}
          </p>
          <div className="sb-grid-3" style={{ gap: 20 }}>
            {CREDIT_PACKS.map((pack) => (
              <article
                key={pack.id}
                className="sb-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  border: pack.badge === "Most Popular" ? "2px solid #c42b23" : undefined,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <h3 className="sb-h3" style={{ margin: 0 }}>{pack.name}</h3>
                  {pack.badge && <span className="sb-tag">{pack.badge}</span>}
                </div>
                <div style={{ fontSize: 30, fontWeight: 800, color: "var(--sb-ink)" }} translate="no" className="notranslate">
                  ${pack.priceUsd}{" "}
                  <span style={{ fontSize: 13, fontWeight: 600, color: "var(--sb-ink-soft)" }}>
                    {page.ui.oneTimeSuffix} · {pack.credits} {page.ui.creditsUnit}
                  </span>
                </div>
                <div style={{ fontSize: 13, color: "#c42b23", fontWeight: 700 }}>{pack.perExportLabel}</div>
                <ul style={{ margin: "4px 0 12px", paddingLeft: 18, display: "grid", gap: 6, fontSize: 14, color: "var(--sb-ink-soft)" }}>
                  {pack.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <DirectCheckoutButton
                  packId={pack.id}
                  priceUsd={pack.priceUsd}
                  label={`${page.ui.choosePackPrefix} ${pack.name} ($${pack.priceUsd})`}
                  primary={pack.badge === "Most Popular"}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #9: Native FAQs & Legal Notice */}
      <section className="sb-section">
        <div className="sb-container">
          <h2 className="sb-h2">{page.faqHeading}</h2>
          <div className="sb-grid-2" style={{ marginTop: 18, gap: 16 }}>
            {page.faqs.map((faq) => (
              <div key={faq.question} className="sb-faq-item">
                <h3 className="sb-faq-q">{faq.question}</h3>
                <p className="sb-faq-a">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 28,
              padding: 18,
              borderRadius: 14,
              border: "1px dashed #c4b5a0",
              background: "#faf6ee",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start", maxWidth: 820 }}>
              <ShieldAlert size={20} color="#9a3412" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <div>
                <strong style={{ display: "block", fontSize: 14.5, marginBottom: 4 }}>{page.noticeHeading}</strong>
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--sb-ink-soft)", lineHeight: 1.55 }}>{page.noticeBody}</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/privacy" className="sb-btn sb-btn-secondary" style={{ minHeight: 40, fontSize: 13 }}>
                <span>{page.ui.privacyLinkLabel}</span>
              </Link>
              <Link href="/terms" className="sb-btn sb-btn-secondary" style={{ minHeight: 40, fontSize: 13 }}>
                <span>{page.ui.termsLinkLabel}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #10: Related European & Nordic Stamp Pages */}
      <section className="sb-section sb-section-alt">
        <div className="sb-container">
          <h2 className="sb-h2">{page.relatedHeading}</h2>
          <div className="sb-grid-3" style={{ marginTop: 16, gap: 18 }}>
            {relatedEuPages.slice(0, 6).map((item) => (
              <Link
                key={`${item.locale}-${item.slug}`}
                href={`/${item.locale}/${item.slug}`}
                className="sb-card sb-card-link"
              >
                <span className="sb-tag">{item.countryBadge}</span>
                <h3 className="sb-h3" style={{ marginTop: 8 }}>{item.h1}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--sb-ink-soft)" }}>
                  {item.lead.slice(0, 110)}...
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
