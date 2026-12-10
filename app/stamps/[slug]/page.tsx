import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ShieldAlert } from "lucide-react";
import { StampStudio } from "@/components/StampStudio";
import { CREDIT_PACKS } from "@/lib/credits";
import { canonicalUrl, SITE_NAME, SITE_URL } from "@/lib/site";
import { getStampComplianceProfile } from "@/lib/country-seal-compliance";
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
    alternates: { canonical: url },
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

  const splitIntroSection = (
    <section key="split" className="sb-section">
      <div className="sb-container">
        <div className="sb-grid-2" style={{ alignItems: "start", gap: 32 }}>
          <div>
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

          <div style={{ display: "grid", gap: 18 }}>
            <div style={{ background: "#1b1a18", color: "#faf8f4", borderRadius: 16, padding: 22 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: "#fca5a5", textTransform: "uppercase", marginBottom: 10 }}>
                {rich.specTitle}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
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

  const visualShowcaseSection = (
    <section key="visuals" className="sb-section sb-section-alt">
      <div className="sb-container">
        <h2 className="sb-h2">{rich.visualsHeading}</h2>
        <p style={{ color: "var(--sb-ink-soft)", fontSize: 15.5, maxWidth: 760, margin: "8px 0 22px" }}>
          {rich.visualsIntro}
        </p>
        <div className="sb-grid-3" style={{ gap: 20 }}>
          {rich.visuals.map((v) => (
            <figure key={v.src} className="sb-card" style={{ margin: 0, padding: 0, overflow: "hidden" }}>
              <img
                src={v.src}
                alt={v.alt}
                width={1200}
                height={750}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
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

  const stepsSection = (
    <section key="steps" className="sb-section">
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

  const orderedCoreSections =
    rich.layoutVariant === 0
      ? [visualShowcaseSection, splitIntroSection, stepsSection, capabilitiesSection]
      : rich.layoutVariant === 1
        ? [splitIntroSection, stepsSection, visualShowcaseSection, capabilitiesSection]
        : [visualShowcaseSection, capabilitiesSection, splitIntroSection, stepsSection];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <section className="sb-hero">
        <div className="sb-container">
          <nav className="sb-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/"><span>StampBeam</span></Link>
            <span>/</span>
            <Link href="/#templates"><span>Templates</span></Link>
            <span>/</span>
            <span>{preset.coreKeyword}</span>
          </nav>

          <div className="sb-badge">{preset.category}</div>
          <h1 className="sb-h1">{preset.h1}</h1>
          <p className="sb-lead" style={{ textWrap: "balance" }}>{preset.heroLead}</p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "0 0 18px" }}>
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

          <StampStudio
            initialConfig={preset.config}
            presetSlug={preset.slug}
            presetTitle={preset.coreKeyword}
          />
        </div>
      </section>

      {orderedCoreSections}

      {/* Local Statutory Seal & Physical Sizing Compliance Card */}
      <section className="sb-section sb-section-alt">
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
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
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

      {/* Capabilities vs. Honest Boundaries */}
      <section className="sb-section">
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

      {/* Who Uses & Real-World Scenarios */}
      <section className="sb-section sb-section-alt">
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

      {/* User Reviews */}
      <section className="sb-section">
        <div className="sb-container">
          <h2 className="sb-h2">{rich.reviewsHeading}</h2>
          <div className="sb-grid-3" style={{ marginTop: 18, gap: 20 }}>
            {rich.reviews.map((r) => (
              <article key={r.author} className="sb-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <p style={{ margin: 0, fontSize: 15, color: "var(--sb-ink)", lineHeight: 1.65 }}>&ldquo;{r.quote}&rdquo;</p>
                <div style={{ marginTop: "auto", paddingTop: 10, borderTop: "1px solid var(--sb-border, #e7dfd0)" }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{r.author}</div>
                  <div style={{ fontSize: 12.5, color: "var(--sb-ink-soft)" }}>{r.role} · {r.context}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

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
                <Link href="/pricing" className="sb-btn sb-btn-primary" style={{ marginTop: "auto", textAlign: "center" }}>
                  <span>Choose {pack.name}</span>
                </Link>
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
