import type { MetadataRoute } from "next";
import { EU_LOCALIZED_STAMPS } from "@/lib/eu-localized-stamps";
import { NON_EN_LOCALES } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/site";
import { STAMP_PRESETS } from "@/lib/stamp-presets";

const BUILD_DATE = new Date("2026-12-10T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/stamps", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/pricing", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/refund-policy", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/cookie-policy", priority: 0.4, changeFrequency: "yearly" as const },
  ];

  const localePages = NON_EN_LOCALES.map((loc) => ({
    url: canonicalUrl(`/${loc}`),
    lastModified: BUILD_DATE,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const euLocalizedInnerPages = EU_LOCALIZED_STAMPS.map((item) => ({
    url: canonicalUrl(`/${item.locale}/${item.slug}`),
    lastModified: BUILD_DATE,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const presetPages = STAMP_PRESETS.map((preset) => ({
    url: canonicalUrl(`/stamps/${preset.slug}`),
    lastModified: BUILD_DATE,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [
    ...staticPages.map((p) => ({
      url: canonicalUrl(p.path),
      lastModified: BUILD_DATE,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...localePages,
    ...euLocalizedInnerPages,
    ...presetPages,
  ];
}
