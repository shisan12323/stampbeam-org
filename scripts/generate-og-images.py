#!/usr/bin/env python3
"""
Generate 100% unique 1200x630 Editorial Vermilion & Warm Washi Paper OG images
for StampBeam (stampbeam.org).
"""

import hashlib
import math
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OG_DIR = ROOT / "public" / "og"
STAMPS_DIR = OG_DIR / "stamps"
OG_DIR.mkdir(parents=True, exist_ok=True)
STAMPS_DIR.mkdir(parents=True, exist_ok=True)

W, H = 1200, 630
PAPER = (250, 248, 244)
PAPER_MUTED = (242, 238, 230)
INK = (27, 26, 24)
INK_SOFT = (78, 74, 68)
BORDER = (224, 217, 205)
VERMILION = (196, 43, 35)


def hex_to_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def load_font(size: int, style: str = "serif") -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = {
        "serif": [
            "/System/Library/Fonts/Supplemental/Georgia Bold.ttf",
            "/System/Library/Fonts/Supplemental/Georgia.ttf",
            "/System/Library/Fonts/Supplemental/Baskerville.ttc",
            "/Library/Fonts/Arial Unicode.ttf",
        ],
        "sans": [
            "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
            "/System/Library/Fonts/Supplemental/Arial.ttf",
            "/Library/Fonts/Arial Unicode.ttf",
        ],
        "cjk": [
            "/System/Library/Fonts/Hiragino Sans GB.ttc",
            "/System/Library/Fonts/ヒラギノ明朝 ProN.ttc",
            "/System/Library/Fonts/ヒラギノ角ゴシック W6.ttc",
            "/Library/Fonts/Arial Unicode.ttf",
        ],
    }
    for path in candidates.get(style, candidates["sans"]):
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size=size)
            except Exception:
                continue
    return ImageFont.load_default()


def draw_washi_backdrop(img: Image.Image, accent: tuple[int, int, int], seed: int) -> None:
    draw = ImageDraw.Draw(img)
    # Subtle grid lines
    for x in range(0, W, 40):
        draw.line([(x, 0), (x, H)], fill=(242, 238, 231), width=1)
    for y in range(0, H, 40):
        draw.line([(0, y), (W, y)], fill=(242, 238, 231), width=1)

    # Outer editorial frame
    draw.rectangle([28, 28, W - 28, H - 28], outline=BORDER, width=2)
    draw.rectangle([28, 28, 42, H - 28], fill=accent)

    # Subtle paper fiber speckles unique to each seed
    s = seed * 1103515245 + 12345
    for _ in range(180):
        s = (s * 1664525 + 1013904223) % 4294967296
        px = 50 + (s % (W - 100))
        s = (s * 1664525 + 1013904223) % 4294967296
        py = 50 + (s % (H - 100))
        draw.point((px, py), fill=(215, 208, 196))


def draw_stamp_emblem(
    draw: ImageDraw.ImageDraw,
    cx: int,
    cy: int,
    shape: str,
    color: tuple[int, int, int],
    label: str,
    sublabel: str,
    seed: int,
) -> None:
    font_big = load_font(34, "cjk" if shape in ("hanko", "kakuin") else "serif")
    font_mid = load_font(20, "cjk" if shape in ("hanko", "kakuin") else "sans")
    font_sm = load_font(15, "sans")

    if shape == "circle":
        r_out, r_in = 158, 108
        draw.ellipse([cx - r_out, cy - r_out, cx + r_out, cy + r_out], outline=color, width=7)
        draw.ellipse([cx - r_out + 12, cy - r_out + 12, cx + r_out - 12, cy + r_out - 12], outline=color, width=2)
        draw.ellipse([cx - r_in, cy - r_in, cx + r_in, cy + r_in], outline=color, width=3)
        # Decorative ring dots
        for deg in range(0, 360, 18):
            rad = math.radians(deg)
            dx = cx + int(math.cos(rad) * (r_out - 28))
            dy = cy + int(math.sin(rad) * (r_out - 28))
            draw.ellipse([dx - 2, dy - 2, dx + 2, dy + 2], fill=color)
        draw.text((cx, cy - 14), label[:14], fill=color, font=font_big, anchor="mm")
        draw.text((cx, cy + 26), sublabel[:18], fill=color, font=font_sm, anchor="mm")

    elif shape == "oval":
        rx, ry = 185, 118
        draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], outline=color, width=7)
        draw.ellipse([cx - rx + 12, cy - ry + 12, cx + rx - 12, cy + ry - 12], outline=color, width=2)
        draw.ellipse([cx - rx + 42, cy - ry + 34, cx + rx - 42, cy + ry - 34], outline=color, width=3)
        draw.text((cx, cy - 14), label[:16], fill=color, font=font_big, anchor="mm")
        draw.text((cx, cy + 26), sublabel[:20], fill=color, font=font_sm, anchor="mm")

    elif shape in ("rectangle", "tax-corporate"):
        rw, rh = 340, 200
        x0, y0 = cx - rw // 2, cy - rh // 2
        draw.rounded_rectangle([x0, y0, x0 + rw, y0 + rh], radius=12, outline=color, width=6)
        draw.rounded_rectangle([x0 + 10, y0 + 10, x0 + rw - 10, y0 + rh - 10], radius=8, outline=color, width=2)
        draw.line([(x0 + 20, y0 + 58), (x0 + rw - 20, y0 + 58)], fill=color, width=2)
        draw.line([(x0 + 20, y0 + rh - 54), (x0 + rw - 20, y0 + rh - 54)], fill=color, width=2)
        draw.text((cx, y0 + 34), "STAMPBEAM SEAL", fill=color, font=font_sm, anchor="mm")
        draw.text((cx, cy - 2), label[:16], fill=color, font=font_big, anchor="mm")
        draw.text((cx, y0 + rh - 28), sublabel[:24], fill=color, font=font_sm, anchor="mm")

    elif shape == "hanko":
        r = 148
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], outline=color, width=11)
        draw.ellipse([cx - r + 15, cy - r + 15, cx + r - 15, cy + r - 15], outline=color, width=2)
        chars = list(label[:3])
        f_hanko = load_font(76 if len(chars) <= 2 else 58, "cjk")
        step = 86 if len(chars) <= 2 else 66
        start_y = cy - (len(chars) - 1) * step // 2
        for idx, ch in enumerate(chars):
            draw.text((cx, start_y + idx * step), ch, fill=color, font=f_hanko, anchor="mm")

    elif shape == "kakuin":
        side = 276
        x0, y0 = cx - side // 2, cy - side // 2
        draw.rectangle([x0, y0, x0 + side, y0 + side], outline=color, width=11)
        draw.rectangle([x0 + 14, y0 + 14, x0 + side - 14, y0 + side - 14], outline=color, width=2)
        chars = list(label[:9])
        f_kaku = load_font(54, "cjk")
        cols = 3
        per_col = max(2, math.ceil(len(chars) / cols))
        pad = 36
        cw = (side - pad * 2) / cols
        rh = (side - pad * 2) / per_col
        for idx, ch in enumerate(chars):
            col_r = idx // per_col
            row = idx % per_col
            if col_r >= cols:
                break
            tx = int(x0 + side - pad - cw * (col_r + 0.5))
            ty = int(y0 + pad + rh * (row + 0.5))
            draw.text((tx, ty), ch, fill=color, font=f_kaku, anchor="mm")

    # Deterministic grunge speckles on the stamp
    s = seed * 2654435761 + 997
    for _ in range(160):
        s = (s * 1664525 + 1013904223) % 4294967296
        gx = cx - 170 + (s % 340)
        s = (s * 1664525 + 1013904223) % 4294967296
        gy = cy - 160 + (s % 320)
        draw.ellipse([gx, gy, gx + 2, gy + 2], fill=PAPER)


def wrap_lines(text: str, max_chars: int = 24) -> list[str]:
    words = text.split()
    lines: list[str] = []
    cur = ""
    for w in words:
        cand = f"{cur} {w}".strip()
        if len(cand) <= max_chars or not cur:
            cur = cand
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines[:3]


def render_og_card(
    out_path: Path,
    badge: str,
    title: str,
    subtitle: str,
    shape: str,
    accent_hex: str,
    stamp_label: str,
    stamp_sublabel: str,
    seed: int,
) -> None:
    accent = hex_to_rgb(accent_hex)
    img = Image.new("RGB", (W, H), PAPER)
    draw_washi_backdrop(img, accent, seed)
    draw = ImageDraw.Draw(img)

    # Top brand header
    f_brand = load_font(22, "serif")
    f_badge = load_font(17, "sans")
    f_title = load_font(46, "cjk" if any(ord(c) > 12000 for c in title) else "serif")
    f_sub = load_font(22, "cjk" if any(ord(c) > 12000 for c in subtitle) else "sans")
    f_foot = load_font(17, "sans")

    # Small seal icon top-left
    draw.ellipse([78, 66, 114, 102], outline=VERMILION, width=3)
    draw.text((96, 84), "SB", fill=VERMILION, font=load_font(14, "serif"), anchor="mm")
    draw.text((126, 72), "StampBeam • stampbeam.org", fill=INK, font=f_brand)

    # Badge pill
    draw.rounded_rectangle([78, 134, 78 + max(210, len(badge) * 11 + 36), 172], radius=19, fill=PAPER_MUTED, outline=accent, width=2)
    draw.text((98, 144), badge.upper(), fill=accent, font=f_badge)

    # Headline
    title_lines = wrap_lines(title, 22 if any(ord(c) > 12000 for c in title) else 24)
    y = 204
    for line in title_lines:
        draw.text((78, y), line, fill=INK, font=f_title)
        y += 58

    # Subtitle
    sub_lines = wrap_lines(subtitle, 42)
    y += 12
    for line in sub_lines[:2]:
        draw.text((78, y), line, fill=INK_SOFT, font=f_sub)
        y += 32

    # Footer spec bar
    draw.line([(78, H - 96), (690, H - 96)], fill=BORDER, width=2)
    draw.text((78, H - 78), "300 / 600 DPI Transparent PNG  •  Vector SVG  •  Print PDF", fill=INK_SOFT, font=f_foot)

    # Right side unique stamp illustration
    draw_stamp_emblem(draw, 930, 315, shape, accent, stamp_label, stamp_sublabel, seed)

    img.save(out_path, "PNG", optimize=True)


STANDARD_PAGES = [
    ("home.png", "Online Stamp Studio", "Digital Seals, Hanko & Rubber Stamps", "Browser-local HTML5 Canvas & Vector SVG studio for global seals.", "circle", "#c42b23", "STAMPBEAM", "EST. 2026 • 600 DPI", 101),
    ("pricing.png", "One-Time Credit Packs", "Simple Credits That Never Expire", "Starter $19 • Business $39 • Studio $79 — Zero subscriptions.", "rectangle", "#c42b23", "15–250 CREDITS", "ONE-TIME PACKS", 102),
    ("about.png", "About StampBeam", "Editorial Craft Meets Local Privacy", "28 regional seal templates rendered privately in your browser.", "oval", "#1b1a18", "STAMPBEAM", "CRAFT STUDIO", 103),
    ("contact.png", "Direct Support", "Contact the StampBeam Team", "Template requests, print guidance & order support via email.", "rectangle", "#1d4ed8", "SUPPORT", "support@stampbeam.org", 104),
    ("privacy.png", "Privacy Policy", "Browser-Local Rendering by Default", "Your seal text stays on your device unless saved to cloud.", "circle", "#166534", "PRIVACY", "LOCAL FIRST", 105),
    ("terms.png", "Terms of Service", "Clear Commercial Usage Rights", "Full ownership of exported PNG, SVG, and PDF stamp artwork.", "circle", "#1b1a18", "TERMS", "STAMPBEAM.ORG", 106),
    ("refund-policy.png", "Refund Policy", "7-Day 100% Money-Back Guarantee", "Preview watermarked drafts free; 7-day full refund guarantee.", "rectangle", "#166534", "7-DAY", "MONEY-BACK GUARANTEE", 107),
    ("cookie-policy.png", "Cookie Policy", "Minimal Essential Session Cookies", "Only sb_session authentication and sb_locale language cookies.", "oval", "#6d28d9", "ESSENTIAL", "ZERO AD TRACKING", 108),
    ("locale-de.png", "Deutsch • Firmenstempel", "Firmenstempel & USt-IdNr. Online", "Rundstempel, GmbH-Stempel und transparente PNG/SVG-Exporte.", "tax-corporate", "#1d4ed8", "GMBH STEMPEL", "UST-IDNR DE318", 109),
    ("locale-fr.png", "Français • Tampon SIRET", "Tampon Entreprise & Cachet Officiel", "SAS/SARL, SIRET, RCS et export PNG transparent 600 DPI.", "tax-corporate", "#1d4ed8", "TAMPON SIRET", "RCS PARIS • TVA", 110),
    ("locale-ja.png", "日本語 • 電子印鑑", "電子印鑑・丸印（ハンコ）・角印", "縦書き丸印と3列角印をブラウザで透過PNG・SVG出力。", "hanko", "#c42b23", "佐藤", "電子印鑑", 111),
    ("locale-es.png", "Español • Sello CIF", "Sello de Empresa y Cuño Digital", "Sellos corporativos S.L./S.A. con CIF/NIF en PNG y SVG.", "tax-corporate", "#1d4ed8", "SELLO CIF", "MADRID • ESPAÑA", 112),
    ("locale-pt.png", "Português • Carimbo CNPJ", "Carimbo CNPJ & Selo Digital Online", "Carimbo de CNPJ com Razão Social e PNG transparente 600 DPI.", "tax-corporate", "#1b1a18", "CARIMBO CNPJ", "SÃO PAULO • BR", 113),
]

PRESET_CARDS = [
    ("japanese-hanko-maker", "Asian Seals", "Japanese Hanko Maker", "Vertical & horizontal vermilion maruin digital seals.", "hanko", "#c42b23", "佐藤", "丸印・認印"),
    ("japanese-kakuin-square-seal", "Asian Seals", "Japanese Kakuin Square Seal", "Traditional 3-column right-to-left corporate square seal.", "kakuin", "#c42b23", "株式会社印鑑之印", "会社角印"),
    ("round-company-seal-generator", "Corporate & Tax", "Round Company Seal Generator", "Circular double-ring corporate seals with curved lettering.", "circle", "#1d4ed8", "CORPORATE", "REG. 1408921"),
    ("oval-business-stamp-maker", "Corporate & Tax", "Oval Business Stamp Maker", "Balanced elliptical business stamps for offices & freight.", "oval", "#1d4ed8", "VERIFIED", "CUSTOMS DESK #04"),
    ("rectangular-date-stamp-online", "Office & Workflow", "Rectangular Date Stamp Online", "Bold office date stamps with crisp horizontal dividers.", "rectangle", "#c42b23", "09 DEC 2026", "POSTED & ARCHIVED"),
    ("german-firmenstempel-ust-idnr", "Corporate & Tax", "German Firmenstempel USt-IdNr", "Structured GmbH/UG company stamps with HRB & USt-IdNr.", "tax-corporate", "#1d4ed8", "RHEINWERK", "UST-IDNR DE318"),
    ("french-tampon-entreprise-siret", "Corporate & Tax", "French Tampon Entreprise SIRET", "Compliant SAS/SARL commercial stamps with SIRET & RCS.", "tax-corporate", "#1d4ed8", "ATELIER SAS", "SIRET 892 410 335"),
    ("us-llc-corporate-seal", "Corporate & Tax", "US LLC Corporate Seal Maker", "Classic circular state-of-formation LLC & corporate seals.", "circle", "#1b1a18", "LLC SEAL", "DELAWARE • 2026"),
    ("notary-public-stamp-template", "Professional", "Notary Public Stamp Template", "Clean commission number, county & expiration layouts.", "rectangle", "#1b1a18", "NOTARY PUBLIC", "COMM. #2419804"),
    ("paid-received-rubber-stamp", "Office & Workflow", "Paid & Received Rubber Stamp", "Bold green PAID and red RECEIVED invoice rubber stamps.", "rectangle", "#166534", "PAID IN FULL", "09 DEC 2026"),
    ("approved-rejected-office-stamp", "Office & Workflow", "Approved & Rejected Office Stamp", "Workflow approval & review marks with reviewer initials.", "rectangle", "#166534", "APPROVED", "DEPT 04 • QA"),
    ("confidential-draft-stamp", "Office & Workflow", "Confidential & Draft Stamp", "Restricted circulation & internal draft diagonal stamps.", "rectangle", "#c42b23", "CONFIDENTIAL", "INTERNAL DRAFT"),
    ("architect-engineer-seal-maker", "Professional", "Architect & Engineer Seal Maker", "600 DPI monochrome PE & Licensed Architect CAD seals.", "circle", "#1b1a18", "LICENSED PE", "NO. AR-48219"),
    ("medical-doctor-prescription-stamp", "Professional", "Medical Doctor Clinic Stamp", "Physician name, specialty, NPI & clinic address stamps.", "tax-corporate", "#1d4ed8", "DR. LINDQVIST", "LICENSE #MD-9048"),
    ("lawyer-attorney-seal-generator", "Professional", "Lawyer & Attorney Seal Maker", "Authoritative serif bar seals & certified true copy stamps.", "circle", "#1b1a18", "LEGAL SEAL", "BAR NO. 319402"),
    ("teacher-grading-stamp-maker", "Creative & Retail", "Teacher Grading Stamp Maker", "Encouraging A+ Work & classroom feedback digital stamps.", "circle", "#6d28d9", "A+ WORK!", "STAR STUDENT"),
    ("book-ex-libris-library-stamp", "Creative & Retail", "Book Ex Libris Library Stamp", "Timeless personal bookplate stamps in editorial serif.", "circle", "#1b1a18", "EX LIBRIS", "PRIVATE LIBRARY"),
    ("wedding-monogram-wax-seal", "Creative & Retail", "Wedding Monogram Wax Seal", "Elegant couple monograms for stationery & brass wax seals.", "circle", "#c42b23", "C & J", "SEPT 19 • 2026"),
    ("coffee-shop-loyalty-card-stamp", "Creative & Retail", "Coffee Shop Loyalty Stamp", "Minimalist loyalty card & kraft-bag branding stamps.", "circle", "#1b1a18", "ROASTED", "LOYALTY CARD"),
    ("transparent-png-stamp-maker", "Export Formats", "Transparent PNG Stamp Maker", "True alpha-channel 300 & 600 DPI stamps with zero white box.", "circle", "#c42b23", "ALPHA PNG", "600 DPI CRISP"),
    ("svg-vector-stamp-generator", "Export Formats", "SVG Vector Stamp Generator", "Mathematical curved-text SVG paths for laser engraving.", "circle", "#1b1a18", "VECTOR SVG", "INFINITE SCALE"),
    ("distressed-vintage-ink-stamp", "Export Formats", "Distressed Vintage Ink Stamp", "Adjustable grunge grain & paper-fiber hand-pressed texture.", "oval", "#c42b23", "VINTAGE", "EDITION NO. 19"),
    ("korean-dojang-name-seal", "Asian Seals", "Korean Dojang Name Seal", "Authentic Hangul & Hanja electronic dojang in vermilion.", "hanko", "#c42b23", "김민수", "전자도장"),
    ("spanish-sello-empresa-cif", "Corporate & Tax", "Spanish Sello Empresa CIF", "Structured S.L./S.A. corporate stamps with CIF & NIF.", "tax-corporate", "#1d4ed8", "SOLARIS S.L.", "CIF B-87492013"),
    ("brazil-carimbo-cnpj-online", "Corporate & Tax", "Brazil Carimbo CNPJ Online", "Brazilian CNPJ corporate stamps with Razão Social & IE.", "tax-corporate", "#1b1a18", "HORIZONTE", "CNPJ 42.819.304"),
    ("shipping-warehouse-box-stamp", "Office & Workflow", "Shipping & Warehouse Box Stamp", "Industrial DISPATCHED, FRAGILE & warehouse lot stamps.", "rectangle", "#c42b23", "DISPATCHED", "BAY 07 • LOT W49"),
    ("inspection-qc-passed-stamp", "Office & Workflow", "Inspection QC Passed Stamp", "ISO quality control PASSED & inspector badge seals.", "circle", "#166534", "QC PASSED", "INSPECTOR #14"),
    ("custom-logo-rubber-stamp", "Creative & Retail", "Custom Logo Rubber Stamp", "Upload your PNG/SVG emblem into a curved circular seal.", "circle", "#1b1a18", "YOUR LOGO", "CUSTOM EMBLEM"),
    ("eidas-company-seal-pdf-stamp", "Corporate & Tax", "EU eIDAS Company Seal PDF", "Visual EU corporate seal overlay with VAT ID & registry.", "circle", "#1d4ed8", "EU E-SEAL", "VAT DE298451203"),
    ("uk-company-seal-limited-maker", "Corporate & Tax", "UK Limited Company Seal", "British Ltd common seal with Companies House CRN.", "circle", "#1b1a18", "COMMON SEAL", "UK CRN 14829034"),
    ("apostille-certified-copy-stamp", "Professional", "Certified True Copy Stamp", "Legal true-copy verification & solicitor certification box.", "rectangle", "#1d4ed8", "TRUE COPY", "VERIFIED ORIGINAL"),
    ("chinese-company-chop-seal-maker", "Asian Seals", "Chinese Company Chop Seal", "Bilingual English & Chinese vermilion trade seal PNG/SVG.", "circle", "#c42b23", "TRADE CHOP", "BILINGUAL SEAL"),
    ("uscis-certified-translation-stamp", "Professional", "USCIS Certified Translation", "8 CFR 103.2(b)(3) translator certification stamp PNG/SVG.", "rectangle", "#1d4ed8", "USCIS CERT.", "8 CFR 103.2(b)(3)"),
    ("california-notary-public-stamp-template", "Professional", "California Notary Template", "CA Gov. Code 8207 notary specimen layout in 600 DPI.", "rectangle", "#1b1a18", "CA NOTARY", "COMM. #2489104"),
    ("texas-florida-notary-stamp-maker", "Professional", "Texas & Florida Notary Stamp", "TX §406.013 & FL §117.05 notary seal specimen SVG/PNG.", "rectangle", "#1b1a18", "TX / FL NOTARY", "NOTARY ID #13489"),
    ("customs-eori-export-clearance-stamp", "Corporate & Tax", "EU EORI Export Stamp", "Exporter & freight-forwarder EORI commercial invoice seal.", "oval", "#1d4ed8", "EORI VERIFIED", "EXPORT CLEARANCE"),
]


def main() -> None:
    generated: list[Path] = []
    for filename, badge, title, subtitle, shape, accent, label, sublabel, seed in STANDARD_PAGES:
        out = OG_DIR / filename
        render_og_card(out, badge, title, subtitle, shape, accent, label, sublabel, seed)
        generated.append(out)

    for idx, (slug, cat, title, subtitle, shape, accent, label, sublabel) in enumerate(PRESET_CARDS, start=201):
        out = STAMPS_DIR / f"{slug}.png"
        render_og_card(out, cat, title, subtitle, shape, accent, label, sublabel, idx)
        generated.append(out)

    hashes: dict[str, str] = {}
    for path in generated:
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        if digest in hashes.values():
            raise SystemExit(f"Duplicate SHA-256 detected for {path}")
        hashes[str(path.relative_to(ROOT))] = digest

    print(f"Generated {len(generated)} unique 1200x630 PNG OG images (100% unique SHA-256).")


if __name__ == "__main__":
    main()
