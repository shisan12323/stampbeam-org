import type { StampConfig } from "@/lib/stamp-renderer";

export interface StampPresetSection {
  heading: string;
  body: string;
}

export interface StampPresetFaq {
  question: string;
  answer: string;
}

export interface StampPreset {
  slug: string;
  category:
    | "Corporate & Tax"
    | "Asian Seals"
    | "Office & Workflow"
    | "Professional"
    | "Creative & Retail"
    | "Export Formats";
  coreKeyword: string;
  subKeywords: string[];
  title: string;
  metaDescription: string;
  h1: string;
  heroLead: string;
  ogImage: string;
  config: StampConfig;
  sections: StampPresetSection[];
  useCases: string[];
  faqs: StampPresetFaq[];
  relatedSlugs: string[];
}

interface PresetSeed {
  slug: string;
  category: StampPreset["category"];
  coreKeyword: string;
  subKeywords: string[];
  h1: string;
  heroLead: string;
  config: StampConfig;
  useCases: string[];
  faqCustom: [StampPresetFaq, StampPresetFaq];
  relatedSlugs: string[];
}

function buildPreset(seed: PresetSeed): StampPreset {
  const kw = seed.coreKeyword;
  const sub1 = seed.subKeywords[0] || "transparent PNG stamp";
  const sub2 = seed.subKeywords[1] || "vector SVG seal";
  const sub3 = seed.subKeywords[2] || "print-ready PDF stamp";

  const cleanTitleBase = seed.h1.length <= 54 ? seed.h1 : seed.coreKeyword.slice(0, 54).trim();

  return {
    slug: seed.slug,
    category: seed.category,
    coreKeyword: kw,
    subKeywords: seed.subKeywords,
    title: `${cleanTitleBase} | StampBeam`,
    metaDescription: `Design a custom ${kw} online in seconds with StampBeam. Render crisp ${sub1}, ${sub2}, and ${sub3} files directly in your browser with authentic ink texture.`,
    h1: seed.h1,
    heroLead: seed.heroLead,
    ogImage: `/og/stamps/${seed.slug}.png`,
    config: seed.config,
    useCases: seed.useCases,
    sections: [
      {
        heading: `How to Design a ${kw} Directly in Your Browser`,
        body: `StampBeam renders your ${kw} locally using HTML5 Canvas and mathematical vector geometry. Type your organization name, identifier, or date into the studio controls, adjust ink tone and border ring geometry, and watch every stroke update in real time without uploading sensitive business details to third-party servers.`,
      },
      {
        heading: `Precision ${sub1} & ${sub2} Output Specifications`,
        body: `Every ${kw} built on StampBeam exports cleanly at 300 DPI or 600 DPI with true alpha transparency so it sits naturally over PDF invoices, Word contracts, and Google Docs without white background boxes. Need laser-engraving or physical rubber-die production? Switch to crisp ${sub2} output for infinite scaling.`,
      },
      {
        heading: `Authentic Ink Texture & Typography for ${seed.category}`,
        body: `Flat digital graphics often look artificial on formal paperwork. Use the deterministic distressed ink slider to introduce subtle washi-paper fiber speckles and slight hand-pressed tilt, paired with curated Serif, Sans, Mincho, Gothic, or Monospace typefaces tailored to ${sub3} workflows.`,
      },
      {
        heading: `Cloud Archive & Team Reuse for Your ${kw}`,
        body: `When your ${kw} layout is finalized, download a free watermarked draft PNG to preview sizing on your document, or unlock clean unwatermarked 300/600 DPI transparent PNG, Vector SVG, and Print PDF files with permanent one-time credits from $19—and save editable configs to your StampBeam cloud library.`,
      },
    ],
    faqs: [
      seed.faqCustom[0],
      seed.faqCustom[1],
      {
        question: `Does this ${kw} export with a transparent background?`,
        answer: `Yes. Every export preserves a 100% transparent alpha channel with zero white box. The free draft PNG includes a preview watermark for sizing tests, while one-time credit packs (starting at $19 for 15 clean exports) unlock unwatermarked 300/600 DPI alpha PNG, Vector SVG, and PDF files for commercial contracts.`,
      },
      {
        question: `Can I use the ${sub2} file to manufacture a physical rubber stamp?`,
        answer: `Yes. StampBeam generates clean mathematical SVG curves and 600 DPI PDF artwork accepted by self-inking stamp manufacturers and laser-engraving workshops worldwide.`,
      },
    ],
    relatedSlugs: seed.relatedSlugs,
  };
}

const SEEDS: PresetSeed[] = [
  {
    slug: "japanese-hanko-maker",
    category: "Asian Seals",
    coreKeyword: "Japanese Hanko Maker",
    subKeywords: ["digital inkan PNG", "vertical maruin seal", "vermilion hanko PDF"],
    h1: "Japanese Hanko Maker Online (丸印・電子印鑑)",
    heroLead:
      "Create authentic vertical or horizontal Japanese Hanko (丸印) digital seals in traditional vermilion cinnabar ink with transparent PNG and vector SVG export.",
    config: {
      shape: "hanko",
      topText: "",
      bottomText: "",
      centerLine1: "佐藤",
      centerLine2: "",
      centerLine3: "",
      borderStyle: "single",
      inkColor: "#c42b23",
      grunge: 22,
      fontStyle: "mincho",
      dpi: 300,
      rotation: -2,
      hankoDirection: "vertical",
    },
    useCases: [
      "Signing Japanese PDF invoices (請求書) and estimates (見積書)",
      "Creating personal mitomein (認印) seals for remote HR forms",
      "Generating katakana or romaji name hanko for international staff",
      "Preparing clean vector templates for physical hanko carving",
    ],
    faqCustom: [
      {
        question: "Can I switch between vertical (縦書き) and horizontal (横書き) Hanko layouts?",
        answer:
          "Yes. Toggle the Hanko direction control inside the studio to switch instantaneously between classic vertical 縦書き columns and modern horizontal 横書き lettering.",
      },
      {
        question: "Does StampBeam support Kanji, Hiragana, Katakana, and Latin characters?",
        answer:
          "Yes. The Mincho and Gothic font modes render Kanji, Kana, and Latin characters cleanly inside the circular vermilion border.",
      },
    ],
    relatedSlugs: ["japanese-kakuin-square-seal", "korean-dojang-name-seal", "round-company-seal-generator"],
  },
  {
    slug: "japanese-kakuin-square-seal",
    category: "Asian Seals",
    coreKeyword: "Japanese Kakuin Square Seal",
    subKeywords: ["kakuin transparent PNG", "corporate square seal SVG", "kaisha kakuin generator"],
    h1: "Japanese Kakuin Square Seal Generator (角印作成)",
    heroLead:
      "Build traditional 3-column right-to-left Japanese Kakuin (角印) corporate square seals for official invoices, purchase orders, and receipts.",
    config: {
      shape: "kakuin",
      topText: "",
      bottomText: "",
      centerLine1: "株式会社印鑑之印",
      centerLine2: "",
      centerLine3: "",
      borderStyle: "double",
      inkColor: "#c42b23",
      grunge: 20,
      fontStyle: "mincho",
      dpi: 300,
      rotation: 0,
    },
    useCases: [
      "Corporate invoice stamping (請求書・領収書) in Japan",
      "Adding authentic 3-column company seals to PDF quotations",
      "Formatting 6-to-9 character company names with 之印 suffix",
      "Exporting crisp 600 DPI square seals for accounting software",
    ],
    faqCustom: [
      {
        question: "How does the 3-column Kakuin grid arrange company characters?",
        answer:
          "Characters flow vertically from top to bottom and from right to left across three balanced columns, following Japanese corporate seal tradition.",
      },
      {
        question: "What ink shade is standard for Japanese Kakuin seals?",
        answer:
          "Traditional shu-niku vermilion red (#c42b23) is pre-selected and produces authentic contrast on white billing documents.",
      },
    ],
    relatedSlugs: ["japanese-hanko-maker", "round-company-seal-generator", "korean-dojang-name-seal"],
  },
  {
    slug: "round-company-seal-generator",
    category: "Corporate & Tax",
    coreKeyword: "Round Company Seal Generator",
    subKeywords: ["circular company stamp PNG", "corporate seal vector SVG", "custom round stamp"],
    h1: "Round Company Seal Generator",
    heroLead:
      "Craft circular corporate seals with curved top and bottom lettering, double-ring borders, decorative stars, and optional center logo upload.",
    config: {
      shape: "circle",
      topText: "NORTHBRIDGE VENTURES LTD",
      bottomText: "REGISTERED • LONDON UK",
      centerLine1: "CORPORATE",
      centerLine2: "SEAL",
      centerLine3: "REG. 1408921",
      borderStyle: "stars",
      inkColor: "#1d4ed8",
      grunge: 14,
      fontStyle: "serif",
      dpi: 300,
      rotation: -2,
    },
    useCases: [
      "Stamping commercial contracts, NDAs, and board resolutions",
      "Authenticating export invoices and packing lists",
      "Creating branded circular stamps for corporate correspondence",
      "Exporting 600 DPI artwork for self-inking round stampers",
    ],
    faqCustom: [
      {
        question: "How many characters fit cleanly around the circular ring?",
        answer:
          "The curved arc engine automatically balances letter spacing for up to 36 characters on both the upper and lower rings.",
      },
      {
        question: "Can I insert my company emblem in the center of the round seal?",
        answer:
          "Yes. Upload any PNG or SVG logo in the studio panel and it renders neatly inside the inner circle.",
      },
    ],
    relatedSlugs: ["us-llc-corporate-seal", "oval-business-stamp-maker", "custom-logo-rubber-stamp"],
  },
  {
    slug: "oval-business-stamp-maker",
    category: "Corporate & Tax",
    coreKeyword: "Oval Business Stamp Maker",
    subKeywords: ["oval rubber stamp PNG", "elliptical seal SVG", "custom oval stamp"],
    h1: "Oval Business Stamp Maker",
    heroLead:
      "Design balanced elliptical business stamps with arched upper and lower text for customs, agencies, studios, and official correspondence.",
    config: {
      shape: "oval",
      topText: "HARBORLINE LOGISTICS GROUP",
      bottomText: "ROTTERDAM • ANTWERP",
      centerLine1: "VERIFIED",
      centerLine2: "CUSTOMS CLEARANCE",
      centerLine3: "DESK #04",
      borderStyle: "double",
      inkColor: "#1d4ed8",
      grunge: 16,
      fontStyle: "sans",
      dpi: 300,
      rotation: -2,
    },
    useCases: [
      "Freight, customs, and bill-of-lading verification stamps",
      "Boutique studio packaging and kraft-box branding",
      "Wide organization names that fit better in an oval than a circle",
      "Membership and inspection marks for clubs and guilds",
    ],
    faqCustom: [
      {
        question: "Why choose an oval stamp instead of a circular seal?",
        answer:
          "Oval stamps offer wider horizontal space for longer company titles, branch cities, and reference numbers while keeping a classic curved silhouette.",
      },
      {
        question: "Can I add star dividers along the oval rim?",
        answer:
          "Yes. Select the Stars Accent border option to place symmetrical five-point stars at the left and right vertices.",
      },
    ],
    relatedSlugs: ["round-company-seal-generator", "shipping-warehouse-box-stamp", "rectangular-date-stamp-online"],
  },
  {
    slug: "rectangular-date-stamp-online",
    category: "Office & Workflow",
    coreKeyword: "Rectangular Date Stamp Online",
    subKeywords: ["received date stamp PNG", "office dater SVG", "digital date rubber stamp"],
    h1: "Rectangular Date Stamp Online",
    heroLead:
      "Generate crisp rectangular office date stamps with clear header bands, bold date fields, and clean horizontal dividers for everyday paperwork.",
    config: {
      shape: "rectangle",
      topText: "ACCOUNTS PAYABLE DEPT.",
      bottomText: "POSTED & ARCHIVED",
      centerLine1: "09 DEC 2026",
      centerLine2: "REF #INV-4092",
      centerLine3: "",
      borderStyle: "double",
      inkColor: "#c42b23",
      grunge: 24,
      fontStyle: "mono",
      dpi: 300,
      rotation: -3,
    },
    useCases: [
      "Dating incoming PDF invoices and vendor statements",
      "Tracking document receipt timestamps in remote operations",
      "Marking inspection logs, delivery dockets, and intake forms",
      "Creating reusable templates with editable date lines",
    ],
    faqCustom: [
      {
        question: "Can I quickly update the date string without rebuilding the stamp?",
        answer:
          "Yes. Save the stamp to your cloud library and edit only the center date field whenever you need a fresh daily PNG.",
      },
      {
        question: "Which font works best for office date stamps?",
        answer:
          "Monospace and bold Sans produce the classic mechanical rubber-dater look with crisp numeral alignment.",
      },
    ],
    relatedSlugs: ["paid-received-rubber-stamp", "approved-rejected-office-stamp", "confidential-draft-stamp"],
  },
  {
    slug: "german-firmenstempel-ust-idnr",
    category: "Corporate & Tax",
    coreKeyword: "German Firmenstempel USt-IdNr",
    subKeywords: ["Firmenstempel PNG transparent", "Stempel erstellen online", "GmbH Stempel SVG"],
    h1: "German Firmenstempel & USt-IdNr Stamp Maker",
    heroLead:
      "Create structured German corporate stamps (Firmenstempel) with GmbH/UG legal name, street address, Handelsregister HRB, and USt-IdNr.",
    config: {
      shape: "tax-corporate",
      topText: "RHEINWERK STUDIO GMBH",
      bottomText: "USt-IdNr.: DE 318 492 710",
      centerLine1: "Friedrichstraße 114, 10117 Berlin",
      centerLine2: "Tel.: +49 30 5550 1820",
      centerLine3: "Amtsgericht Charlottenburg • HRB 219408 B",
      borderStyle: "double",
      inkColor: "#1d4ed8",
      grunge: 12,
      fontStyle: "sans",
      dpi: 300,
      rotation: 0,
    },
    useCases: [
      "Digital Firmenstempel for German PDF invoices and delivery notes (Lieferschein)",
      "Including mandatory USt-IdNr., Steuernummer, and HRB registration details",
      "Preparing Trodat or Colop print artwork at 600 DPI",
      "Standardizing branch stamps for DACH accounting teams",
    ],
    faqCustom: [
      {
        question: "What details belong on a standard German Firmenstempel?",
        answer:
          "Most German business stamps display the registered company name, street address and postal code, phone or web contact, and USt-IdNr. or HRB number.",
      },
      {
        question: "Is royal blue ink suitable for German corporate stamps?",
        answer:
          "Yes. Royal Cobalt (#1d4ed8) is the most widely used corporate stamp color in Germany and distinguishes originals from black-and-white photocopies.",
      },
    ],
    relatedSlugs: ["french-tampon-entreprise-siret", "spanish-sello-empresa-cif", "round-company-seal-generator"],
  },
  {
    slug: "french-tampon-entreprise-siret",
    category: "Corporate & Tax",
    coreKeyword: "French Tampon Entreprise SIRET",
    subKeywords: ["tampon société PNG", "cachet entreprise SIRET", "tampon commercial SVG"],
    h1: "French Tampon Entreprise & SIRET Stamp Generator",
    heroLead:
      "Build compliant French business stamps (tampon commercial / cachet d'entreprise) featuring SAS/SARL title, SIRET, RCS city, and TVA intracommunautaire.",
    config: {
      shape: "tax-corporate",
      topText: "ATELIER LUMIÈRE SAS",
      bottomText: "SIRET 892 410 335 00018 • TVA FR44892410335",
      centerLine1: "28 Rue de Turenne, 75003 Paris",
      centerLine2: "Capital 25 000 € • RCS Paris B 892 410 335",
      centerLine3: "contact@atelier-lumiere.example",
      borderStyle: "double",
      inkColor: "#1d4ed8",
      grunge: 10,
      fontStyle: "sans",
      dpi: 300,
      rotation: 0,
    },
    useCases: [
      "Stamping French quotes (devis), invoices (factures), and commercial contracts",
      "Formatting SIRET, SIREN, RCS, and TVA numbers cleanly in one block",
      "Adding a transparent cachet d'entreprise to signed PDF documents",
      "Exporting 600 DPI artwork for French stamp engravers",
    ],
    faqCustom: [
      {
        question: "Which legal mentions should appear on a French tampon d'entreprise?",
        answer:
          "Include the company name and legal form (SAS, SARL, EURL), head-office address, SIRET number, RCS city, and intra-community VAT number when applicable.",
      },
      {
        question: "Can I add our company logo beside the French SIRET text block?",
        answer:
          "Yes. Upload your PNG or SVG emblem in the studio and the tax-corporate layout automatically aligns the text neatly to the right of your mark.",
      },
    ],
    relatedSlugs: ["german-firmenstempel-ust-idnr", "spanish-sello-empresa-cif", "round-company-seal-generator"],
  },
  {
    slug: "us-llc-corporate-seal",
    category: "Corporate & Tax",
    coreKeyword: "US LLC Corporate Seal",
    subKeywords: ["LLC seal PNG transparent", "corporate embosser template", "Delaware LLC stamp"],
    h1: "US LLC Corporate Seal Maker",
    heroLead:
      "Design traditional circular US LLC and Corporation seals displaying state of formation, incorporation year, and double-ring star accents.",
    config: {
      shape: "circle",
      topText: "SUMMIT RIDGE HOLDINGS LLC",
      bottomText: "STATE OF DELAWARE",
      centerLine1: "CORPORATE",
      centerLine2: "SEAL",
      centerLine3: "ESTABLISHED 2026",
      borderStyle: "stars",
      inkColor: "#1b1a18",
      grunge: 10,
      fontStyle: "serif",
      dpi: 300,
      rotation: 0,
    },
    useCases: [
      "Operating agreements, membership certificates, and banking resolutions",
      "Stamping vendor onboarding packets and commercial leases",
      "Exporting vector SVG artwork for brass desk embossers",
      "Creating matching archival black or royal blue digital seals",
    ],
    faqCustom: [
      {
        question: "What text is typically placed on a US LLC corporate seal?",
        answer:
          "Standard US LLC seals show the exact registered LLC name on the top arc, the state of formation on the bottom arc, and the year formed in the center.",
      },
      {
        question: "Can I export this seal as a crisp vector SVG for a physical embosser?",
        answer:
          "Yes. Set Grunge to 0% and export the Vector SVG file for razor-sharp die engraving.",
      },
    ],
    relatedSlugs: ["round-company-seal-generator", "notary-public-stamp-template", "lawyer-attorney-seal-generator"],
  },
  {
    slug: "notary-public-stamp-template",
    category: "Professional",
    coreKeyword: "Notary Public Stamp Template",
    subKeywords: ["notary seal PNG", "commission stamp layout", "notary public vector SVG"],
    h1: "Notary Public Stamp Template Generator",
    heroLead:
      "Format clean rectangular or circular Notary Public stamp layouts with notary name, state commission number, county, and expiration date.",
    config: {
      shape: "rectangle",
      topText: "NOTARY PUBLIC • STATE OF CALIFORNIA",
      bottomText: "MY COMMISSION EXPIRES DEC 31, 2029",
      centerLine1: "CLAIRE M. BENNETT",
      centerLine2: "COMMISSION #2419804 • LOS ANGELES COUNTY",
      centerLine3: "",
      borderStyle: "double",
      inkColor: "#1b1a18",
      grunge: 6,
      fontStyle: "serif",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Drafting compliant state notary stamp layouts for print vendors",
      "Electronic notary (RON) transparent PNG seal preparation",
      "Testing circular vs. rectangular state border requirements",
      "Archiving commission renewal templates in your cloud library",
    ],
    faqCustom: [
      {
        question: "Does StampBeam support both rectangular and round notary seals?",
        answer:
          "Yes. Switch between Rectangular and Circular shapes at any time while keeping your commission details intact.",
      },
      {
        question: "What DPI is recommended for notary seal submission?",
        answer:
          "Select 600 DPI PNG or Vector SVG with 0% grunge so small commission numbers remain sharp on legal forms.",
      },
    ],
    relatedSlugs: ["us-llc-corporate-seal", "lawyer-attorney-seal-generator", "architect-engineer-seal-maker"],
  },
  {
    slug: "paid-received-rubber-stamp",
    category: "Office & Workflow",
    coreKeyword: "Paid & Received Rubber Stamp",
    subKeywords: ["PAID stamp PNG transparent", "invoice paid stamp", "received rubber stamp"],
    h1: "Paid & Received Rubber Stamp Maker",
    heroLead:
      "Stamp PDF invoices and receipts with bold PAID or RECEIVED rubber-stamp marks featuring payment date, method, and realistic ink grain.",
    config: {
      shape: "rectangle",
      topText: "PAYMENT CONFIRMED",
      bottomText: "THANK YOU FOR YOUR BUSINESS",
      centerLine1: "PAID IN FULL",
      centerLine2: "09 DEC 2026 • WIRE",
      centerLine3: "",
      borderStyle: "double",
      inkColor: "#166534",
      grunge: 28,
      fontStyle: "sans",
      dpi: 300,
      rotation: -5,
    },
    useCases: [
      "Marking settled client invoices as PAID before sending receipts",
      "Stamping vendor bills with RECEIVED date and voucher code",
      "Adding tilted distressed green or red ink marks to accounting PDFs",
      "Batch-creating consistent status stamps for bookkeeping teams",
    ],
    faqCustom: [
      {
        question: "How do I give a PAID stamp a hand-pressed tilted appearance?",
        answer:
          "Use the Rotation slider (-15° to +15°) and set Distressed Ink between 20% and 35% for a natural rubber-pad impression.",
      },
      {
        question: "Which ink colors work best for PAID vs. OVERDUE stamps?",
        answer:
          "Forest Green (#166534) is ideal for PAID confirmations, while Cinnabar Red (#c42b23) stands out clearly on PAST DUE or RECEIVED notices.",
      },
    ],
    relatedSlugs: ["rectangular-date-stamp-online", "approved-rejected-office-stamp", "confidential-draft-stamp"],
  },
  {
    slug: "approved-rejected-office-stamp",
    category: "Office & Workflow",
    coreKeyword: "Approved & Rejected Office Stamp",
    subKeywords: ["APPROVED stamp PNG", "workflow approval seal", "rejected rubber stamp"],
    h1: "Approved & Rejected Office Stamp Generator",
    heroLead:
      "Create clear APPROVED, REVIEWED, or REJECTED document workflow stamps with department labels, reviewer initials, and date lines.",
    config: {
      shape: "rectangle",
      topText: "QUALITY & FINANCE REVIEW",
      bottomText: "BY: M. CHEN • DEPT 04",
      centerLine1: "APPROVED",
      centerLine2: "09 DEC 2026",
      centerLine3: "",
      borderStyle: "dashed",
      inkColor: "#166534",
      grunge: 20,
      fontStyle: "sans",
      dpi: 300,
      rotation: -4,
    },
    useCases: [
      "Approving purchase orders, expense reports, and creative proofs",
      "Marking engineering drawings or compliance packets as REVIEWED",
      "Switching ink to cinnabar red for REJECTED or REVISE stamps",
      "Standardizing remote sign-off stamps across departments",
    ],
    faqCustom: [
      {
        question: "Can I create both APPROVED and REJECTED stamps in one session?",
        answer:
          "Yes. Export your green APPROVED stamp, change the center label to REJECTED and ink to Cinnabar Red, and export the matching pair immediately.",
      },
      {
        question: "Are the transparent PNGs compatible with Adobe Acrobat and macOS PDF editors?",
        answer:
          "Yes. Transparent PNG stamps can be inserted directly as custom stamps or image annotations in PDF editors.",
      },
    ],
    relatedSlugs: ["paid-received-rubber-stamp", "confidential-draft-stamp", "inspection-qc-passed-stamp"],
  },
  {
    slug: "confidential-draft-stamp",
    category: "Office & Workflow",
    coreKeyword: "Confidential & Draft Stamp",
    subKeywords: ["CONFIDENTIAL stamp PNG", "DRAFT watermark stamp", "internal use only stamp"],
    h1: "Confidential & Draft Stamp Maker",
    heroLead:
      "Mark sensitive pitch decks, legal drafts, and internal financial reports with bold CONFIDENTIAL, DRAFT, or DO NOT DISTRIBUTE stamps.",
    config: {
      shape: "rectangle",
      topText: "RESTRICTED CIRCULATION",
      bottomText: "DO NOT COPY OR DISTRIBUTE",
      centerLine1: "CONFIDENTIAL",
      centerLine2: "INTERNAL DRAFT v2.4",
      centerLine3: "",
      borderStyle: "double",
      inkColor: "#c42b23",
      grunge: 26,
      fontStyle: "mono",
      dpi: 300,
      rotation: -7,
    },
    useCases: [
      "Labeling M&A data-room documents and investor memos",
      "Marking preliminary contract drafts before final signature",
      "Adding bold red diagonal stamps to board packets",
      "Creating custom COPY or VOID security overlays",
    ],
    faqCustom: [
      {
        question: "How do I angle a CONFIDENTIAL stamp diagonally across a document?",
        answer:
          "Drag the Rotation slider up to -15° or +15° inside the studio; the exported transparent PNG preserves the exact tilt.",
      },
      {
        question: "Does StampBeam store my confidential document text?",
        answer:
          "No. Rendering happens 100% locally in your browser unless you explicitly click Save to Cloud.",
      },
    ],
    relatedSlugs: ["approved-rejected-office-stamp", "paid-received-rubber-stamp", "rectangular-date-stamp-online"],
  },
  {
    slug: "architect-engineer-seal-maker",
    category: "Professional",
    coreKeyword: "Architect & Engineer Seal Maker",
    subKeywords: ["PE stamp PNG", "architectural seal SVG", "professional engineer stamp"],
    h1: "Architect & Professional Engineer Seal Maker",
    heroLead:
      "Design crisp circular Professional Engineer (PE) and Licensed Architect seals with state jurisdiction, discipline, and license number.",
    config: {
      shape: "circle",
      topText: "STATE OF WASHINGTON • LICENSED ARCHITECT",
      bottomText: "ARCHITECTURE & STRUCTURAL",
      centerLine1: "DAVID K. SORENSEN",
      centerLine2: "LICENSE NO. AR-48219",
      centerLine3: "PE / AIA",
      borderStyle: "double",
      inkColor: "#1b1a18",
      grunge: 4,
      fontStyle: "sans",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Placing clean vector seals on CAD title blocks and blueprint PDFs",
      "Drafting state-specific PE or Registered Architect seal geometry",
      "Exporting 600 DPI monochrome artwork for DWG/DXF import",
      "Maintaining separate seals for multi-state licensure",
    ],
    faqCustom: [
      {
        question: "Can I export a zero-grunge crisp vector SVG for CAD title blocks?",
        answer:
          "Yes. Set Grunge to 0% and download the Vector SVG file for razor-sharp import into AutoCAD, Revit, or Illustrator.",
      },
      {
        question: "Which border style matches traditional engineering seals?",
        answer:
          "Double Ring and Dashed Inner borders replicate classic milled-edge engineering and architectural seals.",
      },
    ],
    relatedSlugs: ["notary-public-stamp-template", "us-llc-corporate-seal", "svg-vector-stamp-generator"],
  },
  {
    slug: "medical-doctor-prescription-stamp",
    category: "Professional",
    coreKeyword: "Medical Doctor Prescription Stamp",
    subKeywords: ["clinic stamp PNG", "physician rubber stamp", "doctor registration stamp"],
    h1: "Medical Doctor & Clinic Stamp Generator",
    heroLead:
      "Create clear physician, dentist, and clinic stamps displaying practitioner title, specialty, medical license number, and clinic address.",
    config: {
      shape: "tax-corporate",
      topText: "DR. HANNAH LINDQVIST, MD",
      bottomText: "MED. LICENSE #MD-904812 • NPI 1842901124",
      centerLine1: "Internal Medicine & Preventive Care",
      centerLine2: "Cedar Grove Medical Clinic",
      centerLine3: "420 Oak Ave, Suite 300 • Tel: (555) 234-8890",
      borderStyle: "single",
      inkColor: "#1d4ed8",
      grunge: 8,
      fontStyle: "sans",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Clinic referral letters, sick-leave notes, and medical certificates",
      "Organizing practitioner name, specialty, and NPI/GMC registration",
      "Exporting clean 600 DPI artwork for pocket self-inking stamps",
      "Creating consistent stamps for multi-doctor practices",
    ],
    faqCustom: [
      {
        question: "How many lines of clinic information fit inside the medical stamp?",
        answer:
          "The structured corporate layout supports a bold physician header plus four clean detail rows for specialty, clinic name, phone, and license ID.",
      },
      {
        question: "Can I add our hospital or clinic cross emblem?",
        answer:
          "Yes. Upload your clinic SVG or PNG icon and it aligns automatically to the left of the text block.",
      },
    ],
    relatedSlugs: ["german-firmenstempel-ust-idnr", "lawyer-attorney-seal-generator", "notary-public-stamp-template"],
  },
  {
    slug: "lawyer-attorney-seal-generator",
    category: "Professional",
    coreKeyword: "Lawyer & Attorney Seal Generator",
    subKeywords: ["law firm stamp PNG", "attorney bar seal", "legal certified copy stamp"],
    h1: "Lawyer & Law Firm Seal Generator",
    heroLead:
      "Build authoritative circular or rectangular law-firm stamps for bar admissions, certified true copies, and legal correspondence.",
    config: {
      shape: "circle",
      topText: "VANCE & PATEL ATTORNEYS AT LAW",
      bottomText: "CERTIFIED TRUE COPY",
      centerLine1: "LEGAL SEAL",
      centerLine2: "BAR NO. 319402",
      centerLine3: "NEW YORK",
      borderStyle: "stars",
      inkColor: "#1b1a18",
      grunge: 10,
      fontStyle: "serif",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Certifying exhibits, affidavits, and true copies of originals",
      "Stamping litigation bundles and client engagement packets",
      "Designing dignified serif seals for chambers and boutiques",
      "Generating crisp black or cobalt digital marks for e-filing",
    ],
    faqCustom: [
      {
        question: "Which typography conveys the most authoritative legal look?",
        answer:
          "Classic Serif paired with Double Ring or Stars Accent borders delivers a timeless courtroom and chambers aesthetic.",
      },
      {
        question: "Can I make a rectangular CERTIFIED TRUE COPY stamp instead?",
        answer:
          "Yes. Click Rectangular in the shape selector to keep your law firm text in a crisp boxed layout.",
      },
    ],
    relatedSlugs: ["notary-public-stamp-template", "us-llc-corporate-seal", "confidential-draft-stamp"],
  },
  {
    slug: "teacher-grading-stamp-maker",
    category: "Creative & Retail",
    coreKeyword: "Teacher Grading Stamp Maker",
    subKeywords: ["classroom reward stamp PNG", "teacher feedback stamp", "digital grading sticker"],
    h1: "Teacher Grading & Classroom Stamp Maker",
    heroLead:
      "Create encouraging digital grading stamps like GREAT WORK, CHECKED, or PARENT SIGNATURE for Google Classroom, PDF worksheets, and lesson sheets.",
    config: {
      shape: "circle",
      topText: "EXCELLENT EFFORT • KEEP GOING",
      bottomText: "MS. RIVERA'S CLASSROOM",
      centerLine1: "A+ WORK!",
      centerLine2: "STAR STUDENT",
      centerLine3: "2026",
      borderStyle: "stars",
      inkColor: "#6d28d9",
      grunge: 15,
      fontStyle: "sans",
      dpi: 300,
      rotation: -6,
    },
    useCases: [
      "Adding colorful transparent PNG stamps to graded student PDFs",
      "Creating custom homework-checked and gold-star feedback seals",
      "Designing teacher name stamps for classroom library books",
      "Exporting vector files for custom self-inking classroom stamps",
    ],
    faqCustom: [
      {
        question: "Can I use vibrant purple or green ink for classroom stamps?",
        answer:
          "Yes. Choose Imperial Violet, Forest Green, Royal Cobalt, Cinnabar Red, or any custom hex color from the palette.",
      },
      {
        question: "Can I upload a cute star or owl icon into the stamp center?",
        answer:
          "Yes. Upload any transparent PNG or SVG illustration using the Center Emblem uploader.",
      },
    ],
    relatedSlugs: ["book-ex-libris-library-stamp", "coffee-shop-loyalty-card-stamp", "custom-logo-rubber-stamp"],
  },
  {
    slug: "book-ex-libris-library-stamp",
    category: "Creative & Retail",
    coreKeyword: "Book Ex Libris Library Stamp",
    subKeywords: ["Ex Libris stamp PNG", "from the library of stamp", "personal bookplate SVG"],
    h1: "Book Ex Libris & Personal Library Stamp Maker",
    heroLead:
      "Design timeless Ex Libris bookplate stamps with classic serif lettering, decorative star rings, and custom monogram or emblem art.",
    config: {
      shape: "circle",
      topText: "EX LIBRIS • FROM THE LIBRARY OF",
      bottomText: "PRIVATE COLLECTION",
      centerLine1: "ELEANOR",
      centerLine2: "WHITMAN",
      centerLine3: "EST. 2026",
      borderStyle: "stars",
      inkColor: "#1b1a18",
      grunge: 24,
      fontStyle: "serif",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Personalizing hardcover collections with custom Ex Libris marks",
      "Creating print-ready vector files for wooden rubber book stamps",
      "Designing gift bookplates for bibliophiles and book clubs",
      "Stamping school, studio, or community lending libraries",
    ],
    faqCustom: [
      {
        question: "What does Ex Libris mean on a library stamp?",
        answer:
          "Ex Libris is Latin for 'from the books of' and has been stamped inside personal library volumes for centuries to identify ownership.",
      },
      {
        question: "Can I export this Ex Libris design for a wooden-handle rubber stamp?",
        answer:
          "Yes. Download the Vector SVG or 600 DPI PDF at 0% grunge and send it straight to any custom rubber-stamp maker.",
      },
    ],
    relatedSlugs: ["wedding-monogram-wax-seal", "distressed-vintage-ink-stamp", "custom-logo-rubber-stamp"],
  },
  {
    slug: "wedding-monogram-wax-seal",
    category: "Creative & Retail",
    coreKeyword: "Wedding Monogram Wax Seal",
    subKeywords: ["wedding seal PNG", "monogram crest SVG", "invitation stamp maker"],
    h1: "Wedding Monogram & Invitation Seal Maker",
    heroLead:
      "Craft elegant circular wedding monogram seals for invitations, menus, save-the-dates, and custom brass wax-seal engraving.",
    config: {
      shape: "circle",
      topText: "CLARA & JULIAN",
      bottomText: "SEPTEMBER 19 • 2026 • FLORENCE",
      centerLine1: "C & J",
      centerLine2: "FOREVER",
      centerLine3: "",
      borderStyle: "double",
      inkColor: "#c42b23",
      grunge: 8,
      fontStyle: "serif",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Designing brass wax-seal engraving artwork in crisp vector SVG",
      "Adding vermilion or charcoal monograms to wedding stationery",
      "Stamping favor bags, welcome envelopes, and seating cards",
      "Uploading a custom floral crest into the circular frame",
    ],
    faqCustom: [
      {
        question: "Will the SVG export work with brass wax-seal engravers?",
        answer:
          "Yes. Wax-seal engravers prefer high-contrast monochrome Vector SVG artwork, which StampBeam exports natively.",
      },
      {
        question: "Can we upload our own botanical monogram icon?",
        answer:
          "Yes. Use the Center Logo uploader to place your custom floral or calligraphic monogram right inside the ring.",
      },
    ],
    relatedSlugs: ["book-ex-libris-library-stamp", "custom-logo-rubber-stamp", "svg-vector-stamp-generator"],
  },
  {
    slug: "coffee-shop-loyalty-card-stamp",
    category: "Creative & Retail",
    coreKeyword: "Coffee Shop Loyalty Card Stamp",
    subKeywords: ["loyalty stamp PNG", "cafe cup stamp SVG", "packaging rubber stamp"],
    h1: "Coffee Shop Loyalty & Packaging Stamp Maker",
    heroLead:
      "Design bold minimalist stamps for coffee loyalty cards, kraft paper bags, bakery boxes, and artisanal retail packaging.",
    config: {
      shape: "circle",
      topText: "ROAST & TIMBER COFFEE CO.",
      bottomText: "SMALL BATCH • PORTLAND",
      centerLine1: "FRESH",
      centerLine2: "ROASTED",
      centerLine3: "LOYALTY",
      borderStyle: "dashed",
      inkColor: "#1b1a18",
      grunge: 32,
      fontStyle: "sans",
      dpi: 600,
      rotation: -4,
    },
    useCases: [
      "Mini 12mm–18mm loyalty card punch stamps for cafes and bakeries",
      "Large kraft-bag and takeaway cup branding stamps",
      "Adding artisanal distressed ink marks to menu PDFs and posters",
      "Uploading your cafe mascot or bean icon into the stamp center",
    ],
    faqCustom: [
      {
        question: "How do I keep a small loyalty card stamp legible when printed?",
        answer:
          "Use short bold words (1–2 words per line), Sans typography, and Single Bold border style so fine lines never clog with ink.",
      },
      {
        question: "Can I use StampBeam to stamp digital menu graphics too?",
        answer:
          "Yes. Export a 300 DPI transparent PNG with 30% distressed grunge to give digital menus an authentic letterpress texture.",
      },
    ],
    relatedSlugs: ["custom-logo-rubber-stamp", "distressed-vintage-ink-stamp", "oval-business-stamp-maker"],
  },
  {
    slug: "transparent-png-stamp-maker",
    category: "Export Formats",
    coreKeyword: "Transparent PNG Stamp Maker",
    subKeywords: ["alpha transparent stamp", "300 DPI PNG seal", "no background rubber stamp"],
    h1: "Transparent PNG Stamp Maker (300 & 600 DPI)",
    heroLead:
      "Generate razor-sharp digital stamps with 100% alpha transparency — ready to drop over PDFs, Word docs, Excel sheets, and Figma frames with zero white box.",
    config: {
      shape: "circle",
      topText: "VERIFIED DIGITAL DOCUMENT",
      bottomText: "TRANSPARENT PNG • 600 DPI",
      centerLine1: "OFFICIAL",
      centerLine2: "STAMP",
      centerLine3: "ALPHA PNG",
      borderStyle: "double",
      inkColor: "#c42b23",
      grunge: 16,
      fontStyle: "serif",
      dpi: 600,
      rotation: -3,
    },
    useCases: [
      "Placing stamps cleanly over colored or textured PDF pages",
      "Exporting 600 DPI crisp assets for high-resolution print layouts",
      "Maintaining true transparency even with distressed grunge ink texture",
      "Instant free 150 DPI PNG download directly from the browser",
    ],
    faqCustom: [
      {
        question: "Does the distressed ink effect preserve background transparency?",
        answer:
          "Yes. StampBeam carves ink speckles using alpha destination-out compositing so the paper shows through naturally rather than painting white dots.",
      },
      {
        question: "What pixel resolution do 300 DPI and 600 DPI exports produce?",
        answer:
          "300 DPI exports at 1200px+ canvas fidelity and 600 DPI exports at 2400px+ ultra-sharp print fidelity.",
      },
    ],
    relatedSlugs: ["svg-vector-stamp-generator", "distressed-vintage-ink-stamp", "round-company-seal-generator"],
  },
  {
    slug: "svg-vector-stamp-generator",
    category: "Export Formats",
    coreKeyword: "SVG Vector Stamp Generator",
    subKeywords: ["editable vector stamp SVG", "laser engraving stamp SVG", "scalable seal generator"],
    h1: "SVG Vector Stamp Generator",
    heroLead:
      "Build mathematical, resolution-independent SVG vector stamps with true curved text paths for Illustrator, Figma, CNC/laser engraving, and print.",
    config: {
      shape: "circle",
      topText: "VECTOR PRECISION SEAL",
      bottomText: "INFINITE SCALABILITY • SVG",
      centerLine1: "VECTOR",
      centerLine2: "CRAFT",
      centerLine3: "SVG 1.1",
      borderStyle: "stars",
      inkColor: "#1b1a18",
      grunge: 0,
      fontStyle: "serif",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Sending clean vector artwork directly to rubber-stamp laser cutters",
      "Importing editable stamp rings into Adobe Illustrator or Figma",
      "Scaling a seal to poster or signage dimensions without pixelation",
      "Generating lightweight vector badges for web and print branding",
    ],
    faqCustom: [
      {
        question: "Are the exported SVG files true vector paths instead of wrapped PNGs?",
        answer:
          "Yes. StampBeam writes native SVG <circle>, <ellipse>, <rect>, <line>, and <textPath> elements — never a bitmap disguised inside an SVG.",
      },
      {
        question: "Can I edit colors and stroke widths after opening the SVG in Figma?",
        answer:
          "Yes. Every border ring and text element remains cleanly structured and editable in Figma, Inkscape, and Illustrator.",
      },
    ],
    relatedSlugs: ["transparent-png-stamp-maker", "architect-engineer-seal-maker", "custom-logo-rubber-stamp"],
  },
  {
    slug: "distressed-vintage-ink-stamp",
    category: "Export Formats",
    coreKeyword: "Distressed Vintage Ink Stamp",
    subKeywords: ["grunge rubber stamp PNG", "aged ink texture seal", "retro postal stamp maker"],
    h1: "Distressed Vintage Ink Stamp Maker",
    heroLead:
      "Create realistic hand-pressed vintage stamps with adjustable distressed ink grain, paper-fiber dropouts, and subtle organic rotation.",
    config: {
      shape: "oval",
      topText: "ARCHIVE PRESS & BINDERY",
      bottomText: "AUTHENTIC HAND IMPRESSION",
      centerLine1: "VINTAGE",
      centerLine2: "EDITION NO. 19",
      centerLine3: "DISPATCHED",
      borderStyle: "dashed",
      inkColor: "#c42b23",
      grunge: 58,
      fontStyle: "serif",
      dpi: 300,
      rotation: -6,
    },
    useCases: [
      "Craft packaging, zines, posters, and editorial book covers",
      "Making digital seals look genuinely hand-stamped on paper",
      "Retro travel, passport, and postal cancellation graphics",
      "Fine-tuning wear from subtle 15% grain to heavy 80% grunge",
    ],
    faqCustom: [
      {
        question: "How does the Distressed Ink Texture slider work?",
        answer:
          "It applies a deterministic procedural grain and micro-streak alpha mask across the stamp ink, mimicking uneven ink-pad absorption on textured paper.",
      },
      {
        question: "Will the grunge pattern look consistent between screen and export?",
        answer:
          "Yes. Because the noise generator is deterministically seeded, your exported 300/600 DPI PNG matches the live canvas character.",
      },
    ],
    relatedSlugs: ["book-ex-libris-library-stamp", "coffee-shop-loyalty-card-stamp", "transparent-png-stamp-maker"],
  },
  {
    slug: "korean-dojang-name-seal",
    category: "Asian Seals",
    coreKeyword: "Korean Dojang Name Seal",
    subKeywords: ["dojang PNG transparent", "Korean 인감 stamp", "Hangul name seal"],
    h1: "Korean Dojang Name Seal Maker (도장・전자도장)",
    heroLead:
      "Generate crisp Korean Dojang (도장) personal and corporate seals in Hangul or Hanja with classic vermilion ink and transparent PNG export.",
    config: {
      shape: "hanko",
      topText: "",
      bottomText: "",
      centerLine1: "김민수인",
      centerLine2: "",
      centerLine3: "",
      borderStyle: "double",
      inkColor: "#c42b23",
      grunge: 18,
      fontStyle: "mincho",
      dpi: 300,
      rotation: 0,
      hankoDirection: "vertical",
    },
    useCases: [
      "Creating electronic dojang (전자도장) PNGs for Korean contracts",
      "Formatting 3-character names with 인 (印) suffix cleanly",
      "Switching to square Kakuin mode for Korean corporate seals (직인)",
      "Exporting transparent vermilion stamps for HWP and PDF forms",
    ],
    faqCustom: [
      {
        question: "Can I make a square Korean company seal (법인 직인) too?",
        answer:
          "Yes. Switch the shape to Japanese/Square Kakuin to arrange Hangul or Hanja characters in a classic square seal grid.",
      },
      {
        question: "Does the dojang export with a transparent background for contracts?",
        answer:
          "Yes. Every PNG download uses a clean transparent alpha channel ready for PDF and Word contract placement.",
      },
    ],
    relatedSlugs: ["japanese-hanko-maker", "japanese-kakuin-square-seal", "transparent-png-stamp-maker"],
  },
  {
    slug: "spanish-sello-empresa-cif",
    category: "Corporate & Tax",
    coreKeyword: "Spanish Sello Empresa CIF",
    subKeywords: ["sello empresa PNG", "sello NIF CIF online", "cuño digital empresa"],
    h1: "Spanish Sello de Empresa & CIF/NIF Stamp Maker",
    heroLead:
      "Create structured Spanish corporate stamps (sello de empresa) with S.L. / S.A. title, CIF/NIF tax identifier, address, and contact lines.",
    config: {
      shape: "tax-corporate",
      topText: "SOLARIS INGENIERÍA S.L.",
      bottomText: "CIF: B-87492013 • REG. MERCANTIL MADRID",
      centerLine1: "Calle de Alcalá 142, 28009 Madrid",
      centerLine2: "Tel.: +34 91 555 0942",
      centerLine3: "administracion@solaris.example",
      borderStyle: "double",
      inkColor: "#1d4ed8",
      grunge: 12,
      fontStyle: "sans",
      dpi: 300,
      rotation: 0,
    },
    useCases: [
      "Stamping Spanish facturas, albaranes, and presupuestos in PDF",
      "Displaying mandatory NIF/CIF and Registro Mercantil details clearly",
      "Creating digital cuños for Spain and Latin America businesses",
      "Exporting 600 DPI artwork for local rubber-stamp shops",
    ],
    faqCustom: [
      {
        question: "What information is standard on a Spanish sello de empresa?",
        answer:
          "Include the legal name (S.L., S.A., or Autónomo), fiscal address, phone or email, and the CIF/NIF tax identification number.",
      },
      {
        question: "Can I switch the Spanish stamp to a round corporate seal?",
        answer:
          "Yes. Select Circular Seal in the studio if you prefer a round sello with curved lettering.",
      },
    ],
    relatedSlugs: ["brazil-carimbo-cnpj-online", "french-tampon-entreprise-siret", "german-firmenstempel-ust-idnr"],
  },
  {
    slug: "brazil-carimbo-cnpj-online",
    category: "Corporate & Tax",
    coreKeyword: "Brazil Carimbo CNPJ Online",
    subKeywords: ["carimbo CNPJ PNG", "gerador de carimbo digital", "carimbo empresa SVG"],
    h1: "Brazil Carimbo CNPJ Online Generator",
    heroLead:
      "Generate official-style Brazilian corporate CNPJ stamps (Carimbo de CNPJ) with Razão Social, formatted CNPJ number, address, and Inscrição Estadual.",
    config: {
      shape: "tax-corporate",
      topText: "HORIZONTE COMÉRCIO LTDA",
      bottomText: "CNPJ: 42.819.304/0001-75 • IE: 118.402.910.114",
      centerLine1: "Av. Paulista 1842, Conj. 91 — Bela Vista",
      centerLine2: "CEP 01310-200 — São Paulo / SP",
      centerLine3: "Tel.: (11) 3090-4410",
      borderStyle: "double",
      inkColor: "#1b1a18",
      grunge: 10,
      fontStyle: "sans",
      dpi: 300,
      rotation: 0,
    },
    useCases: [
      "Carimbo CNPJ digital for Brazilian contracts, recibos, and notas",
      "Formatting CNPJ, Razão Social, CEP, and Inscrição Estadual neatly",
      "Exporting transparent PNGs for digital PDF signing",
      "Preparing 600 DPI vector artwork for physical automatic stamps",
    ],
    faqCustom: [
      {
        question: "Does the Carimbo CNPJ layout support Brazilian Portuguese accents?",
        answer:
          "Yes. All Portuguese diacritics (Ç, Ã, Õ, É, Ó, Á) render crisply across Serif, Sans, and Monospace fonts.",
      },
      {
        question: "Which ink color is standard for Carimbo CNPJ in Brazil?",
        answer:
          "Archival Black (#1b1a18) and Royal Cobalt (#1d4ed8) are the standard choices for Brazilian corporate CNPJ stamps.",
      },
    ],
    relatedSlugs: ["spanish-sello-empresa-cif", "german-firmenstempel-ust-idnr", "round-company-seal-generator"],
  },
  {
    slug: "shipping-warehouse-box-stamp",
    category: "Office & Workflow",
    coreKeyword: "Shipping & Warehouse Box Stamp",
    subKeywords: ["fragile stamp PNG", "warehouse dispatch seal", "logistics rubber stamp"],
    h1: "Shipping & Warehouse Box Stamp Maker",
    heroLead:
      "Design bold industrial shipping stamps like FRAGILE, DISPATCHED, THIS SIDE UP, and warehouse batch-inspection marks.",
    config: {
      shape: "rectangle",
      topText: "WAREHOUSE DISPATCH • BAY 07",
      bottomText: "HANDLE WITH CARE • KEEP DRY",
      centerLine1: "DISPATCHED",
      centerLine2: "LOT #2026-W49",
      centerLine3: "",
      borderStyle: "single",
      inkColor: "#c42b23",
      grunge: 44,
      fontStyle: "mono",
      dpi: 300,
      rotation: -3,
    },
    useCases: [
      "Packing slips, export carton labels, and freight manifests",
      "Creating rugged distressed industrial graphics for packaging",
      "Tracking lot numbers, warehouse bays, and dispatch dates",
      "Exporting high-contrast vectors for large wooden carton stamps",
    ],
    faqCustom: [
      {
        question: "How do I get a rugged crate-stencil look for shipping stamps?",
        answer:
          "Pair Monospace font with Single Bold borders and set Distressed Ink between 40% and 65%.",
      },
      {
        question: "Can I make a large physical carton stamp from the SVG file?",
        answer:
          "Yes. Vector SVG scales cleanly to 150mm+ wooden rocker stamps without losing sharpness.",
      },
    ],
    relatedSlugs: ["inspection-qc-passed-stamp", "rectangular-date-stamp-online", "distressed-vintage-ink-stamp"],
  },
  {
    slug: "inspection-qc-passed-stamp",
    category: "Office & Workflow",
    coreKeyword: "Inspection QC Passed Stamp",
    subKeywords: ["QC PASSED stamp PNG", "quality control seal", "inspector badge stamp"],
    h1: "Inspection & QC Passed Stamp Generator",
    heroLead:
      "Create clear QC PASSED, INSPECTED, and QA VERIFIED stamps with inspector ID, batch code, and calibration dates for manufacturing and labs.",
    config: {
      shape: "circle",
      topText: "QUALITY CONTROL DEPARTMENT",
      bottomText: "ISO 9001 • INSPECTOR #14",
      centerLine1: "QC PASSED",
      centerLine2: "09 DEC 2026",
      centerLine3: "BATCH A-88",
      borderStyle: "dashed",
      inkColor: "#166534",
      grunge: 18,
      fontStyle: "sans",
      dpi: 300,
      rotation: -2,
    },
    useCases: [
      "Stamping quality assurance certificates and lab test reports",
      "Marking factory inspection sheets with inspector numbers",
      "Creating matching QC PASSED (green) and QC HOLD (red) pairs",
      "Exporting 600 DPI artwork for compact 20mm inspector stamps",
    ],
    faqCustom: [
      {
        question: "Can I create a matching QC FAILED or HOLD stamp?",
        answer:
          "Yes. Change the center text to QC HOLD and switch ink to Cinnabar Red for a coordinated inspection set.",
      },
      {
        question: "Does the circle layout keep inspector numbers legible at small sizes?",
        answer:
          "Yes. Using bold Sans typography and 600 DPI export ensures crisp legibility even when scaled down to 18mm.",
      },
    ],
    relatedSlugs: ["approved-rejected-office-stamp", "shipping-warehouse-box-stamp", "round-company-seal-generator"],
  },
  {
    slug: "custom-logo-rubber-stamp",
    category: "Creative & Retail",
    coreKeyword: "Custom Logo Rubber Stamp",
    subKeywords: ["logo stamp maker PNG", "emblem rubber stamp SVG", "brand seal generator"],
    h1: "Custom Logo Rubber Stamp Maker",
    heroLead:
      "Upload your own PNG or SVG brand logo into a circular or corporate stamp frame, add curved tagline text, and export transparent high-DPI artwork.",
    config: {
      shape: "circle",
      topText: "HANDCRAFTED IN SMALL BATCHES",
      bottomText: "WWW.YOURBRAND.COM",
      centerLine1: "EST. 2026",
      centerLine2: "",
      centerLine3: "",
      borderStyle: "double",
      inkColor: "#1b1a18",
      grunge: 20,
      fontStyle: "serif",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Combining a brand emblem with curved circular company lettering",
      "Creating custom rubber-stamp artwork for bags, hangtags, and boxes",
      "Inspecting how your logo looks inside a double-ring or star seal",
      "Exporting 600 DPI transparent PNGs for print and packaging vendors",
    ],
    faqCustom: [
      {
        question: "What logo file formats can I upload into the stamp center?",
        answer:
          "Upload any transparent PNG, SVG, or WebP emblem directly from your device; it stays local in your browser canvas.",
      },
      {
        question: "What kind of logo works best inside a rubber stamp?",
        answer:
          "High-contrast monochrome or dark-ink logos with bold lines produce the cleanest results on both digital documents and physical ink pads.",
      },
    ],
    relatedSlugs: ["coffee-shop-loyalty-card-stamp", "round-company-seal-generator", "wedding-monogram-wax-seal"],
  },
  {
    slug: "eidas-company-seal-pdf-stamp",
    category: "Corporate & Tax",
    coreKeyword: "EU eIDAS Visual Company Seal PDF Stamp",
    subKeywords: ["European electronic seal artwork PNG", "digital corporate stamp for PDF contracts", "eIDAS visual stamp overlay SVG"],
    h1: "EU eIDAS Visual Company Seal & PDF Stamp Maker",
    heroLead:
      "Design clean European corporate visual seal overlays (with EU VAT ID, Registration Number, and timestamp field) at 600 DPI transparent PNG & SVG to pair with your eIDAS digital signature workflow.",
    config: {
      shape: "circle",
      topText: "NORDIC DIGITAL VENTURES GMBH • EU VAT DE298451203",
      bottomText: "ELECTRONIC CORPORATE SEAL • VERIFIED PDF COPY",
      centerLine1: "E-SEAL",
      centerLine2: "EU · 2026",
      centerLine3: "REG. HRB 248912",
      borderStyle: "double",
      inkColor: "#1d4ed8",
      grunge: 8,
      fontStyle: "sans",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Creating crisp visual seal appearances for Adobe Acrobat, DocuSign, and EU eIDAS QES/AdES signing tools",
      "Displaying legal entity name, EU VAT ID, and commercial registry number clearly on PDF contracts",
      "Exporting true alpha-channel 600 DPI PNGs and vector SVGs with zero white background box",
      "Standardizing cross-border EU B2B vendor onboarding packets and signed PDF invoices",
    ],
    faqCustom: [
      {
        question: "Does this visual seal replace a cryptographic eIDAS Qualified Electronic Seal?",
        answer:
          "No. StampBeam creates the crisp visual seal appearance graphic (PNG/SVG) that you upload into your eIDAS-accredited Qualified Trust Service Provider (QTSP) or PDF signing tool.",
      },
      {
        question: "Can I include my EU VAT ID and commercial register number in the ring?",
        answer:
          "Yes. Enter your legal name, VAT ID (DE/FR/NL/BE/RO/PL), and registry number directly in the curved ring fields.",
      },
    ],
    relatedSlugs: ["german-firmenstempel-ust-idnr", "french-tampon-entreprise-siret", "round-company-seal-generator"],
  },
  {
    slug: "uk-company-seal-limited-maker",
    category: "Corporate & Tax",
    coreKeyword: "UK Limited Company Seal Maker",
    subKeywords: ["UK Ltd common seal PNG", "Companies House CRN seal SVG", "British corporate embosser artwork"],
    h1: "UK Limited (Ltd) Company Seal & CRN Stamp Maker",
    heroLead:
      "Generate traditional British Limited (Ltd) & LLP company seals displaying your exact Companies House name, Company Registration Number (CRN), and 'COMMON SEAL' ring in 600 DPI PNG and vector SVG.",
    config: {
      shape: "circle",
      topText: "THAMES BRIDGE CONSULTING LIMITED",
      bottomText: "COMPANY NO. 14829034 • ENGLAND & WALES",
      centerLine1: "COMMON",
      centerLine2: "SEAL",
      centerLine3: "EST. 2026",
      borderStyle: "double",
      inkColor: "#1b1a18",
      grunge: 10,
      fontStyle: "serif",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Authenticating UK share certificates, board resolutions, and deeds executed under common seal",
      "Preparing vector SVG artwork for British brass embosser presses (40 mm / 50 mm)",
      "Stamping international banking, apostille, and overseas subsidiary incorporation documents",
      "Exporting 600 DPI monochrome transparent PNGs for UK PDF contracts and invoices",
    ],
    faqCustom: [
      {
        question: "What must appear on a UK Limited company common seal?",
        answer:
          "Under Section 45 of the UK Companies Act 2006, a company's common seal must have the exact registered company name engraved in legible characters; adding the Companies House number (CRN) is best practice.",
      },
      {
        question: "Can I send the exported SVG to a UK embosser or rubber stamp maker?",
        answer:
          "Yes. The pure vector SVG scales cleanly to 40 mm pocket presses and 50 mm desk embossers.",
      },
    ],
    relatedSlugs: ["us-llc-corporate-seal", "round-company-seal-generator", "apostille-certified-copy-stamp"],
  },
  {
    slug: "apostille-certified-copy-stamp",
    category: "Professional",
    coreKeyword: "Apostille & Certified True Copy Stamp Maker",
    subKeywords: ["certified true copy rubber stamp PNG", "Hague apostille draft stamp SVG", "legal true copy verification stamp"],
    h1: "Certified True Copy & Legal Verification Stamp Maker",
    heroLead:
      "Create structured CERTIFIED TRUE COPY OF ORIGINAL stamps with date, certifier name, license/solicitor ID, and jurisdiction lines for legal bundles, immigration packets, and notarial drafts.",
    config: {
      shape: "rectangle",
      topText: "CERTIFIED TRUE COPY OF ORIGINAL",
      bottomText: "DATE: 10 DEC 2026 • SIGNATURE / LICENSE NO.",
      centerLine1: "CERTIFIED TRUE COPY",
      centerLine2: "VERIFIED AGAINST ORIGINAL",
      centerLine3: "SOLICITOR / NOTARY REF.",
      borderStyle: "double",
      inkColor: "#1d4ed8",
      grunge: 12,
      fontStyle: "serif",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Formatting crisp CERTIFIED TRUE COPY boxes for law firms, accountants, and licensed certifiers",
      "Preparing bilingual document-certification rubber stamp dies (58×22 mm / 70×25 mm)",
      "Stamping electronic compliance copies and KYC onboarding bundles in transparent cobalt or black ink",
      "Generating clean 600 DPI PNGs and vector SVGs locally with zero client-data upload",
    ],
    faqCustom: [
      {
        question: "Who is authorized to apply a Certified True Copy stamp?",
        answer:
          "Only authorized professionals under local law (notaries, solicitors, CPAs, or commissioners of oaths) may legally certify copies. StampBeam provides graphic artwork only.",
      },
      {
        question: "Can I switch between rectangular and round certified-copy borders?",
        answer:
          "Yes. Switch shape between Rectangular, Oval, and Circle in one click without losing your text.",
      },
    ],
    relatedSlugs: ["notary-public-stamp-template", "lawyer-attorney-seal-generator", "uk-company-seal-limited-maker"],
  },
  {
    slug: "chinese-company-chop-seal-maker",
    category: "Asian Seals",
    coreKeyword: "Chinese Company Chop & Bilingual Trade Seal Maker",
    subKeywords: ["Chinese company chop PNG transparent", "bilingual China company seal generator", "red round chop for export contracts"],
    h1: "Chinese Company Chop (公章) & Bilingual Trade Seal Maker",
    heroLead:
      "Design traditional vermilion-red circular Chinese & bilingual English/Chinese company chop artwork (with center star emblem and 600 DPI alpha PNG/SVG) for export quotations, packing lists, and specimen mockups.",
    config: {
      shape: "circle",
      topText: "SHANGHAI HORIZON TRADING CO., LTD.",
      bottomText: "上海地平线国际贸易有限公司 • 合同专用章",
      centerLine1: "★",
      centerLine2: "CONTRACT SEAL",
      centerLine3: "EXPORT DEPT.",
      borderStyle: "stars",
      inkColor: "#c42b23",
      grunge: 16,
      fontStyle: "mincho",
      dpi: 600,
      rotation: -2,
    },
    useCases: [
      "Adding bilingual company chop graphics to export commercial invoices, proforma quotes, and packing lists",
      "Creating specimen seal layouts for cross-border manufacturing and trading teams",
      "Exporting authentic vermilion-red (#c42b23) transparent PNGs that overlay cleanly over PDF tables",
      "Generating vector SVG layouts for approved physical stamp fabrication",
    ],
    faqCustom: [
      {
        question: "Does StampBeam support Chinese characters and bilingual English/Chinese ring text?",
        answer:
          "Yes. Select Mincho or Gothic font styles to render crisp CJK characters alongside English trade names in the curved outer ring.",
      },
      {
        question: "Does a visual chop replace an official PSB-registered physical company seal?",
        answer:
          "No. Official statutory PRC company chops must be registered with local authorities; StampBeam generates visual graphics for routine quotations, proformas, and approved digital workflows.",
      },
    ],
    relatedSlugs: ["japanese-hanko-maker", "japanese-kakuin-square-seal", "korean-dojang-name-seal"],
  },
  {
    slug: "uscis-certified-translation-stamp",
    category: "Professional",
    coreKeyword: "USCIS Certified Translation Stamp Maker",
    subKeywords: ["USCIS 8 CFR 103.2(b)(3) translator stamp PNG", "certified translation seal for immigration PDF", "ATA translator certification stamp SVG"],
    h1: "USCIS Certified Translation & Immigration Stamp Maker",
    heroLead:
      "Design crisp CERTIFIED TRANSLATION stamps (with Translator Name, Date, Language Pair & 8 CFR 103.2(b)(3) certification block) in 600 DPI transparent PNG & SVG for USCIS green card, visa & birth certificate packets.",
    config: {
      shape: "rectangle",
      topText: "CERTIFIED TRANSLATION • USCIS 8 CFR 103.2(b)(3)",
      bottomText: "COMPLETE & ACCURATE TRANSLATION • DATE & SIGNATURE",
      centerLine1: "CERTIFIED TRANSLATION",
      centerLine2: "COMPETENT TRANSLATOR",
      centerLine3: "REF. ATA / CERT. #2026",
      borderStyle: "double",
      inkColor: "#1d4ed8",
      grunge: 10,
      fontStyle: "serif",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Stamping USCIS Form I-130, I-485, and N-400 foreign birth/marriage certificate translation packets",
      "Formatting crisp transparent cobalt or black certification blocks for independent translators & agencies",
      "Exporting 600 DPI alpha PNGs that sit cleanly beside the translator's signed Certificate of Translation Accuracy",
      "Creating vector SVG layouts for physical self-inking translator office stamps (58×22 mm / 70×25 mm)",
    ],
    faqCustom: [
      {
        question: "What does USCIS require on a Certified Translation?",
        answer:
          "Under 8 CFR 103.2(b)(3), every foreign-language document submitted to USCIS must include a full English translation plus a signed certification stating the translator is competent to translate and that the translation is complete and accurate, with date, name, and address.",
      },
      {
        question: "Does a visual stamp alone replace the signed Certificate of Translation Accuracy?",
        answer:
          "No. Pair this clean visual certification stamp with the translator's full written Certificate of Translation Accuracy and handwritten/digital signature.",
      },
    ],
    relatedSlugs: ["apostille-certified-copy-stamp", "notary-public-stamp-template", "lawyer-attorney-seal-generator"],
  },
  {
    slug: "california-notary-public-stamp-template",
    category: "Professional",
    coreKeyword: "California Notary Public Stamp Template",
    subKeywords: ["California Gov Code 8207 notary seal layout", "CA notary serrated border stamp specimen", "California notary commission PNG SVG"],
    h1: "California Notary Public Stamp & Seal Template (Gov. Code §8207)",
    heroLead:
      "Format California Notary Public specimen & draft seal artwork (Full Commissioned Name, County, Commission Number & Expiration Date) at 600 DPI transparent PNG & vector SVG.",
    config: {
      shape: "rectangle",
      topText: "NOTARY PUBLIC — CALIFORNIA • LOS ANGELES COUNTY",
      bottomText: "MY COMMISSION EXPIRES DEC 31, 2028",
      centerLine1: "ELENA M. VARGAS",
      centerLine2: "COMM. #2489104",
      centerLine3: "STATE OF CALIFORNIA",
      borderStyle: "dashed",
      inkColor: "#1b1a18",
      grunge: 8,
      fontStyle: "serif",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Previewing exact California Secretary of State notary commission text, county, and expiration layout",
      "Checking line wrapping and legibility before ordering from a CA Secretary of State authorized seal vendor",
      "Formatting clear specimen mockups for California real estate, escrow, and loan-signing documentation",
      "Exporting 600 DPI monochrome transparent PNG & pure vector SVG locally with zero cloud upload",
    ],
    faqCustom: [
      {
        question: "What fields are required on a California Notary Public seal?",
        answer:
          "California Government Code §8207 requires the State Seal, 'Notary Public', the notary's exact commissioned name, county of principal place of business, commission number, expiration date, vendor ID, and a serrated/milled rectangular border (≤ 1×2.5 in) or circular border (≤ 2 in).",
      },
      {
        question: "Can StampBeam manufacture a legally valid physical California notary stamp?",
        answer:
          "No. Under California law, official physical notary seals must be manufactured by a California Secretary of State authorized vendor using your official Certificate of Authorization. StampBeam generates specimen/draft artwork only.",
      },
    ],
    relatedSlugs: ["notary-public-stamp-template", "texas-florida-notary-stamp-maker", "apostille-certified-copy-stamp"],
  },
  {
    slug: "texas-florida-notary-stamp-maker",
    category: "Professional",
    coreKeyword: "Texas & Florida Notary Public Stamp Template",
    subKeywords: ["Texas Gov Code 406.013 notary seal", "Florida Stat 117.05 notary stamp layout", "TX FL notary commission specimen SVG"],
    h1: "Texas & Florida Notary Public Stamp Specimen Maker",
    heroLead:
      "Create structured Texas (Gov. Code §406.013) & Florida (Fla. Stat. §117.05) Notary Public seal specimen layouts displaying Commissioned Name, Notary ID #, State & Expiration Date in 600 DPI PNG & SVG.",
    config: {
      shape: "rectangle",
      topText: "NOTARY PUBLIC • STATE OF TEXAS",
      bottomText: "MY COMMISSION EXPIRES 11/30/2029",
      centerLine1: "MARCUS D. REID",
      centerLine2: "NOTARY ID #134892014",
      centerLine3: "STATE OF TEXAS",
      borderStyle: "double",
      inkColor: "#1b1a18",
      grunge: 8,
      fontStyle: "serif",
      dpi: 600,
      rotation: 0,
    },
    useCases: [
      "Formatting Texas Notary Public rectangular (≤ 1×2.5 in) or circular (≤ 2 in) seal layouts with Notary ID #",
      "Formatting Florida Notary Public black-ink rubber stamp layouts with Commission # and Expiration Date",
      "Reviewing exact spelling and commission dates before ordering physical stamps or RON electronic seal art",
      "Exporting 600 DPI monochrome transparent PNG & vector SVG locally in your browser",
    ],
    faqCustom: [
      {
        question: "What must appear on a Texas or Florida Notary Public stamp?",
        answer:
          "Texas requires 'Notary Public, State of Texas', your commissioned name, Notary ID number, and commission expiration date. Florida requires 'Notary Public - State of Florida', your name, commission number, and expiration date in black ink.",
      },
      {
        question: "Does StampBeam grant notary commission or RON authority?",
        answer:
          "No. Only actively commissioned Texas or Florida notaries may lawfully use an official notary seal; StampBeam generates graphic specimen/artwork files only.",
      },
    ],
    relatedSlugs: ["california-notary-public-stamp-template", "notary-public-stamp-template", "us-llc-corporate-seal"],
  },
  {
    slug: "customs-eori-export-clearance-stamp",
    category: "Corporate & Tax",
    coreKeyword: "EU EORI Customs & Export Clearance Stamp Maker",
    subKeywords: ["EORI number commercial invoice stamp PNG", "freight forwarder customs clearance seal SVG", "export packing list & COO stamp"],
    h1: "EU EORI Customs & Export Clearance Stamp Maker",
    heroLead:
      "Create official-style exporter & freight-forwarder stamps displaying your EU/UK EORI Number, VAT ID, Company Name & Port/Warehouse Code at 600 DPI transparent PNG & SVG for Commercial Invoices and Packing Lists.",
    config: {
      shape: "oval",
      topText: "ROTTERDAM MARITIME LOGISTICS B.V.",
      bottomText: "EORI: NL854321987 • EXPORT CLEARANCE",
      centerLine1: "EORI VERIFIED",
      centerLine2: "EXPORT DESK #02",
      centerLine3: "CUSTOMS / COO",
      borderStyle: "double",
      inkColor: "#1d4ed8",
      grunge: 14,
      fontStyle: "sans",
      dpi: 600,
      rotation: -2,
    },
    useCases: [
      "Stamping Commercial Invoices, Export Packing Lists, and Certificates of Origin (COO) with your EORI #",
      "Identifying authorized customs brokers and freight-forwarder dispatch desks on air waybills & bills of lading",
      "Exporting crisp 600 DPI cobalt or black transparent PNGs for digital PDF trade packets",
      "Preparing vector SVG artwork for heavy-duty Trodat/Colop warehouse and export office mounts",
    ],
    faqCustom: [
      {
        question: "What is an EORI number on EU/UK export stamps?",
        answer:
          "An Economic Operators Registration and Identification (EORI) number (e.g., DE..., NL..., GB..., RO...) uniquely identifies businesses importing or exporting goods through EU or UK customs.",
      },
      {
        question: "Can I include both my EORI number and EU VAT ID on one stamp?",
        answer:
          "Yes — switch to Rectangular or Tax-Corporate layout for 4–5 structured lines showing Company Name, EORI, VAT ID, and Port/Warehouse contact.",
      },
    ],
    relatedSlugs: ["oval-business-stamp-maker", "shipping-warehouse-box-stamp", "german-firmenstempel-ust-idnr"],
  },
];

export const STAMP_PRESETS: StampPreset[] = SEEDS.map(buildPreset);

export function getPresetBySlug(slug: string): StampPreset | undefined {
  return STAMP_PRESETS.find((p) => p.slug === slug);
}

export function getRelatedPresets(slugs: string[]): StampPreset[] {
  return slugs
    .map((s) => getPresetBySlug(s))
    .filter((item): item is StampPreset => Boolean(item));
}
