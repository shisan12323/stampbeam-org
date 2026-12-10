import type { StampPreset } from "@/lib/stamp-presets";

export interface StampComplianceProfile {
  jurisdiction: string;
  statuteBadge: string;
  heading: string;
  summary: string;
  mandatoryElements: Array<{ tag: string; label: string; detail: string }>;
  standardDimensions: string;
  engravingSpec: string;
  legalBoundary: string;
}

export function getStampComplianceProfile(preset: StampPreset): StampComplianceProfile {
  const s = preset.slug;

  if (s === "german-firmenstempel-ust-idnr") {
    return {
      jurisdiction: "Germany (DE) — Handelsgesetzbuch & GmbHG",
      statuteBadge: "§35a GmbHG · §37a HGB · §14 UStG",
      heading: "German Firmenstempel Mandatory Disclosures & Physical Standards",
      summary:
        "Under §35a GmbHG, §37a HGB, and §14 UStG, German commercial correspondence and stamped receipts must identify the legal company name, legal form (GmbH, UG, AG, e.K.), registered seat, Handelsregister court & HRB/HRA number, and USt-IdNr. or Steuernummer.",
      mandatoryElements: [
        { tag: "Firma + Form", label: "Exact Registered Name & Legal Form", detail: "Must match Handelsregister entry (e.g., 'Mustertechnik GmbH' or 'UG (haftungsbeschränkt)')." },
        { tag: "HRB / Sitz", label: "Registergericht & HRB Number", detail: "Include municipal seat and court registry reference (e.g., 'Amtsgericht Charlottenburg · HRB 248912 B')." },
        { tag: "USt-IdNr.", label: "DE VAT ID or Steuernummer", detail: "Include DE + 9-digit USt-IdNr. for B2B invoices, delivery notes (Lieferschein), and customs paperwork." },
        { tag: "Address", label: "Full Street & Postal Code (PLZ)", detail: "Printable ladungsfähige Anschrift (street, 5-digit PLZ, city) plus optional phone or email." },
      ],
      standardDimensions: "Rectangular Trodat 4913 (58×22 mm) · Compact 47×18 mm · Round Seal Ø 40 mm",
      engravingSpec: "Pure vector SVG (≥0.25 mm stroke width) for German CO2 laser rubber mounts + 600 DPI transparent PNG for PDF invoices.",
      legalBoundary: "A visual Firmenstempel identifies a business on letters, delivery notes, and PDF invoices; it does not replace an eIDAS Qualified Electronic Signature (QES) where Schriftform (§126a BGB) is mandated by law.",
    };
  }

  if (s === "french-tampon-entreprise-siret") {
    return {
      jurisdiction: "France (FR) — Code de Commerce",
      statuteBadge: "Art. R123-237 Code de commerce · SIRET · RCS",
      heading: "French Tampon Entreprise (SIRET / RCS) Statutory Imprint Rules",
      summary:
        "Under Article R123-237 of the French Code de commerce, business stamps applied to invoices, purchase orders, delivery slips (bons de livraison), and official correspondence should display the legal name, legal form & share capital, 14-digit SIRET, RCS city, Code APE, and TVA intracommunautaire.",
      mandatoryElements: [
        { tag: "SIRET 14", label: "14-Digit SIRET / 9-Digit SIREN", detail: "INSEE registration number formatted as XXX XXX XXX XXXXX for instant supplier verification." },
        { tag: "RCS + Ville", label: "Registre du Commerce et des Sociétés", detail: "Mention 'RCS' followed by the city of the greffe (e.g., 'RCS Paris 892 410 315')." },
        { tag: "Forme/Cap.", label: "Legal Form & Capital Social", detail: "SAS, SARL, EURL, or SA followed by share capital in EUR (e.g., 'SAS au capital de 50 000 €')." },
        { tag: "TVA / APE", label: "TVA Intracommunautaire & NAF/APE", detail: "FR + 2-char key + SIREN (11 characters) plus 5-char APE activity code." },
      ],
      standardDimensions: "Trodat Printy 4913 (58×22 mm, 5–6 lines) · Trodat 4915 (70×25 mm, 6–7 lines)",
      engravingSpec: "High-contrast cobalt blue (#1d4ed8) or archival black SVG vector + 600 DPI alpha PNG.",
      legalBoundary: "Visual Tampon Entreprise PNG/SVG files authenticate everyday commercial PDFs and rubber-die orders; they do not replace an eIDAS certified electronic signature for notarial deeds.",
    };
  }

  if (s === "japanese-hanko-maker" || s === "japanese-kakuin-square-seal") {
    return {
      jurisdiction: "Japan (JP) — 電子署名法 & Commercial Practice",
      statuteBadge: "JIS 印章寸法 · 電子印鑑 · 認印 / 角印",
      heading: "Japanese Hanko (認印) & Corporate Kakuin (角印) Sizing & Legal Scope",
      summary:
        "Japanese business workflows distinguish clearly between everyday visual stamps — personal Mitome-in (認印) and corporate square Kakuin (角印) used on quotes (見積書), invoices (請求書), and receipts (領収書) — versus government-registered physical Jitsu-in (実印).",
      mandatoryElements: [
        { tag: "寸法 JIS", label: "Standard Millimeter Proportions", detail: "認印: Ø 10.5–12 mm · 銀行印: Ø 13.5–15 mm · 会社実印 (丸印): Ø 18 mm · 会社角印: 21×21 mm or 24×24 mm." },
        { tag: "書体/縦書", label: "Vertical Read Order (縦書き・右→左)", detail: "Traditional Kakuin reads top-to-bottom, right-to-left (typically ending with '之印' or '印' to balance the 3×3 or 2×3 character grid)." },
        { tag: "朱肉色", label: "Authentic Vermilion Ink (朱色)", detail: "Calibrated vermilion (#c42b23) with true alpha transparency so PDF table borders remain visible underneath." },
        { tag: "電子印鑑", label: "Digital PDF Placement Compliance", detail: "Valid for domestic B2B quotes, invoices, internal ringi approvals, and digital delivery slips." },
      ],
      standardDimensions: "Personal 認印: Ø 10.5 / 12 mm · Corporate 丸印: Ø 18 mm · Corporate 角印: 21 mm / 24 mm square",
      engravingSpec: "600 DPI transparent alpha PNG for Adobe Acrobat / Excel / Word + pure SVG for wood/titan/Shachihata engraving.",
      legalBoundary: "Visual 電子印鑑 graphics are legally accepted for routine quotes, invoices, and internal workflows, but do NOT replace a municipal-registered physical 実印 (Jitsu-in) or a timestamped cryptographic signature under Japan's 電子署名法 (Electronic Signatures Act).",
    };
  }

  if (s === "korean-dojang-name-seal") {
    return {
      jurisdiction: "South Korea (KR) — Commercial Seal Practice",
      statuteBadge: "도장 규격 · 사용인감 / 직인 · 전자도장",
      heading: "Korean Dojang (도장) & Corporate Jik-in (직인) Standards",
      summary:
        "Korean companies use circular personal/corporate seals (막도장 / 사용인감) and square corporate seals (직인) across quotations (견적서), tax transaction statements (거래명세서), and internal approval sheets.",
      mandatoryElements: [
        { tag: "규격 mm", label: "Standard Korean Millimeter Sizes", detail: "Personal 도장: Ø 12–15 mm · Corporate 법인인감: Ø 18 mm · Square 직인: 21×21 mm or 24×24 mm." },
        { tag: "인주색", label: "Traditional Vermilion Ink (인주색)", detail: "High-opacity vermilion red on transparent PNG background for clean Hangul & Hanja PDF stamping." },
        { tag: "표기법", label: "Standard Naming Suffixes", detail: "Personal seals typically end with '인(印)'; corporate seals include '(주)' or '주식회사' and '대표이사 인'." },
        { tag: "전자문서", label: "PDF / HWP Document Overlay", detail: "Transparent alpha channel prevents opaque white boxes over Korean HWP (한글) and PDF contract tables." },
      ],
      standardDimensions: "Personal 막도장: Ø 12–15 mm · Corporate 사용인감: Ø 18 mm · Square 직인: 21×21 mm",
      engravingSpec: "600 DPI transparent PNG for Hangul/PDF contracts + pure vector SVG for laser carving.",
      legalBoundary: "Visual digital Dojang files are suitable for quotes, statements, and routine approvals; they do NOT replace a registry-certified physical 법인인감 (under 인감증명법) or accredited 공인/공동인증서 electronic signatures.",
    };
  }

  if (s === "spanish-sello-empresa-cif") {
    return {
      jurisdiction: "Spain (ES) — Código de Comercio",
      statuteBadge: "Art. 24 Código de Comercio · NIF/CIF · Registro Mercantil",
      heading: "Spanish Sello de Empresa (NIF/CIF) Commercial Stamp Standards",
      summary:
        "Spanish businesses stamping albaranes (delivery notes), facturas, and municipal filings display their Razón Social (S.L. / S.A.), 9-character NIF/CIF, fiscal address, and optional Registro Mercantil inscription in line with Article 24 of the Código de Comercio.",
      mandatoryElements: [
        { tag: "NIF / CIF", label: "9-Character Spanish Tax ID", detail: "Letter prefix (e.g., B for S.L., A for S.A.) + 8 digits/control character (e.g., 'NIF: B-84920145')." },
        { tag: "Razón Soc.", label: "Registered Legal Entity Name", detail: "Full mercantile name including S.L., S.L.U., S.A., or Autónomo full name." },
        { tag: "Domicilio", label: "Fiscal Address & Postal Code", detail: "Street, 5-digit Código Postal, municipality, and province." },
        { tag: "Albaranes", label: "Clean Ink Contrast for Paper & PDF", detail: "Crisp navy/black stamp imprint readable after scanning signed delivery notes." },
      ],
      standardDimensions: "Trodat Printy 4913 (58×22 mm) · Compact 47×18 mm · Round Ø 40 mm",
      engravingSpec: "Vector SVG for local Spanish rubber stamp shops + 600 DPI alpha PNG for PDF facturas.",
      legalBoundary: "Visual Sello de Empresa graphics serve commercial identification and stamping; formal Spanish e-government filings require a FNMT / Cl@ve digital certificate.",
    };
  }

  if (s === "brazil-carimbo-cnpj-online") {
    return {
      jurisdiction: "Brazil (BR) — Receita Federal CNPJ",
      statuteBadge: "Receita Federal · CNPJ 14 Dígitos · Padrão Cartório",
      heading: "Brazilian Carimbo CNPJ (Receita Federal) Standards & Layout",
      summary:
        "Brazilian companies use standardized rectangular CNPJ stamps on purchase orders, receipts (recibos), bank deposit slips, and shipping manifests displaying the 14-digit CNPJ mask, Razão Social, full address with CEP, and optional Inscrição Estadual.",
      mandatoryElements: [
        { tag: "CNPJ 14", label: "Formatted 14-Digit CNPJ Mask", detail: "Official Receita Federal format '00.000.000/0001-00' prominently centered at top." },
        { tag: "Razão Soc.", label: "Legal Business Name (LTDA / ME / S.A.)", detail: "Matches Cartão CNPJ registered with Receita Federal." },
        { tag: "CEP / UF", label: "Street, Bairro, City, State (UF) & CEP", detail: "Complete address block with 8-digit CEP (00000-000) and state abbreviation." },
        { tag: "IE / IM", label: "Inscrição Estadual / Municipal", detail: "Optional state or municipal tax registration line for ICMS/ISS commercial receipts." },
      ],
      standardDimensions: "Carimbo Automático 58×22 mm (Padrão CNPJ Receita) · 47×18 mm",
      engravingSpec: "High-contrast vector SVG for polymer/laser carimbo production + 600 DPI transparent PNG.",
      legalBoundary: "Visual Carimbo CNPJ graphics format digital commercial receipts and stamp-maker artwork; legal Brazilian e-signatures requiring ICP-Brasil validity must use an e-CNPJ A1/A3 certificate.",
    };
  }

  if (
    s === "notary-public-stamp-template" ||
    s === "architect-engineer-seal-maker" ||
    s === "medical-doctor-prescription-stamp" ||
    s === "lawyer-attorney-seal-generator"
  ) {
    return {
      jurisdiction: "US & Regulated Licensed Professions",
      statuteBadge: "State Licensing Boards · Specimen / Draft Artwork",
      heading: "Regulated Professional & Notary Seal Statutory Compliance Rules",
      summary:
        "Notary Public seals, Professional Engineer (PE) / Registered Architect (RA) seals, physician stamps, and attorney seals are strictly governed by state statutes and licensing boards. Every field — full licensed name, state, license/commission number, and expiration date — must match your active government credential.",
      mandatoryElements: [
        { tag: "License #", label: "Active Commission / License / Bar / NPI #", detail: "Must display your exact active state-issued identifier (never omit or alter state-required wording)." },
        { tag: "State/Cty", label: "Commissioning State & Jurisdiction", detail: "Required statutory ring text such as 'NOTARY PUBLIC — STATE OF ...' or 'LICENSED PROFESSIONAL ENGINEER'." },
        { tag: "Expiry", label: "Commission Expiration Date (Notaries)", detail: "Most US states mandate 'My Commission Expires MM/DD/YYYY' inside the rectangular or circular notary border." },
        { tag: "Diameter", label: "State-Mandated Physical Size", detail: "Typically Ø 1.625–2.0 in (41–50 mm) for PE/Architect seals and 1×2.5 in rectangular or Ø 1.625 in round for notaries." },
      ],
      standardDimensions: "PE / Architect: Ø 1.75–2.0 in (44–50 mm) · US Notary: 1×2.5 in (25×64 mm) or Ø 1.625 in",
      engravingSpec: "Mathematical vector SVG + 600 DPI PNG ready for board-approved CAD title blocks or authorized seal fabricators.",
      legalBoundary: "STRICT COMPLIANCE NOTICE: Only actively commissioned/licensed professionals may lawfully apply a notary, PE, architect, medical, or bar seal. StampBeam generates specimen/draft artwork only and does NOT grant licensure or remote online notarization (RON) authority.",
    };
  }

  if (s === "us-llc-corporate-seal") {
    return {
      jurisdiction: "United States (US) — State LLC & Corporate Statutes",
      statuteBadge: "Delaware / State Corp Code · Corporate Embosser Spec",
      heading: "US LLC & Corporation Seal Conventions & Banking Usage",
      summary:
        "While modern US state corporate statutes (such as DGCL §122) do not require a physical seal for routine contracts, banks, foreign apostille offices, commercial landlords, and share-certificate registries routinely request a clean circular corporate seal displaying exact legal name, state of formation, and year organized.",
      mandatoryElements: [
        { tag: "Exact Name", label: "Registered LLC / Inc. Name", detail: "Must match Articles of Organization / Certificate of Incorporation verbatim (e.g., 'APEX VENTURES LLC')." },
        { tag: "State", label: "State of Formation", detail: "Outer ring identifies the state of incorporation/organization (e.g., 'DELAWARE' or 'WYOMING')." },
        { tag: "Year", label: "Year Incorporated / Organized", detail: "Center emblem displays 'ORGANIZED 2026' or 'INCORPORATED 2026' plus 'CORPORATE SEAL'." },
        { tag: "Double Ring", label: "Standard Ø 1.625 in Concentric Layout", detail: "Balanced double-ring geometry compatible with both digital PDF resolutions and pocket embossers." },
      ],
      standardDimensions: "Standard US Corporate Pocket Seal: Ø 1.625 in (41 mm) · Desk Seal: Ø 2.0 in (50 mm)",
      engravingSpec: "High-contrast monochrome SVG vector for brass embosser dies + 600 DPI transparent PNG for banking resolutions.",
      legalBoundary: "A visual corporate seal authenticates internal resolutions and banking forms when authorized by company officers; it does not substitute for state Secretary of State filings or notarization.",
    };
  }

  return {
    jurisdiction: "Global B2B Operations, Print & ISO Workflows",
    statuteBadge: "ISO 9001 Audit Trail · CO2 Laser Vector Spec",
    heading: "Commercial Stamp Print Standards, ISO Traceability & Digital Compliance",
    summary:
      "Office approval stamps, PAID/RECEIVED accounting marks, warehouse QC/shipping stamps, and custom logo rubber stamps must stay legible after monochrome fax/scan archival and satisfy minimum stroke widths when sent to physical rubber-die or brass-wax engravers.",
    mandatoryElements: [
      { tag: "600 DPI", label: "Print & Archival Scan Legibility", detail: "600 DPI true alpha PNG keeps fine border rules and date strings crisp even when PDFs are flattened or printed at 300 DPI." },
      { tag: "≥0.25mm", label: "Laser-Engraver Safe Vector SVG", detail: "Pure mathematical SVG paths without raster blur ensure Trodat, Colop, and Shiny laser dies cut cleanly without ink bridging." },
      { tag: "ISO / QC", label: "Date, Initials & Traceability Fields", detail: "Structured date/operator boxes align with ISO 9001 incoming-inspection, AP invoice-paid, and warehouse QA logs." },
      { tag: "Zero Box", label: "True Alpha Transparency", detail: "Transparent background preserves underlying invoice numbers, signatures, and colored form headers with zero white occlusion." },
    ],
    standardDimensions: "Rectangular Office: 47×18 mm / 58×22 mm · Round/Oval: Ø 38–45 mm · Wax Seal: Ø 25–30 mm",
    engravingSpec: "Pure vector SVG (100% scalable) + 600 DPI transparent PNG + centered pdf-lib Print PDF.",
    legalBoundary: "StampBeam renders visual graphic stamps locally in your browser; for regulated legal filings requiring cryptographic non-repudiation, pair visual marks with an accredited digital signature.",
  };
}
