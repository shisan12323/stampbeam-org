import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StampStudio } from "@/components/StampStudio";
import { canonicalUrl, SITE_NAME, SITE_URL } from "@/lib/site";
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
  const preset = getPresetBySlug(slug);
  if (!preset) {
    notFound();
  }

  const related = getRelatedPresets(preset.relatedSlugs);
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
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Templates", item: `${SITE_URL}/#templates` },
          { "@type": "ListItem", position: 3, name: preset.coreKeyword, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: preset.faqs.map((faq) => ({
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <section className="sb-hero">
        <div className="sb-container">
          <nav className="sb-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">StampBeam</Link>
            <span>/</span>
            <Link href="/#templates">Templates</Link>
            <span>/</span>
            <span>{preset.coreKeyword}</span>
          </nav>

          <div className="sb-badge">{preset.category}</div>
          <h1 className="sb-h1">{preset.h1}</h1>
          <p className="sb-lead">{preset.heroLead}</p>

          <StampStudio
            initialConfig={preset.config}
            presetSlug={preset.slug}
            presetTitle={preset.coreKeyword}
          />
        </div>
      </section>

      <section className="sb-section">
        <div className="sb-container">
          <div className="sb-grid-2" style={{ alignItems: "center", gap: 28 }}>
            <figure className="sb-og-figure">
              <img
                src={preset.ogImage}
                alt={`${preset.h1} specification card`}
                width={1200}
                height={630}
              />
              <figcaption className="sb-og-caption">
                {preset.coreKeyword} — pre-configured for {preset.subKeywords.join(" • ")}
              </figcaption>
            </figure>

            <div>
              <h2 className="sb-h2">Common Use Cases for {preset.coreKeyword}</h2>
              <ul style={{ paddingLeft: 20, margin: "12px 0 0", display: "grid", gap: 10 }}>
                {preset.useCases.map((uc) => (
                  <li key={uc} style={{ color: "var(--sb-ink-soft)", fontSize: 16 }}>
                    {uc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sb-section sb-section-alt">
        <div className="sb-container">
          <div className="sb-grid-2" style={{ gap: 20 }}>
            {preset.sections.map((sec) => (
              <article key={sec.heading} className="sb-card">
                <h2 className="sb-h2" style={{ fontSize: 22 }}>
                  {sec.heading}
                </h2>
                <p style={{ margin: 0, color: "var(--sb-ink-soft)", fontSize: 15.5 }}>{sec.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sb-section">
        <div className="sb-container">
          <h2 className="sb-h2">{preset.coreKeyword} — Frequently Asked Questions</h2>
          <div className="sb-grid-2" style={{ marginTop: 16 }}>
            {preset.faqs.map((faq) => (
              <div key={faq.question} className="sb-faq-item">
                <h3 className="sb-faq-q">{faq.question}</h3>
                <p className="sb-faq-a">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="sb-section sb-section-alt">
          <div className="sb-container">
            <h2 className="sb-h2">Related Stamp Templates</h2>
            <div className="sb-grid-3" style={{ marginTop: 16 }}>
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
                    {item.heroLead.slice(0, 100)}...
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
