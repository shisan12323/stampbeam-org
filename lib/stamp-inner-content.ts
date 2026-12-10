import type { StampPreset } from "@/lib/stamp-presets";

export interface InnerSpecMetric {
  label: string;
  value: string;
}

export interface InnerVisualItem {
  src: string;
  title: string;
  caption: string;
  alt: string;
}

export interface InnerStepItem {
  num: string;
  title: string;
  detail: string;
}

export interface InnerPersonaCase {
  role: string;
  badge: string;
  scenario: string;
  outcome: string;
  takeaway: string;
}

export interface InnerReviewItem {
  author: string;
  role: string;
  context: string;
  quote: string;
}

export interface StampRichInnerContent {
  layoutVariant: 0 | 1 | 2 | 3 | 4;
  trustBadges: [string, string, string, string];
  whyHeading: string;
  whyLead: string;
  whyParagraphs: [string, string];
  specTitle: string;
  specMetrics: [InnerSpecMetric, InnerSpecMetric, InnerSpecMetric, InnerSpecMetric];
  visualsHeading: string;
  visualsIntro: string;
  visuals: [InnerVisualItem, InnerVisualItem, InnerVisualItem];
  stepsHeading: string;
  steps: [InnerStepItem, InnerStepItem, InnerStepItem];
  capabilitiesHeading: string;
  capabilities: [string, string, string, string, string, string];
  scopeHeading: string;
  inScopeTitle: string;
  inScope: [string, string, string, string];
  outScopeTitle: string;
  outScope: [string, string, string, string];
  personasHeading: string;
  personas: [InnerPersonaCase, InnerPersonaCase, InnerPersonaCase];
  reviewsHeading: string;
  reviews: [InnerReviewItem, InnerReviewItem, InnerReviewItem];
  pricingHeading: string;
  pricingSub: string;
  faqHeading: string;
  faqs: Array<{ question: string; answer: string }>;
  noticeHeading: string;
  noticeBody: string;
}

const CATEGORY_PROFILES: Record<
  StampPreset["category"],
  {
    scenePhrase: string;
    personas: [InnerPersonaCase, InnerPersonaCase, InnerPersonaCase];
    reviews: [InnerReviewItem, InnerReviewItem, InnerReviewItem];
    boundaries: [string, string, string, string];
  }
> = {
  "Asian Seals": {
    scenePhrase: "Japanese & East Asian Contract Workflows",
    personas: [
      {
        role: "Tokyo Operations Manager",
        badge: "Billing & Estimates",
        scenario: "Prepares monthly PDF quotations (見積書) and invoices requiring a vermilion company square seal without printing and rescanning every page.",
        outcome: "Exports a 600 DPI alpha-channel Kakuin PNG once and drops it directly onto PDF billing decks in Adobe Acrobat and Google Docs.",
        takeaway: "Eliminates scanner skew and gray background boxes on client-facing paperwork.",
      },
      {
        role: "Remote Freelance Consultant in Osaka",
        badge: "Personal Mitome-in",
        scenario: "Signs weekly time sheets, NDAs, and delivery confirmation slips from a smartphone while traveling between client offices.",
        outcome: "Generates a vertical 10.5mm-proportion vermilion Hanko directly in mobile Safari and saves the reusable setup in Cloud Library.",
        takeaway: "Keeps personal seal proportions faithful to physical wood-carved impressions.",
      },
      {
        role: "Cross-Border Trade Coordinator",
        badge: "Bilingual Documentation",
        scenario: "Stamps purchase orders and inspection logs shared between Japan headquarters and overseas logistics partners.",
        outcome: "Maintains clean Mincho and Gothic vector SVG variants ready for both digital PDF overlays and local rubber-die engraving.",
        takeaway: "One editable source file covers digital signing and physical stamp fabrication.",
      },
    ],
    reviews: [
      {
        author: "Kenji T.",
        role: "Finance Lead, Shibuya SaaS Team",
        context: "Monthly PDF invoices & Kakuin",
        quote: "Old hanko sites forced low-res GIFs with ugly white boxes. StampBeam gave us a clean 600 DPI transparent Kakuin in two minutes.",
      },
      {
        author: "Haruka M.",
        role: "Independent Translator",
        context: "Vertical Mitome-in for PDF estimates",
        quote: "The vertical Mincho spacing and subtle vermilion ink grain look indistinguishable from a fresh Shachihata press on our PDF contracts.",
      },
      {
        author: "Daniel S.",
        role: "Supply Chain Coordinator",
        context: "Vector SVG for local stamp engraver",
        quote: "We used AI Smart Mode to build our bilingual branch seal, tweaked the outer border in Classic Mode, and sent the SVG straight to the print shop.",
      },
    ],
    boundaries: [
      "Does not replace government-registered physical Jitsu-in (実印) seals required at municipal offices or real-estate closings.",
      "Does not issue cryptographic PKI digital certificates (such as eIDAS QES or Adobe Approved Trust List timestamps).",
      "Physical wooden or resin stamp mounting must be ordered separately from a local engraver using the exported vector SVG.",
      "Complex hand-carved Tensho calligraphy ligatures outside standard Unicode glyphs should be uploaded as a custom SVG emblem.",
    ],
  },
  "Corporate & Tax": {
    scenePhrase: "European & North American Corporate Billing",
    personas: [
      {
        role: "German GmbH Managing Director",
        badge: "USt-IdNr & HRB Compliance",
        scenario: "Needs a crisp corporate address stamp carrying full legal street address, HRB registry number, and USt-IdNr for outgoing PDF commercial letters.",
        outcome: "Types the company details into AI Smart Mode, verifies line balance in Classic Mode, and exports both transparent PNG and Trodat-ready SVG.",
        takeaway: "Ensures consistent statutory company imprint across digital and printed correspondence.",
      },
      {
        role: "French SARL Accounting Administrator",
        badge: "SIRET & RCS Stamping",
        scenario: "Stamps supplier receipts, delivery slips (bons de livraison), and certified copies with the required SIRET and RCS Paris registration block.",
        outcome: "Builds a clean multi-line corporate imprint in cobalt blue ink with optional subtle rubber-pad texture.",
        takeaway: "Cuts recurring administrative formatting time across multi-entity accounting desks.",
      },
      {
        role: "US LLC Founder & Operations Lead",
        badge: "Corporate Seal & Resolution",
        scenario: "Prepares banking resolutions, operating agreements, and share certificates requiring a classic circular double-ring corporate seal.",
        outcome: "Exports a sharp 600 DPI archival-black and navy seal that scales cleanly on Letter and A4 legal PDFs.",
        takeaway: "Zero subscription fees — pay once with credit packs only when high-DPI exports are needed.",
      },
    ],
    reviews: [
      {
        author: "Lukas W.",
        role: "Operations Director, Berlin GmbH",
        context: "Firmenstempel with USt-IdNr",
        quote: "Every legacy German stamp builder felt stuck in 2008. Here we pasted our GmbH details, switched to Classic Mode to adjust kerning, and downloaded an engraving-ready SVG.",
      },
      {
        author: "Camille D.",
        role: "Office Manager, Lyon",
        context: "Tampon Entreprise SIRET",
        quote: "Transparent PNG output drops onto our PDF delivery notes cleanly without covering table borders. Saving the template to our cloud library makes address updates trivial.",
      },
      {
        author: "Rachel H.",
        role: "Paralegal, Austin TX",
        context: "LLC Circular Corporate Seal",
        quote: "Having both AI Smart Mode for quick drafts and Classic Manual Mode for exact ring geometry is the cleanest workflow our legal desk has used.",
      },
    ],
    boundaries: [
      "Provides visual graphic seals and engraving vector art; does not register your business entity or tax ID with government authorities.",
      "Notary commissions must verify state-specific border and dimension statutes before ordering a physical embosser or ink stamp.",
      "Does not embed cryptographic PDF signing certificates; pair the exported transparent PNG with your standard e-signature platform.",
      "Multi-color gradient artwork is converted cleanly into crisp single-ink stamp geometry for authentic print reproduction.",
    ],
  },
  "Office & Workflow": {
    scenePhrase: "Accounts Payable, Logistics & Document Control",
    personas: [
      {
        role: "Accounts Payable Specialist",
        badge: "Invoice Status Control",
        scenario: "Marks dozens of incoming vendor PDFs as PAID, RECEIVED, or APPROVED with exact settlement dates before archiving.",
        outcome: "Customizes rectangular date stamps with crisp monospace dates and angled ink rotation for unmistakable visual audit trails.",
        takeaway: "Keeps accounting folders scannable at a glance without printing paper copies.",
      },
      {
        role: "Quality Assurance & Warehouse Supervisor",
        badge: "QC Passed & Dispatch",
        scenario: "Needs high-contrast QC PASSED and shipping box inspection stamps for batch inspection PDFs and thermal carton labels.",
        outcome: "Generates crisp emerald-green and archival-black 600 DPI PNG and print PDF sheets calibrated for thermal and laser printers.",
        takeaway: "Standardizes floor inspection documentation across multiple warehouse shifts.",
      },
      {
        role: "Legal & Compliance Coordinator",
        badge: "Confidential & Controlled Copy",
        scenario: "Applies diagonal CONFIDENTIAL and DRAFT stamps across contract review packs circulated to external counsel.",
        outcome: "Exports transparent alpha-channel stamps with subtle distressed ink so underlying clauses stay 100% readable.",
        takeaway: "Prevents accidental distribution of unsigned review drafts.",
      },
    ],
    reviews: [
      {
        author: "Marcus B.",
        role: "AP Controller, Manufacturing",
        context: "PAID & RECEIVED date stamps",
        quote: "Updating the monospace date takes two seconds and the transparent PNG drops cleanly onto vendor PDFs in macOS PDF readers and Acrobat.",
      },
      {
        author: "Sofia R.",
        role: "QA Lead, Food Packaging",
        context: "QC Passed inspection stamp",
        quote: "We exported the vector SVG to engrave physical self-inking stamps for the packing line and kept the PNG for digital batch sheets.",
      },
      {
        author: "Hannah K.",
        role: "Compliance Analyst",
        context: "CONFIDENTIAL contract stamp",
        quote: "Clean alpha transparency means text beneath the stamp stays legible even when printed in grayscale.",
      },
    ],
    boundaries: [
      "Does not automatically batch-apply stamps across 500 PDF files server-side; download the transparent PNG/SVG and place it in your PDF editor.",
      "Date stamps reflect the exact date you enter in the studio and do not act as a legally binding RFC 3161 trusted timestamp.",
      "Physical self-inking Trodat/Colop hardware is not shipped; use the SVG file with any local rubber-stamp manufacturer.",
      "For strict document immutability, flatten the stamped PDF inside your document management system after placement.",
    ],
  },
  Professional: {
    scenePhrase: "Licensed Architecture, Engineering, Medical & Legal Practices",
    personas: [
      {
        role: "Licensed Structural Engineer",
        badge: "Drawing & Permit Seals",
        scenario: "Prepares CAD title-block seals and specification cover stamps requiring clean concentric rings and exact license numbering.",
        outcome: "Builds a crisp double-ring SVG seal that imports cleanly into AutoCAD, Revit, Bluebeam, and Acrobat without jagged raster edges.",
        takeaway: "Vector SVG paths stay razor sharp on full A1/Arch-D blueprint plots.",
      },
      {
        role: "Clinic Practice Administrator",
        badge: "Physician & Clinic Stamps",
        scenario: "Standardizes practitioner name, specialty, and clinic registration stamps for referral forms and medical correspondence.",
        outcome: "Designs a legible rectangular stamp in royal cobalt ink and saves each physician's layout in the team cloud library.",
        takeaway: "Onboards new clinicians in minutes with uniform clinic formatting.",
      },
      {
        role: "Independent Attorney & Notary",
        badge: "Certified True Copy",
        scenario: "Needs clean, sober circular and rectangular certification stamps for digital exhibit packets and client bundles.",
        outcome: "Uses Classic Manual Mode to control outer/inner ring balance and exports 600 DPI archival-black PNG and PDF assets.",
        takeaway: "Produces courtroom-clean typography without hiring a graphic designer.",
      },
    ],
    reviews: [
      {
        author: "David L., PE",
        role: "Civil Engineering Consultant",
        context: "CAD & Bluebeam vector seal",
        quote: "Bluebeam and Acrobat handle the exported SVG cleanly with zero fuzzy pixels on 24x36 construction sheets.",
      },
      {
        author: "Dr. Elena P.",
        role: "Outpatient Clinic Director",
        context: "Physician clinic stamp",
        quote: "Having a dedicated preset for medical registration lines saved us from fighting generic design software.",
      },
      {
        author: "Thomas G.",
        role: "Solicitor, Manchester",
        context: "Certified copy legal stamp",
        quote: "Simple, fast, and runs locally in the browser so client names never get sent to unknown design servers.",
      },
    ],
    boundaries: [
      "Always verify your state licensing board, bar association, or medical council rules on exact diameter and mandatory wording before use.",
      "Does not validate professional license numbers against state or national regulatory registries.",
      "Electronic permit submittals that require third-party digital-signature certificates must be signed with an accredited CA after visual stamping.",
      "Custom heraldic crests should be prepared as clean single-color SVG/PNG files before uploading into the center emblem slot.",
    ],
  },
  "Creative & Retail": {
    scenePhrase: "Boutique Packaging, Coffee Roasters, Libraries & Invitations",
    personas: [
      {
        role: "Specialty Coffee Shop Owner",
        badge: "Loyalty Cards & Kraft Bags",
        scenario: "Needs a charming circular roast-date stamp and miniature loyalty-card icon ready for both digital menus and physical rubber stamping.",
        outcome: "Uploads the shop's minimal SVG emblem into the center ring, adds warm vintage ink grain, and exports a 600 DPI engraving SVG.",
        takeaway: "Saves hundreds in custom packaging print runs by stamping kraft bags in-house.",
      },
      {
        role: "Independent Bookbinder & Collector",
        badge: "Ex Libris Bookplates",
        scenario: "Creates bespoke personal library stamps with classic serif lettering and fine star-border framing for hardcover flyleaves.",
        outcome: "Toggles distressed ink to test paper absorption look on screen before exporting a clean black vector file for rubber engraving.",
        takeaway: "Brings traditional bookplate typography into a 2-minute browser workflow.",
      },
      {
        role: "Wedding Stationery Designer",
        badge: "Monogram & Wax Seal Art",
        scenario: "Drafts custom couple monograms and event-date circular seals for invitations, menus, and brass wax-stamp engraving.",
        outcome: "Iterates typography live with clients in AI Smart Mode and delivers crisp vector SVGs to brass die makers.",
        takeaway: "Turns client wording revisions into instant visual drafts.",
      },
    ],
    reviews: [
      {
        author: "Claire V.",
        role: "Founder, Roastery & Cafe",
        context: "Kraft bag & loyalty stamp",
        quote: "Uploading our tiny bean icon into the center of a distressed circular stamp worked on the first try. Our local engraver accepted the SVG immediately.",
      },
      {
        author: "Owen M.",
        role: "Rare Book Collector",
        context: "Ex Libris library seal",
        quote: "The editorial serif spacing and star border look like a nineteenth-century press plate rather than a cheap clip-art generator.",
      },
      {
        author: "Mei L.",
        role: "Stationery Studio",
        context: "Wedding monogram SVG",
        quote: "Being able to flip between AI layout suggestions and manual rotation/distress sliders cuts our proofing cycle in half.",
      },
    ],
    boundaries: [
      "Best suited for bold single-ink rubber stamps, wax dies, and digital overlays; does not produce full-color photographic stickers.",
      "Very thin hairline strokes (<0.5pt) in uploaded custom logos may lose detail when physically engraved onto soft rubber.",
      "Does not manufacture or mail physical brass wax seals or wood-mounted rubber stamps.",
      "For multi-ink foil stamping, export the clean vector SVG and assign foil color separations in Illustrator or Affinity.",
    ],
  },
  "Export Formats": {
    scenePhrase: "Cross-Platform Vector, Print & Digital Signing Pipelines",
    personas: [
      {
        role: "Print Shop Prepress Technician",
        badge: "Laser Engraving Ready",
        scenario: "Receives blurry client JPEGs of company stamps that cannot be sent directly to a CO2 laser rubber engraver.",
        outcome: "Rebuilds the exact seal mathematically inside StampBeam and exports pure vector SVG paths with crisp contrast.",
        takeaway: "Eliminates manual Illustrator tracing on routine corporate reorders.",
      },
      {
        role: "Remote HR & Operations Lead",
        badge: "Word, Docs & Acrobat Signing",
        scenario: "Needs a crystal-clear transparent PNG seal that looks sharp on Retina displays and printed PDF employment letters.",
        outcome: "Exports 600 DPI alpha-transparent PNGs that drop cleanly into Microsoft Word, Google Docs, and Adobe Acrobat.",
        takeaway: "Zero white halo boxes around curved borders or lettering.",
      },
      {
        role: "Freelance Brand Designer",
        badge: "Client Deliverable Packs",
        scenario: "Delivers matching distressed badge marks and crisp vector seals as part of small-business identity handoffs.",
        outcome: "Exports transparent PNG, editable SVG, and centered Print PDF sheets from a single browser session.",
        takeaway: "Delivers consistent stamp artwork across web, PDF, and print vendors.",
      },
    ],
    reviews: [
      {
        author: "Martin K.",
        role: "Prepress Operator, Munich",
        context: "SVG output for CO2 rubber laser",
        quote: "Clean vector paths without messy auto-trace nodes. Cuts straight on our Trodat laser bed.",
      },
      {
        author: "Priya N.",
        role: "People Operations Lead",
        context: "600 DPI transparent PNG for Word/PDF",
        quote: "Finally a stamp maker where transparency actually works cleanly over colored table headers in PDF contracts.",
      },
      {
        author: "Alex C.",
        role: "Brand Designer",
        context: "Distressed vintage ink texture",
        quote: "The procedural ink-grain slider gives authentic rubber-pad character without making the underlying text unreadable.",
      },
    ],
    boundaries: [
      "Raster PNG exports are fixed at 150, 300, or 600 DPI; choose SVG whenever you need infinite scaling for large signage or laser engraving.",
      "PDF exports center the seal at print resolution on a clean sheet; use your PDF editor to position the transparent PNG onto existing multi-page contracts.",
      "Custom fonts installed only on your desktop OS are not uploaded; choose from our curated Serif, Sans, Mincho, Gothic, and Monospace stamp faces.",
      "Browser-local rendering protects your business text, while optional Cloud Library archival requires signing in.",
    ],
  },
};

export function getStampRichContent(preset: StampPreset, index: number): StampRichInnerContent {
  const kw = preset.coreKeyword;
  const sub1 = preset.subKeywords[0] || "transparent PNG stamp";
  const sub2 = preset.subKeywords[1] || "vector SVG seal";
  const sub3 = preset.subKeywords[2] || "print-ready PDF stamp";
  const profile = CATEGORY_PROFILES[preset.category];
  const layoutVariant = (index % 5) as 0 | 1 | 2 | 3 | 4;
  const shapeLabel =
    preset.config.shape === "kakuin"
      ? "Square 3×3 Grid (Kakuin)"
      : preset.config.shape === "hanko"
        ? `Round Hanko (${preset.config.hankoDirection === "horizontal" ? "Horizontal" : "Vertical"})`
        : preset.config.shape === "tax-corporate"
          ? "Corporate Tax Frame"
          : preset.config.shape === "rectangle"
            ? "Rectangular Office / Date"
            : preset.config.shape === "oval"
              ? "Classic Oval Ring"
              : "Circular Double-Ring Seal";

  const extraFaqs = [
    {
      question: `Can I use AI Smart Mode and still edit every detail of my ${kw} manually?`,
      answer: `Yes. Start in the AI Smart Mode tab by describing your company name, tax ID, or uploading a photo of an existing paper seal to match ink tone and proportions. Once generated, switch directly to the Classic Manual Mode tab to fine-tune curved lettering, border style, ink distress, rotation, and center emblem.`,
    },
    {
      question: `What resolution should I pick when exporting my ${kw} for digital PDFs vs. physical rubber stamps?`,
      answer: `Choose 300 DPI transparent PNG for standard Word documents, Google Docs, and email PDFs. Choose 600 DPI PNG or mathematical Vector SVG when sending artwork to a laser engraver or printing crisp high-magnification legal and architectural sheets.`,
    },
  ];

  const allFaqs = [...preset.faqs, ...extraFaqs].slice(0, 6);

  return {
    layoutVariant,
    trustBadges: [
      "100% Browser-Local Canvas & SVG",
      "True Alpha Transparency (Zero White Box)",
      "AI Smart Mode + Classic Manual Controls",
      "One-Time Credit Packs (No Subscription)",
    ],
    whyHeading: `Why Teams Choose Our ${kw} Over Legacy Stamp Builders`,
    whyLead: `Older web stamp tools force cramped tables, pixelated 72 DPI exports, and opaque white boxes that obscure contract lines. StampBeam renders your ${kw} with mathematical vector precision directly inside your browser.`,
    whyParagraphs: [
      `When you prepare formal paperwork for ${profile.scenePhrase.toLowerCase()}, every millimeter of ring balance, font weight, and alpha transparency matters. Our dedicated ${kw} preset loads pre-calibrated proportions, authentic ink tones, and clean kerning so you go from blank screen to verified ${sub1} output in under a minute.`,
      `Because both the HTML5 Canvas engine and SVG generator execute locally on your device, company names, registration numbers, and internal approval dates stay private during editing. Use AI Smart Mode to draft from a plain-language prompt or reference photo, then switch to Classic Manual Mode for exact typographical control.`,
    ],
    specTitle: `${kw} Technical Specification`,
    specMetrics: [
      { label: "Preset Geometry", value: shapeLabel },
      { label: "Max Raster Resolution", value: "600 DPI Alpha PNG" },
      { label: "Vector & Print", value: "Pure SVG + pdf-lib PDF" },
      { label: "Default Ink Profile", value: `${preset.config.inkColor.toUpperCase()} · ${preset.config.fontStyle}` },
    ],
    visualsHeading: `${kw} Visual Examples & Output Specifications`,
    visualsIntro: `Inspect how this ${kw} preset renders across transparent contract overlays, legacy scan comparisons, and physical rubber-engraving print sheets.`,
    visuals: [
      {
        src: `/img-sb/${preset.slug}/specimen.webp`,
        title: `${kw} 600 DPI Specimen`,
        caption: `Real-scale ${shapeLabel} layout with calibrated border weight and authentic ${preset.config.inkColor.toUpperCase()} ink tone.`,
        alt: `${kw} 600 DPI stamp specimen on warm archival paper`,
      },
      {
        src: `/img-sb/${preset.slug}/workflow.webp`,
        title: `Legacy Paper Scan vs. ${sub1}`,
        caption: `Side-by-side proof showing how true alpha transparency sits cleanly over PDF lines without obscuring text.`,
        alt: `Comparison between blurry paper scan and crisp ${kw} transparent PNG overlay`,
      },
      {
        src: `/img-sb/${preset.slug}/printsheet.webp`,
        title: `${sub2} Engraving & Placement Spec`,
        caption: `Recommended millimeter mounting size, 300/600 DPI export settings, and document placement checklist.`,
        alt: `${kw} millimeter sizing and 600 DPI engraving specification sheet`,
      },
    ],
    stepsHeading: `How to Create a ${kw} in 3 Fast Steps`,
    steps: [
      {
        num: "01",
        title: `Draft via AI Smart Mode or Load ${kw} Preset`,
        detail: `Describe your company name, tax ID, or wording in the AI Smart Mode tab (or upload an old stamp photo to match ink color), or jump straight into Classic Manual Mode where the ${kw} geometry is already pre-loaded.`,
      },
      {
        num: "02",
        title: `Customize Typography, Ink Texture & Center Emblem`,
        detail: `Adjust top/bottom curved text, switch between double-ring, stars, or single borders, dial in subtle rubber-pad ink distress, and optionally drop in a PNG/SVG logo emblem with live 640px rendering.`,
      },
      {
        num: "03",
        title: `Export ${sub1}, ${sub2}, or Archive to Cloud`,
        detail: `Download an instant transparent PNG for immediate signing, or use 1 credit from a one-time pack to export 300/600 DPI Pro PNG, engraving-ready Vector SVG, print PDF, and save editable copies to your Cloud Library.`,
      },
    ],
    capabilitiesHeading: `What You Can Customize & Export with ${sub1}`,
    capabilities: [
      `Render crisp ${kw} layouts with curved circular/oval text, rectangular frames, or 3×3 Kakuin character grids.`,
      `Export true alpha-channel ${sub1} files that overlay cleanly onto PDF contracts, Word docs, and Google Docs.`,
      `Generate pure mathematical ${sub2} files suitable for CO2 laser rubber engraving and brass wax-seal dies.`,
      `Apply deterministic distressed ink texture and subtle hand-pressed rotation (-15° to +15°) for authentic paper realism.`,
      `Upload a monochrome or transparent PNG/SVG company emblem directly into the center ring of your ${kw}.`,
      `Archive editable JSON + PNG configurations in your D1/R2 Cloud Library for fast quarterly date or address updates.`,
    ],
    scopeHeading: `In Scope vs. Honest Boundaries for ${sub3}`,
    inScopeTitle: `Included in This ${kw} Studio`,
    inScope: [
      `Instant live Canvas & SVG rendering with pre-configured ${preset.category} proportions.`,
      `Dual AI Smart Mode (plain-language & photo color matching) + Classic Manual Mode precision sliders.`,
      `Transparent 300/600 DPI PNG, pure Vector SVG, and centered Print-Ready PDF downloads.`,
      `One-time credit packs that never expire — zero forced monthly subscriptions.`,
    ],
    outScopeTitle: `Honest Scope & When You Need Something Else`,
    outScope: profile.boundaries,
    personasHeading: `Who Uses ${profile.scenePhrase} Every Day`,
    personas: profile.personas,
    reviewsHeading: `What Practitioners Say About Our ${kw}`,
    reviews: profile.reviews,
    pricingHeading: `One-Time Credit Packs for ${sub2} — No Recurring Fees`,
    pricingSub: `Design and test your ${kw} for free in the browser. Buy a one-time credit pack only when you need 300/600 DPI Pro PNG, Vector SVG, or Print PDF exports — credits never expire.`,
    faqHeading: `${kw} — Frequently Asked Questions`,
    faqs: allFaqs,
    noticeHeading: `Privacy & Legal Compliance Notice`,
    noticeBody: `StampBeam is an independent online design tool. Canvas and SVG rendering run locally in your browser; optional AI Smart Mode sends only your prompt text (not full PDFs). Visual stamp graphics do not replace government-registered physical Jitsu-in seals, notary commission filings, or cryptographic PKI digital signatures.`,
  };
}
