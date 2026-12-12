import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ShieldAlert } from "lucide-react";
import { StampStudio } from "@/components/StampStudio";
import { DirectCheckoutButton } from "@/components/PricingClient";
import { SaasConversionShowcase } from "@/components/SaasConversionShowcase";
import { CREDIT_PACKS } from "@/lib/credits";
import { canonicalUrl, SITE_NAME, SITE_URL } from "@/lib/site";
import { getStampComplianceProfile } from "@/lib/country-seal-compliance";
import { getEuHreflangMap } from "@/lib/eu-localized-stamps";
import { getStampRichContent } from "@/lib/stamp-inner-content";
import { getPresetBySlug, getRelatedPresets, STAMP_PRESETS } from "@/lib/stamp-presets";

export function generateStaticParams() {
  return STAMP_PRESETS.map((preset) => ({ slug: preset.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const preset = getPresetBySlug(slug);
  if (!preset) return {};

  const url = canonicalUrl(`/stamps/${preset.slug}`);
  return {
    title: preset.title,
    description: preset.metaDescription,
    alternates:
      preset.slug === "round-company-seal-generator"
        ? { canonical: url, languages: getEuHreflangMap(canonicalUrl) }
        : { canonical: url },
    openGraph: {
      title: preset.title,
      description: preset.metaDescription,
      url,
      images: [{ url: preset.ogImage, width: 1200, height: 630, alt: preset.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: preset.title,
      description: preset.metaDescription,
      images: [preset.ogImage],
    },
  };
}

export default async function StampPresetPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const presetIndex = STAMP_PRESETS.findIndex((p) => p.slug === slug);
  const preset = presetIndex >= 0 ? STAMP_PRESETS[presetIndex] : getPresetBySlug(slug);
  if (!preset) {
    notFound();
  }

  const rich = getStampRichContent(preset, Math.max(0, presetIndex));
  const variant = rich.layoutVariant;
  const compliance = getStampComplianceProfile(preset);
  const relatedBase = getRelatedPresets(preset.relatedSlugs);
  const related = [
    ...relatedBase,
    ...STAMP_PRESETS.filter(
      (p) => p.slug !== preset.slug && !relatedBase.some((r) => r.slug === p.slug)
    ),
  ].slice(0, 6);
  const pageUrl = canonicalUrl(`/stamps/${preset.slug}`);

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: `${preset.h1} — ${SITE_NAME}`,
        applicationCategory: "DesignApplication",
        operatingSystem: "Web",
        url: pageUrl,
        image: `${SITE_URL}${preset.ogImage}`,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description: preset.metaDescription,
      },
      {
        "@type": "HowTo",
        name: rich.stepsHeading,
        step: rich.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.detail,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Templates", item: `${SITE_URL}/#templates` },
          { "@type": "ListItem", position: 3, name: preset.coreKeyword, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: rich.faqs.map((faq) => ({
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

  /* ── Shared Modular Building Blocks with Distinct Archetype Renderings ── */

  const trustPillsRow = (
    <div className="sb-trust-pills" style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "0 0 18px" }}>
      {rich.trustBadges.map((b) => (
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

  const breadcrumbsNav = (
    <nav className="sb-breadcrumbs" aria-label="Breadcrumb">
      <Link href="/"><span>StampBeam</span></Link>
      <span>/</span>
      <Link href="/#templates"><span>Templates</span></Link>
      <span>/</span>
      <span>{preset.coreKeyword}</span>
    </nav>
  );

  // Archetype 0 / 1 / 2 editorial split with dark spec box + OG figure
  const editorialSplitSection = (
    <section key="editorial-split" className="sb-section">
      <div className="sb-container">
        <div className="sb-grid-2" style={{ alignItems: "start", gap: 32 }}>
          <div style={{ minWidth: 0 }}>
            <h2 className="sb-h2">{rich.whyHeading}</h2>
            <p style={{ fontSize: 17, fontWeight: 700, color: "var(--sb-ink)", margin: "12px 0 14px", lineHeight: 1.55 }}>
              {rich.whyLead}
            </p>
            {rich.whyParagraphs.map((para, i) => (
              <p key={i} style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, lineHeight: 1.7, margin: "0 0 14px" }}>
                {para}
              </p>
            ))}
            <ul style={{ paddingLeft: 20, margin: "12px 0 0", display: "grid", gap: 8 }}>
              {preset.useCases.map((uc) => (
                <li key={uc} style={{ color: "var(--sb-ink)", fontSize: 15 }}>
                  {uc}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display: "grid", gap: 18, minWidth: 0 }}>
            <div style={{ background: "#1b1a18", color: "#faf8f4", borderRadius: 16, padding: 22 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: "#fca5a5", textTransform: "uppercase", marginBottom: 10 }}>
                {rich.specTitle}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))", gap: 12 }}>
                {rich.specMetrics.map((m) => (
                  <div key={m.label} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 10, padding: "10px 12px" }}>
                    <div style={{ fontSize: 11, color: "#a8a29e", textTransform: "uppercase" }}>{m.label}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{m.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <figure className="sb-og-figure" style={{ margin: 0 }}>
              <img
                src={preset.ogImage}
                alt={`${preset.h1} specification card`}
                width={1200}
                height={630}
                loading="eager"
              />
              <figcaption className="sb-og-caption">
                {preset.coreKeyword} — configured for {preset.subKeywords.join(" • ")}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );

  // Archetype 3: Horizontal 4-KPI Bar + Editorial Why & OG figure
  const kpiAndEditorialSection = (
    <section key="kpi-editorial" className="sb-section">
      <div className="sb-container">
        <div className="sb-kpi-bar" style={{ marginBottom: 34 }}>
          {rich.specMetrics.map((m) => (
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
            <h2 className="sb-h2">{rich.whyHeading}</h2>
            <p style={{ fontSize: 16.5, fontWeight: 700, color: "var(--sb-ink)", margin: "10px 0 12px", lineHeight: 1.55 }}>
              {rich.whyLead}
            </p>
            {rich.whyParagraphs.map((para, i) => (
              <p key={i} style={{ color: "var(--sb-ink-soft)", fontSize: 15, lineHeight: 1.7, margin: "0 0 12px" }}>
                {para}
              </p>
            ))}
            <ul style={{ paddingLeft: 20, margin: "10px 0 0", display: "grid", gap: 6 }}>
              {preset.useCases.map((uc) => (
                <li key={uc} style={{ color: "var(--sb-ink)", fontSize: 14.5 }}>{uc}</li>
              ))}
            </ul>
          </div>
          <figure className="sb-og-figure" style={{ margin: 0 }}>
            <img src={preset.ogImage} alt={`${preset.h1} specification card`} width={1200} height={630} loading="eager" />
            <figcaption className="sb-og-caption">
              {preset.coreKeyword} — {preset.subKeywords.join(" • ")}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );

  // Archetype 4: Spec + Image Split (image left + editorial/specs right)
  const specImageSplitSection = (
    <section key="spec-image-split" className="sb-section">
      <div className="sb-container">
        <div className="sb-grid-2" style={{ alignItems: "start", gap: 32 }}>
          <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
            <figure className="sb-og-figure" style={{ margin: 0 }}>
              <img src={preset.ogImage} alt={`${preset.h1} specification card`} width={1200} height={630} loading="eager" />
              <figcaption className="sb-og-caption">
                {preset.coreKeyword} — {preset.subKeywords.join(" • ")}
              </figcaption>
            </figure>
            <div className="sb-card" style={{ padding: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 700, fontFamily: "var(--sb-font-mono)", textTransform: "uppercase", color: "var(--sb-vermilion)", marginBottom: 10 }}>
                {rich.specTitle}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))", gap: 10 }}>
                {rich.specMetrics.map((m) => (
                  <div key={m.label} style={{ padding: "8px 10px", borderRadius: 8, background: "var(--sb-paper-muted)", border: "1px solid var(--sb-border)" }}>
                    <div style={{ fontSize: 10.5, color: "var(--sb-ink-muted)", textTransform: "uppercase" }}>{m.label}</div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 3 }}>{m.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ minWidth: 0 }}>
            <h2 className="sb-h2">{rich.whyHeading}</h2>
            <p style={{ fontSize: 16.5, fontWeight: 700, color: "var(--sb-ink)", margin: "10px 0 12px", lineHeight: 1.55 }}>
              {rich.whyLead}
            </p>
            {rich.whyParagraphs.map((para, i) => (
              <p key={i} style={{ color: "var(--sb-ink-soft)", fontSize: 15, lineHeight: 1.7, margin: "0 0 12px" }}>
                {para}
              </p>
            ))}
            <ul style={{ paddingLeft: 20, margin: "12px 0 0", display: "grid", gap: 7 }}>
              {preset.useCases.map((uc) => (
                <li key={uc} style={{ color: "var(--sb-ink)", fontSize: 14.5 }}>{uc}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );

  // Visual Showcase — 4 distinct renderings across archetypes
  const visuals3ColSection = (
    <section key="visuals-3col" className="sb-section sb-section-alt">
      <div className="sb-container">
        <h2 className="sb-h2">{rich.visualsHeading}</h2>
        <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, maxWidth: 760, margin: "8px 0 22px" }}>
          {rich.visualsIntro}
        </p>
        <div className="sb-grid-3" style={{ gap: 20 }}>
          {rich.visuals.map((v) => (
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

  // Archetype 1: 1 Wide Hero Visual + 2 Half Cards Below
  const visualsHeroPlusTwoSection = (
    <section key="visuals-wide-two" className="sb-section sb-section-alt">
      <div className="sb-container">
        <h2 className="sb-h2">{rich.visualsHeading}</h2>
        <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, maxWidth: 760, margin: "8px 0 22px" }}>
          {rich.visualsIntro}
        </p>
        <figure className="sb-card" style={{ margin: "0 0 20px", padding: 0, overflow: "hidden" }}>
          <div className="sb-grid-2" style={{ gap: 0, alignItems: "center" }}>
            <img
              src={rich.visuals[0].src}
              alt={rich.visuals[0].alt}
              width={1200}
              height={750}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
            <figcaption style={{ padding: 24 }}>
              <span className="sb-tag">FEATURED SPECIMEN</span>
              <h3 className="sb-h3" style={{ margin: "12px 0 8px", fontSize: 21 }}>{rich.visuals[0].title}</h3>
              <p style={{ margin: 0, fontSize: 15, color: "var(--sb-ink-soft)", lineHeight: 1.65 }}>{rich.visuals[0].caption}</p>
            </figcaption>
          </div>
        </figure>
        <div className="sb-grid-2" style={{ gap: 20 }}>
          {rich.visuals.slice(1).map((v) => (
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

  // Archetype 2: Alternating Horizontal Image-Left / Text-Right Rows
  const visualsAlternatingSection = (
    <section key="visuals-alt-rows" className="sb-section">
      <div className="sb-container">
        <h2 className="sb-h2">{rich.visualsHeading}</h2>
        <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, maxWidth: 760, margin: "8px 0 22px" }}>
          {rich.visualsIntro}
        </p>
        <div style={{ display: "grid", gap: 20 }}>
          {rich.visuals.map((v, idx) => (
            <figure
              key={v.src}
              className={`sb-alt-visual-row${idx % 2 === 1 ? " sb-alt-visual-row-rev" : ""}`}
              style={{ margin: 0 }}
            >
              <div className="sb-alt-visual-media" style={{ borderRadius: 10, overflow: "hidden", border: "1px solid var(--sb-border)" }}>
                <img src={v.src} alt={v.alt} width={1200} height={750} style={{ width: "100%", height: "auto", display: "block" }} />
              </div>
              <figcaption className="sb-alt-visual-copy" style={{ minWidth: 0 }}>
                <span className="sb-tag">PLATE 0{idx + 1}</span>
                <h3 className="sb-h3" style={{ margin: "10px 0 8px", fontSize: 20 }}>{v.title}</h3>
                <p style={{ margin: 0, fontSize: 15, color: "var(--sb-ink-soft)", lineHeight: 1.65 }}>{v.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );

  // Archetype 4: Bento Visuals
  const visualsBentoSection = (
    <section key="visuals-bento" className="sb-section sb-section-alt">
      <div className="sb-container">
        <h2 className="sb-h2">{rich.visualsHeading}</h2>
        <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, maxWidth: 760, margin: "8px 0 22px" }}>
          {rich.visualsIntro}
        </p>
        <div className="sb-bento-visuals">
          <figure className="sb-card" style={{ margin: 0, padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <img src={rich.visuals[0].src} alt={rich.visuals[0].alt} width={1200} height={750} style={{ width: "100%", height: "auto", display: "block" }} />
            <figcaption style={{ padding: 20, marginTop: "auto" }}>
              <span className="sb-tag">PRIMARY SPECIMEN</span>
              <h3 className="sb-h3" style={{ margin: "10px 0 6px", fontSize: 19 }}>{rich.visuals[0].title}</h3>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--sb-ink-soft)", lineHeight: 1.6 }}>{rich.visuals[0].caption}</p>
            </figcaption>
          </figure>
          <div className="sb-bento-stack">
            {rich.visuals.slice(1).map((v) => (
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

  // Steps — 4 distinct renderings across archetypes
  const stepsHorizontalCards = (
    <section key="steps-cards" className="sb-section">
      <div className="sb-container">
        <h2 className="sb-h2">{rich.stepsHeading}</h2>
        <div className="sb-grid-3" style={{ marginTop: 20, gap: 20 }}>
          {rich.steps.map((step) => (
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

  // Archetype 1: Vertical Timeline Rail (left border line + circular nodes, NOT 3 cards)
  const stepsTimelineRail = (
    <section key="steps-timeline" className="sb-section">
      <div className="sb-container">
        <h2 className="sb-h2">{rich.stepsHeading}</h2>
        <div className="sb-timeline-rail">
          {rich.steps.map((step) => (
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

  // Archetype 2: Compact Checklist Steps
  const stepsChecklistSection = (
    <section key="steps-checklist" className="sb-section sb-section-alt">
      <div className="sb-container">
        <h2 className="sb-h2">{rich.stepsHeading}</h2>
        <div className="sb-checklist-steps">
          {rich.steps.map((step) => (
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
                STEP {step.num}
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

  // Archetype 4: 3-Step Quick-Start Dark Banner FIRST
  const stepsQuickStartBanner = (
    <section key="steps-quickstart" className="sb-section" style={{ paddingBottom: 24 }}>
      <div className="sb-container">
        <div className="sb-quickstart-banner">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
            <h2 className="sb-h2" style={{ margin: 0, color: "#ffffff", fontSize: "clamp(22px, 2.6vw, 30px)" }}>
              {rich.stepsHeading}
            </h2>
            <span style={{ fontFamily: "var(--sb-font-mono)", fontSize: 11.5, color: "#fca5a5", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              QUICK-START WORKFLOW
            </span>
          </div>
          <div className="sb-quickstart-grid">
            {rich.steps.map((step) => (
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

  const capabilitiesSection = (
    <section key="caps" className="sb-section sb-section-alt">
      <div className="sb-container">
        <h2 className="sb-h2">{rich.capabilitiesHeading}</h2>
        <div className="sb-grid-3" style={{ marginTop: 18, gap: 18 }}>
          {rich.capabilities.map((cap, idx) => (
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

  const complianceSection = (
    <section key="compliance" className="sb-section sb-section-alt">
      <div className="sb-container">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <h2 className="sb-h2" style={{ margin: 0 }}>{compliance.heading}</h2>
          <span className="sb-tag">{compliance.statuteBadge}</span>
        </div>
        <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, lineHeight: 1.65, maxWidth: 860, margin: "10px 0 20px" }}>
          {compliance.summary}
        </p>
        <div className="sb-grid-2" style={{ gap: 16 }}>
          {compliance.mandatoryElements.map((el) => (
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
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#78716c" }}>Jurisdiction &amp; Official Dimensions</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--sb-ink)", marginTop: 5 }}>{compliance.jurisdiction}</div>
            <div style={{ fontSize: 13.5, color: "var(--sb-ink-soft)", marginTop: 4 }}>{compliance.standardDimensions}</div>
          </div>
          <div className="sb-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#78716c" }}>Print &amp; Rubber-Die Engraving Spec</div>
            <div style={{ fontSize: 13.5, color: "var(--sb-ink)", marginTop: 5, lineHeight: 1.55 }}>{compliance.engravingSpec}</div>
          </div>
          <div className="sb-card" style={{ padding: 16, background: "#fffbeb", borderColor: "#fde68a" }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#92400e" }}>Statutory Legal Boundary</div>
            <div style={{ fontSize: 13.5, color: "#78350f", marginTop: 5, lineHeight: 1.55 }}>{compliance.legalBoundary}</div>
          </div>
        </div>
      </div>
    </section>
  );

  const scopeSection = (
    <section key="scope" className="sb-section">
      <div className="sb-container">
        <h2 className="sb-h2">{rich.scopeHeading}</h2>
        <div className="sb-grid-2" style={{ marginTop: 18, gap: 20 }}>
          <article className="sb-card" style={{ borderTop: "4px solid #15803d" }}>
            <h3 className="sb-h3" style={{ color: "#166534", margin: "0 0 12px" }}>{rich.inScopeTitle}</h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 10 }}>
              {rich.inScope.map((item) => (
                <li key={item} style={{ fontSize: 15, color: "var(--sb-ink)", lineHeight: 1.55 }}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="sb-card" style={{ borderTop: "4px solid #b45309" }}>
            <h3 className="sb-h3" style={{ color: "#9a3412", margin: "0 0 12px" }}>{rich.outScopeTitle}</h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 10 }}>
              {rich.outScope.map((item) => (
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
        <h2 className="sb-h2">{rich.personasHeading}</h2>
        <div className="sb-grid-3" style={{ marginTop: 18, gap: 20 }}>
          {rich.personas.map((p) => (
            <article key={p.role} className="sb-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="sb-tag" style={{ alignSelf: "flex-start" }}>{p.badge}</span>
              <h3 className="sb-h3" style={{ margin: 0, fontSize: 18 }}>{p.role}</h3>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--sb-ink-soft)", lineHeight: 1.6 }}>
                <strong>Scenario:</strong> {p.scenario}
              </p>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--sb-ink)", lineHeight: 1.6 }}>
                <strong>Outcome:</strong> {p.outcome}
              </p>
              <p style={{ margin: "auto 0 0", paddingTop: 10, borderTop: "1px solid var(--sb-border, #e7dfd0)", fontSize: 13.5, fontWeight: 600, color: "#c42b23" }}>
                Takeaway: {p.takeaway}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  const reviewsSection = (
    <section key="reviews" className="sb-section">
      <div className="sb-container">
        <h2 className="sb-h2">Verified Stamp Production &amp; Print Specs for {preset.coreKeyword}</h2>
        <div className="sb-grid-3" style={{ marginTop: 18, gap: 20 }}>
          {rich.reviews.map((r, idx) => (
            <article key={r.context} className="sb-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="sb-tag" style={{ alignSelf: "flex-start" }}>
                Spec Check #{idx + 1} · {r.context}
              </span>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--sb-ink)", lineHeight: 1.65 }}>
                Built for <strong>{r.role}</strong> workflows — renders crisp 600 DPI alpha PNG and CO2 laser SVG locally with zero white background box.
              </p>
              <div style={{ marginTop: "auto", paddingTop: 10, borderTop: "1px solid var(--sb-border, #e7dfd0)", fontSize: 12.5, color: "#15803d", fontWeight: 700 }}>
                ✓ Instant Browser Canvas · 7-Day 100% Guarantee
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  /* ── Archetype-Specific Hero Header ── */
  const heroHeader =
    variant === 1 ? (
      // Archetype 1: Centered Hero
      <div className="sb-hero-centered">
        {breadcrumbsNav}
        <div className="sb-badge">{preset.category}</div>
        <h1 className="sb-h1">{preset.h1}</h1>
        <p className="sb-lead" style={{ textWrap: "balance" }}>{preset.heroLead}</p>
        {trustPillsRow}
      </div>
    ) : variant === 2 ? (
      // Archetype 2: Executive Split Hero (headline left + compact statutory badge box right)
      <>
        {breadcrumbsNav}
        <div className="sb-hero-exec-split">
          <div style={{ minWidth: 0 }}>
            <div className="sb-badge">{preset.category}</div>
            <h1 className="sb-h1">{preset.h1}</h1>
            <p className="sb-lead" style={{ textWrap: "balance", marginBottom: 14 }}>{preset.heroLead}</p>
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
              {compliance.statuteBadge}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, marginTop: 8 }}>{compliance.jurisdiction}</div>
            <div style={{ fontSize: 13, color: "#cbd5e1", marginTop: 6, lineHeight: 1.5 }}>{compliance.standardDimensions}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
              {rich.specMetrics.slice(0, 2).map((m) => (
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
      // Archetype 3: Accent-Bordered Hero
      <>
        {breadcrumbsNav}
        <div className="sb-hero-accent-frame">
          <span className="sb-eyebrow-label">{preset.category} · {compliance.statuteBadge}</span>
          <h1 className="sb-h1">{preset.h1}</h1>
          <p className="sb-lead" style={{ textWrap: "balance", marginBottom: 14 }}>{preset.heroLead}</p>
          {trustPillsRow}
        </div>
      </>
    ) : variant === 4 ? (
      // Archetype 4: Minimal Top-Pill Hero
      <>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12 }}>
          {breadcrumbsNav}
          <span className="sb-tag">{preset.category}</span>
        </div>
        <h1 className="sb-h1" style={{ marginBottom: 10 }}>{preset.h1}</h1>
        <p className="sb-lead" style={{ textWrap: "balance", marginBottom: 14 }}>{preset.heroLead}</p>
        {trustPillsRow}
      </>
    ) : (
      // Archetype 0: Asymmetric Editorial Hero
      <>
        {breadcrumbsNav}
        <div className="sb-badge">{preset.category}</div>
        <h1 className="sb-h1">{preset.h1}</h1>
        <p className="sb-lead" style={{ textWrap: "balance" }}>{preset.heroLead}</p>
        {trustPillsRow}
      </>
    );

  /* ── Archetype-Specific Section Orchestration (5 Distinct Flows) ── */
  const orderedBodySections =
    variant === 0
      ? [
          editorialSplitSection,
          visuals3ColSection,
          stepsHorizontalCards,
          capabilitiesSection,
          complianceSection,
          scopeSection,
          personasSection,
          reviewsSection,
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
            reviewsSection,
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
              reviewsSection,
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
                reviewsSection,
              ]
            : [
                stepsQuickStartBanner,
                specImageSplitSection,
                complianceSection,
                visualsBentoSection,
                capabilitiesSection,
                scopeSection,
                personasSection,
                reviewsSection,
              ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <section className="sb-hero" data-layout-archetype={variant}>
        <div className="sb-container">
          {heroHeader}

          <StampStudio
            initialConfig={preset.config}
            presetSlug={preset.slug}
            presetTitle={preset.coreKeyword}
          />
        </div>
      </section>

      <SaasConversionShowcase />

      {orderedBodySections}

      {/* Single-Source One-Time Credit Packs Pricing */}
      <section className="sb-section sb-section-alt">
        <div className="sb-container">
          <h2 className="sb-h2">{rich.pricingHeading}</h2>
          <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, maxWidth: 740, margin: "8px 0 20px" }}>
            {rich.pricingSub}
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
                  ${pack.priceUsd} <span style={{ fontSize: 13, fontWeight: 600, color: "var(--sb-ink-soft)" }}>one-time · {pack.credits} credits</span>
                </div>
                <div style={{ fontSize: 13, color: "#c42b23", fontWeight: 700 }}>{pack.perExportLabel}</div>
                <ul style={{ margin: "4px 0 12px", paddingLeft: 18, display: "grid", gap: 6, fontSize: 14, color: "var(--sb-ink-soft)" }}>
                  {pack.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <DirectCheckoutButton
                  packId={pack.id}
                  priceUsd={pack.priceUsd}
                  label={`Unlock ${pack.name} — $${pack.priceUsd}`}
                  primary={pack.badge === "Most Popular"}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Deep FAQs */}
      <section className="sb-section">
        <div className="sb-container">
          <h2 className="sb-h2">{rich.faqHeading}</h2>
          <div className="sb-grid-2" style={{ marginTop: 18, gap: 16 }}>
            {rich.faqs.map((faq) => (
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
                <strong style={{ display: "block", fontSize: 14.5, marginBottom: 4 }}>{rich.noticeHeading}</strong>
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--sb-ink-soft)", lineHeight: 1.55 }}>{rich.noticeBody}</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/privacy" className="sb-btn sb-btn-secondary" style={{ minHeight: 40, fontSize: 13 }}>
                <span>Privacy Policy</span>
              </Link>
              <Link href="/terms" className="sb-btn sb-btn-secondary" style={{ minHeight: 40, fontSize: 13 }}>
                <span>Terms of Use</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Balanced Related Stamp Templates */}
      {related.length > 0 && (
        <section className="sb-section sb-section-alt">
          <div className="sb-container">
            <h2 className="sb-h2">Related Stamp &amp; Digital Seal Templates</h2>
            <div className="sb-grid-3" style={{ marginTop: 16, gap: 18 }}>
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/stamps/${item.slug}`}
                  className="sb-card sb-card-link"
                >
                  <span className="sb-tag">{item.category}</span>
                  <h3 className="sb-h3" style={{ marginTop: 8 }}>
                    {item.coreKeyword}
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, color: "var(--sb-ink-soft)" }}>
                    {item.heroLead.slice(0, 108)}...
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
