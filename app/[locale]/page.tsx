import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StampStudio } from "@/components/StampStudio";
import { getLocaleDict, NON_EN_LOCALES, type Locale } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/site";
import { getPresetBySlug, STAMP_PRESETS } from "@/lib/stamp-presets";

export function generateStaticParams() {
  return NON_EN_LOCALES.map((locale) => ({ locale }));
}

const LOCALE_DEFAULT_PRESET: Record<Exclude<Locale, "en">, string> = {
  de: "german-firmenstempel-ust-idnr",
  fr: "french-tampon-entreprise-siret",
  ja: "japanese-hanko-maker",
  es: "spanish-sello-empresa-cif",
  pt: "brazil-carimbo-cnpj-online",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!(NON_EN_LOCALES as readonly string[]).includes(locale)) {
    return {};
  }
  const dict = getLocaleDict(locale);
  return {
    title: dict.metaTitle,
    description: dict.metaDescription,
    alternates: {
      canonical: canonicalUrl(`/${locale}`),
      languages: {
        en: canonicalUrl("/"),
        ...Object.fromEntries(NON_EN_LOCALES.map((loc) => [loc, canonicalUrl(`/${loc}`)])),
      },
    },
    openGraph: {
      title: dict.metaTitle,
      description: dict.metaDescription,
      url: canonicalUrl(`/${locale}`),
      images: [{ url: dict.ogImage, width: 1200, height: 630, alt: dict.heroTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.metaTitle,
      description: dict.metaDescription,
      images: [dict.ogImage],
    },
  };
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!(NON_EN_LOCALES as readonly string[]).includes(locale)) {
    notFound();
  }
  const loc = locale as Exclude<Locale, "en">;
  const dict = getLocaleDict(loc);
  const featuredPreset = getPresetBySlug(LOCALE_DEFAULT_PRESET[loc]);

  return (
    <>
      <section className="sb-hero">
        <div className="sb-container">
          <div className="sb-badge">{dict.heroBadge}</div>
          <h1 className="sb-h1">{dict.heroTitle}</h1>
          <p className="sb-lead">{dict.heroSubtitle}</p>
          <StampStudio
            initialConfig={featuredPreset?.config}
            presetSlug={featuredPreset?.slug}
            presetTitle={featuredPreset?.coreKeyword}
          />
        </div>
      </section>

      <section className="sb-section">
        <div className="sb-container">
          <div className="sb-grid-2" style={{ alignItems: "center", gap: 24 }}>
            <div>
              <h2 className="sb-h2">{dict.sectionFeaturesTitle}</h2>
              <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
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
                src={dict.ogImage}
                alt={dict.heroTitle}
                width={1200}
                height={630}
              />
              <figcaption className="sb-og-caption">{dict.metaTitle}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="sb-section sb-section-alt">
        <div className="sb-container">
          <h2 className="sb-h2">{dict.sectionTemplatesTitle}</h2>
          <p className="sb-lead">{dict.sectionTemplatesSub}</p>
          <div className="sb-grid-4">
            {STAMP_PRESETS.slice(0, 12).map((preset) => (
              <Link
                key={preset.slug}
                href={`/stamps/${preset.slug}`}
                className="sb-card sb-card-link"
              >
                <span className="sb-tag">{preset.category}</span>
                <h3 className="sb-h3" style={{ marginTop: 8 }}>
                  {preset.coreKeyword}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sb-section">
        <div className="sb-container">
          <h2 className="sb-h2">{dict.sectionHowTitle}</h2>
          <div className="sb-grid-3" style={{ marginTop: 16 }}>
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
