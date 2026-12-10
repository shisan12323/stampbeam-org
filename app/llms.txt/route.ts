import { EU_LOCALIZED_STAMPS } from "@/lib/eu-localized-stamps";
import { NON_EN_LOCALES } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { STAMP_PRESETS } from "@/lib/stamp-presets";

export function GET() {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    "> Browser-local digital seal, Japanese Hanko & Kakuin, European & Nordic tax-ID corporate stamp, and distressed vector rubber stamp studio.",
    "",
    `- Website: ${SITE_URL}/`,
    `- Pricing: ${SITE_URL}/pricing`,
    `- About: ${SITE_URL}/about`,
    `- Contact: support@stampbeam.org`,
    `- Full Reference: ${SITE_URL}/llms-full.txt`,
    "",
    `## Languages (${NON_EN_LOCALES.length + 1})`,
    `- English: ${SITE_URL}/`,
    ...NON_EN_LOCALES.map((loc) => `- ${loc.toUpperCase()}: ${SITE_URL}/${loc}`),
    "",
    `## Europe & Nordic Native Stamp Pages (${EU_LOCALIZED_STAMPS.length})`,
    ...EU_LOCALIZED_STAMPS.map(
      (item) => `- [${item.shortNavLabel}](${SITE_URL}/${item.locale}/${item.slug}): ${item.lead}`
    ),
    "",
    `## Stamp Templates (${STAMP_PRESETS.length})`,
    ...STAMP_PRESETS.map((p) => `- [${p.coreKeyword}](${SITE_URL}/stamps/${p.slug}): ${p.heroLead}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
