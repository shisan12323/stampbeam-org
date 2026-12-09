import { CREDIT_PACKS } from "@/lib/credits";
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
    "- Corporate Tax-ID Stamp (German USt-IdNr, French SIRET/RCS, Spanish CIF/NIF, Brazilian CNPJ)",
    "",
    "## One-Time Credit Packs (Credits Never Expire)",
    ...CREDIT_PACKS.map(
      (pack) => `- ${pack.name}: $${pack.priceUsd} USD one-time for ${pack.credits} credits (${pack.perExportLabel})`
    ),
    "",
    "## Localized Landing Pages",
    `- EN: ${SITE_URL}/`,
    ...NON_EN_LOCALES.map((loc) => `- ${loc.toUpperCase()}: ${SITE_URL}/${loc}`),
    "",
    `## All ${STAMP_PRESETS.length} Stamp Template Pages`,
  ];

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
