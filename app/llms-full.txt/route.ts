import { CREDIT_PACKS } from "@/lib/credits";
import { EU_LOCALIZED_STAMPS } from "@/lib/eu-localized-stamps";
import { NON_EN_LOCALES } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { STAMP_PRESETS } from "@/lib/stamp-presets";

export function GET() {
  const lines: string[] = [
    `# ${SITE_NAME} — Complete Product & Template Specification`,
    "",
    `URL: ${SITE_URL}/`,
    "Contact: support@stampbeam.org",
    "Architecture: 100% browser-local HTML5 Canvas + mathematical Vector SVG + client-side PDF export (pdf-lib), backed by optional Cloudflare D1 + R2 cloud archive.",
    "",
    "## Supported Stamp Geometries",
    "- Circular Company Seal (curved top & bottom arc text, double-ring/stars/dashed borders, center emblem)",
    "- Oval Business Stamp (elliptical text & border)",
    "- Rectangular Date & Office Stamp",
    "- Japanese Hanko (丸印 vertical 縦書き & horizontal 横書き)",
    "- Japanese Kakuin (角印 3-column right-to-left square grid)",
    "- Corporate Tax-ID Stamp (DE USt-IdNr, FR SIRET/RCS, ES CIF/NIF, PL NIP/KRS, NL KvK/BTW, IT P.IVA/REA, SE Org.nr, NO Org.nr MVA, DK CVR, FI Y-tunnus, BR CNPJ)",
    "",
    "## One-Time Credit Packs (Credits Never Expire)",
    ...CREDIT_PACKS.map(
      (pack) => `- ${pack.name}: $${pack.priceUsd} USD one-time for ${pack.credits} credits (${pack.perExportLabel})`
    ),
    "",
    `## Localized Landing Pages (${NON_EN_LOCALES.length + 1})`,
    `- EN: ${SITE_URL}/`,
    ...NON_EN_LOCALES.map((loc) => `- ${loc.toUpperCase()}: ${SITE_URL}/${loc}`),
    "",
    `## Europe & Nordic Native Localized Inner Pages (${EU_LOCALIZED_STAMPS.length})`,
  ];

  for (const item of EU_LOCALIZED_STAMPS) {
    lines.push("");
    lines.push(`### ${item.h1} (${item.nativeLanguageName})`);
    lines.push(`- URL: ${SITE_URL}/${item.locale}/${item.slug}`);
    lines.push(`- Jurisdiction: ${item.jurisdiction} (${item.statuteBadge})`);
    lines.push(`- Standard Dimensions: ${item.standardDimensions}`);
    lines.push(`- Summary: ${item.lead}`);
  }

  lines.push("");
  lines.push(`## All ${STAMP_PRESETS.length} Stamp Template Pages`);

  for (const preset of STAMP_PRESETS) {
    lines.push("");
    lines.push(`### ${preset.h1}`);
    lines.push(`- URL: ${SITE_URL}/stamps/${preset.slug}`);
    lines.push(`- Category: ${preset.category}`);
    lines.push(`- Keywords: ${preset.coreKeyword}, ${preset.subKeywords.join(", ")}`);
    lines.push(`- Summary: ${preset.heroLead}`);
  }

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
