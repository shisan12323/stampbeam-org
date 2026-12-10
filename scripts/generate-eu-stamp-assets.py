#!/usr/bin/env python3
"""
Generate 40 unique high-resolution native EU & Nordic stamp assets for StampBeam:
- 10 unique 1200x630 PNG OG images: public/og/eu/<locale>-<slug>.png
- 30 unique 1200x750 WebP walkthrough visuals: public/img-eu/<locale>-<slug>/{specimen,compliance,printsheet}.webp
- Plus 7 new locale homepage 1200x630 PNG OG images: public/og/locale-{pl,nl,it,sv,nb,da,fi}.png

Uses /System/Library/Fonts/Supplemental/Arial Unicode.ttf for full Latin diacritics
(Polish ąęćłńóśźż, Nordic åäöøæ, German äöüß, French/Spanish/Italian accents).
"""

import hashlib
import math
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OG_EU_DIR = ROOT / "public" / "og" / "eu"
OG_DIR = ROOT / "public" / "og"
IMG_EU_DIR = ROOT / "public" / "img-eu"

OG_EU_DIR.mkdir(parents=True, exist_ok=True)
OG_DIR.mkdir(parents=True, exist_ok=True)
IMG_EU_DIR.mkdir(parents=True, exist_ok=True)

UNICODE_FONT_PATHS = [
    "/System/Library/Fonts/Supplemental/Arial Unicode.ttf",
    "/Library/Fonts/Arial Unicode.ttf",
]


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for path in UNICODE_FONT_PATHS:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size=size)
            except Exception:
                continue
    return ImageFont.load_default()


def hex_to_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.ImageFont, max_w: int, max_lines: int = 3) -> list[str]:
    words = text.split()
    lines: list[str] = []
    cur = ""
    for w in words:
        cand = f"{cur} {w}".strip()
        bbox = draw.textbbox((0, 0), cand, font=font)
        if (bbox[2] - bbox[0]) <= max_w or not cur:
            cur = cand
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines[:max_lines]


def add_speckles(draw: ImageDraw.ImageDraw, box: tuple[int, int, int, int], color: tuple[int, int, int], seed: int, count: int) -> None:
    x0, y0, x1, y1 = box
    w = max(1, x1 - x0)
    h = max(1, y1 - y0)
    s = (seed * 2654435761 + 1013904223) % 4294967296
    for _ in range(count):
        s = (s * 1664525 + 1013904223) % 4294967296
        px = x0 + (s % w)
        s = (s * 1664525 + 1013904223) % 4294967296
        py = y0 + (s % h)
        draw.rectangle([px, py, px + 1, py + 1], fill=color)


def draw_rect_stamp(
    draw: ImageDraw.ImageDraw,
    cx: int,
    cy: int,
    rw: int,
    rh: int,
    ink: tuple[int, int, int],
    paper: tuple[int, int, int],
    lines: list[str],
    seed: int,
) -> None:
    x0, y0 = cx - rw // 2, cy - rh // 2
    x1, y1 = x0 + rw, y0 + rh
    draw.rounded_rectangle([x0, y0, x1, y1], radius=12, outline=ink, width=6)
    draw.rounded_rectangle([x0 + 10, y0 + 10, x1 - 10, y1 - 10], radius=8, outline=ink, width=2)

    f_top = load_font(22)
    f_mid = load_font(17)
    f_bot = load_font(15)

    draw.line([(x0 + 22, y0 + 54), (x1 - 22, y0 + 54)], fill=ink, width=2)
    draw.line([(x0 + 22, y1 - 48), (x1 - 22, y1 - 48)], fill=ink, width=2)

    if len(lines) >= 1:
        draw.text((cx, y0 + 32), lines[0], fill=ink, font=f_top, anchor="mm")
    if len(lines) >= 2:
        draw.text((cx, cy - 12), lines[1], fill=ink, font=f_mid, anchor="mm")
    if len(lines) >= 3:
        draw.text((cx, cy + 18), lines[2], fill=ink, font=f_mid, anchor="mm")
    if len(lines) >= 4:
        draw.text((cx, y1 - 25), lines[3], fill=ink, font=f_bot, anchor="mm")

    add_speckles(draw, (x0, y0, x1, y1), paper, seed, 240)


def fit_font(draw: ImageDraw.ImageDraw, text: str, max_width: int, max_size: int, min_size: int = 9) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for sz in range(max_size, min_size - 1, -1):
        f = load_font(sz)
        bbox = draw.textbbox((0, 0), text, font=f)
        if (bbox[2] - bbox[0]) <= max_width:
            return f
    return load_font(min_size)


def draw_round_seal(
    draw: ImageDraw.ImageDraw,
    cx: int,
    cy: int,
    radius: int,
    ink: tuple[int, int, int],
    paper: tuple[int, int, int],
    top_label: str,
    center_main: str,
    center_sub: str,
    seed: int,
) -> None:
    w_outer = max(4, int(radius * 0.055))
    draw.ellipse([cx - radius, cy - radius, cx + radius, cy + radius], outline=ink, width=w_outer)
    ring_gap = max(8, int(radius * 0.1))
    draw.ellipse([cx - radius + ring_gap, cy - radius + ring_gap, cx + radius - ring_gap, cy + radius - ring_gap], outline=ink, width=2)
    inner = int(radius * 0.68)
    draw.ellipse([cx - inner, cy - inner, cx + inner, cy + inner], outline=ink, width=2)

    dot_r = radius - int((radius - inner) * 0.56)
    for deg in range(0, 360, 15):
        rad = math.radians(deg)
        dx = cx + int(math.cos(rad) * dot_r)
        dy = cy + int(math.sin(rad) * dot_r)
        draw.ellipse([dx - 2, dy - 2, dx + 2, dy + 2], fill=ink)

    inner_diam = int(inner * 1.72)
    f_top = fit_font(draw, top_label, int(inner_diam * 0.78), max(10, int(radius * 0.13)), 8)
    f_main = fit_font(draw, center_main, int(inner_diam * 0.90), max(13, int(radius * 0.21)), 10)
    f_sub = fit_font(draw, center_sub, int(inner_diam * 0.78), max(10, int(radius * 0.13)), 8)

    dy_offset = max(16, int(inner * 0.38))
    draw.text((cx, cy - dy_offset), top_label, fill=ink, font=f_top, anchor="mm")
    draw.text((cx, cy), center_main, fill=ink, font=f_main, anchor="mm")
    draw.text((cx, cy + dy_offset), center_sub, fill=ink, font=f_sub, anchor="mm")
    add_speckles(draw, (cx - radius, cy - radius, cx + radius, cy + radius), paper, seed + 17, 150)


EU_SPECS = [
    {
        "locale": "de",
        "slug": "firmenstempel-erstellen",
        "badge": "DE · §35a GmbHG · 58×22 mm",
        "title": "Firmenstempel erstellen",
        "subtitle": "GmbH, USt-IdNr. & HRB im Trodat-4913-Format — 600 DPI PNG & SVG",
        "paper": "#faf8f4",
        "accent": "#1d4ed8",
        "secondary": "#b91c1c",
        "dark": "#141824",
        "stamp_lines": [
            "RHEINWERK SYSTEME GMBH",
            "Friedrichstr. 114 · 10117 Berlin",
            "Amtsgericht Charlottenburg · HRB 248912 B",
            "USt-IdNr. DE318492017",
        ],
        "round_top": "GESELLSCHAFTS-SIEGEL",
        "round_main": "GMBH DE",
        "round_sub": "HRB 248912 B",
        "spec_heading": "600 DPI Firmenstempel · Trodat 4913",
        "spec_note": "Echter Alpha-Kanal über PDF-Rechnungen & Lieferscheinen — ohne weißen Hintergrund.",
        "comp_heading": "Pflichtangaben nach §35a GmbHG & §14 UStG",
        "comp_items": [
            ("Firma + Form", "Vollständige Firma laut Handelsregister (GmbH / UG / e.K.)"),
            ("HRB / Gericht", "Sitz der Gesellschaft, Amtsgericht und HRB/HRA-Nummer"),
            ("USt-IdNr.", "DE + 9 Ziffern für B2B-Rechnungen und Lieferscheine"),
            ("Anschrift", "Straße, 5-stellige PLZ, Ort und Kontaktzeile"),
        ],
        "print_heading": "Gravur- & Bemaßungsblatt · 58×22 mm",
        "print_metrics": [
            ("Standardplatte", "58 × 22 mm (Trodat 4913)"),
            ("Kompakt / Rund", "47 × 18 mm · Ø 40 mm"),
            ("Mindeststrich", "≥ 0,25 mm CO2-Laser"),
            ("Exportformate", "600 DPI PNG · SVG · PDF"),
        ],
        "seed": 501,
    },
    {
        "locale": "fr",
        "slug": "tampon-entreprise-siret",
        "badge": "FR · Art. R123-237 · SIRET / RCS",
        "title": "Tampon Entreprise SIRET",
        "subtitle": "SAS/SARL, RCS & TVA intracommunautaire — Trodat 4913 (58×22 mm)",
        "paper": "#f9f8f6",
        "accent": "#1e40af",
        "secondary": "#be123c",
        "dark": "#111827",
        "stamp_lines": [
            "ATELIER LUMIÈRE SAS",
            "Capital 50 000 € · 18 Rue de Rivoli, Paris",
            "SIRET 892 410 335 00028 · RCS Paris",
            "TVA FR42892410335 · APE 7022Z",
        ],
        "round_top": "CACHET COMMERCIAL",
        "round_main": "SAS PARIS",
        "round_sub": "SIRET 892 410",
        "spec_heading": "Empreinte 600 DPI · Trodat Printy 4913",
        "spec_note": "Transparence alpha 100 % sur devis, factures PDF et bons de livraison.",
        "comp_heading": "Mentions légales · Art. R123-237 Code de commerce",
        "comp_items": [
            ("SIRET 14", "14 chiffres INSEE formatés en blocs lisibles"),
            ("RCS + Ville", "Mention RCS suivie de la ville du greffe"),
            ("Forme / Cap.", "SAS, SARL ou EURL avec montant du capital social"),
            ("TVA / APE", "TVA intracommunautaire FR et code NAF/APE"),
        ],
        "print_heading": "Gabarit de gravure laser · 58×22 mm",
        "print_metrics": [
            ("Format usuel", "58 × 22 mm (Trodat 4913)"),
            ("Grand / Rond", "70 × 25 mm · Ø 40 mm"),
            ("Trait minimal", "≥ 0,25 mm gravure CO2"),
            ("Fichiers", "PNG 600 DPI · SVG · PDF"),
        ],
        "seed": 502,
    },
    {
        "locale": "es",
        "slug": "sello-empresa-cif",
        "badge": "ES · Art. 24 Cód. Comercio · NIF/CIF",
        "title": "Sello de Empresa CIF/NIF",
        "subtitle": "S.L., S.A. y autónomos — Cuño 58×22 mm en PNG transparente y SVG",
        "paper": "#fcf9f2",
        "accent": "#9f1239",
        "secondary": "#1d4ed8",
        "dark": "#1c1917",
        "stamp_lines": [
            "SOLARIS INGENIERÍA S.L.",
            "C/ Velázquez 48 · 28001 Madrid",
            "NIF/CIF: B-87492013 · Reg. Merc. Madrid",
            "Tel. 910 482 110 · administracion@solaris.es",
        ],
        "round_top": "SELLO MERCANTIL",
        "round_main": "SOLARIS S.L.",
        "round_sub": "NIF B-87492013",
        "spec_heading": "Muestra 600 DPI · Sello Mercantil S.L.",
        "spec_note": "Fondo 100 % transparente para albaranes, facturas PDF y contratos.",
        "comp_heading": "Datos comerciales · Art. 24 Código de Comercio",
        "comp_items": [
            ("NIF / CIF", "9 caracteres fiscales (B para S.L., A para S.A.)"),
            ("Razón Social", "Denominación registral completa con forma jurídica"),
            ("Domicilio", "Calle, código postal de 5 dígitos y provincia"),
            ("Reg. Merc.", "Referencia registral o teléfono de facturación"),
        ],
        "print_heading": "Hoja técnica de grabado · 58×22 mm",
        "print_metrics": [
            ("Medida base", "58 × 22 mm (Trodat 4913)"),
            ("Compacto / Red.", "47 × 18 mm · Ø 40 mm"),
            ("Trazo mínimo", "≥ 0,25 mm láser CO2"),
            ("Formatos", "PNG 600 DPI · SVG · PDF"),
        ],
        "seed": 503,
    },
    {
        "locale": "pl",
        "slug": "pieczatka-firmowa-nip",
        "badge": "PL · Art. 206 KSH · NIP / REGON / KRS",
        "title": "Pieczątka firmowa NIP",
        "subtitle": "Sp. z o.o. i JDG — Format 58×22 mm Trodat/Wagraf w PNG 600 DPI i SVG",
        "paper": "#faf7f7",
        "accent": "#b91c1c",
        "secondary": "#1d4ed8",
        "dark": "#18181b",
        "stamp_lines": [
            "POLTECH SYSTEMY SP. Z O.O.",
            "ul. Marszałkowska 84 · 00-514 Warszawa",
            "NIP 525-284-19-03 · REGON 389104221",
            "KRS 0000918472 · Sąd Rej. Warszawa",
        ],
        "round_top": "PIECZĘĆ SPÓŁKI",
        "round_main": "POLTECH PL",
        "round_sub": "NIP 525-284-19",
        "spec_heading": "Odbicie 600 DPI · Format 58×22 mm",
        "spec_note": "Pełna obsługa znaków ą ć ę ł ń ó ś ź ż oraz kanał alfa bez białego tła.",
        "comp_heading": "Dane rejestrowe · NIP, REGON, KRS (Art. 206 KSH)",
        "comp_items": [
            ("NIP 10", "10-cyfrowy numer identyfikacji podatkowej"),
            ("KRS / REGON", "Numer KRS dla spółek kapitałowych lub CEIDG dla JDG"),
            ("Nazwa firmy", "Pełna nazwa zgodna z rejestrem + sp. z o.o. / S.A."),
            ("Siedziba", "Ulica, kod pocztowy XX-XXX, miejscowość i kontakt"),
        ],
        "print_heading": "Arkusz grawerski · Trodat 4913 / Wagraf 3s",
        "print_metrics": [
            ("Płyta bazowa", "58 × 22 mm (5–6 linii)"),
            ("Kompakt / Okr.", "47 × 18 mm · Ø 40 mm"),
            ("Grubość linii", "≥ 0,25 mm laser CO2"),
            ("Eksport", "PNG 600 DPI · SVG · PDF"),
        ],
        "seed": 504,
    },
    {
        "locale": "nl",
        "slug": "bedrijfsstempel-maken-kvk",
        "badge": "NL / BE · KvK & BTW-id · Trodat 4913",
        "title": "Bedrijfsstempel KvK & BTW",
        "subtitle": "B.V., V.O.F. & Belgische KBO — 58×22 mm Transparante PNG & Vector-SVG",
        "paper": "#f7f9fc",
        "accent": "#c2410c",
        "secondary": "#1d4ed8",
        "dark": "#0f172a",
        "stamp_lines": [
            "NOORDZEE LOGISTIEK B.V.",
            "Keizersgracht 482 · 1017 EG Amsterdam",
            "KvK 84291053 · BTW NL863149205B01",
            "Tel. +31 20 842 1900 · info@noordzee.nl",
        ],
        "round_top": "BEDRIJFSZEGEL NL",
        "round_main": "NOORDZEE B.V.",
        "round_sub": "KVK 84291053",
        "spec_heading": "600 DPI Afdruk · Trodat Printy 4913",
        "spec_note": "100 % transparante achtergrond voor PDF-facturen, pakbonnen en CMR.",
        "comp_heading": "Vermeldingen · Handelsregisterwet Art. 27 & BTW",
        "comp_items": [
            ("KvK / KBO", "8-cijferig KvK-nummer of Belgisch KBO-nummer"),
            ("BTW-id", "NL + 9 cijfers + B01 (of BE + 10 cijfers)"),
            ("Handelsnaam", "Officiële inschrijving incl. B.V., V.O.F. of ZZP"),
            ("Adres", "Straat, huisnummer, postcode (1234 AB) en plaats"),
        ],
        "print_heading": "Gravure- & PDF-maatblad · 58×22 mm",
        "print_metrics": [
            ("Standaard", "58 × 22 mm (Trodat 4913)"),
            ("Compact / Rond", "47 × 18 mm · Ø 40 mm"),
            ("Lijndikte", "≥ 0,25 mm CO2-laser"),
            ("Bestanden", "PNG 600 DPI · SVG · PDF"),
        ],
        "seed": 505,
    },
    {
        "locale": "it",
        "slug": "timbro-aziendale-partita-iva",
        "badge": "IT · Art. 2250 c.c. · P.IVA / REA / PEC",
        "title": "Timbro Aziendale P.IVA",
        "subtitle": "S.r.l., S.p.A. & Ditta Individuale — 58×22 mm PNG 600 DPI e SVG",
        "paper": "#f7faf7",
        "accent": "#15803d",
        "secondary": "#1d4ed8",
        "dark": "#14201a",
        "stamp_lines": [
            "VERONA MECCANICA S.R.L.",
            "Via Mazzini 24 · 37121 Verona (VR)",
            "P.IVA / C.F. 04829170235 · REA VR-419820",
            "PEC: amministrazione@pec.veronamec.it",
        ],
        "round_top": "SIGILLO AZIENDALE",
        "round_main": "VERONA S.R.L.",
        "round_sub": "P.IVA 04829170",
        "spec_heading": "Impronta 600 DPI · Timbro S.r.l. 58×22 mm",
        "spec_note": "Sfondo trasparente alpha perfetto per DDT, preventivi e fatture PDF.",
        "comp_heading": "Dati societari · Art. 2250 Codice Civile & P.IVA",
        "comp_items": [
            ("P.IVA 11", "Partita IVA a 11 cifre e Codice Fiscale societario"),
            ("Rag. Soc.", "Denominazione esatta con S.r.l., S.p.A. o ditta"),
            ("REA / Sede", "Via, CAP 5 cifre, provincia e iscrizione REA"),
            ("PEC / SDI", "Domicilio digitale PEC o Codice Destinatario SDI"),
        ],
        "print_heading": "Scheda incisione timbrificio · 58×22 mm",
        "print_metrics": [
            ("Formato base", "58 × 22 mm (Trodat 4913)"),
            ("Esteso / Tondo", "70 × 25 mm · Ø 40 mm"),
            ("Tratto minimo", "≥ 0,25 mm laser CO2"),
            ("Esportazione", "PNG 600 DPI · SVG · PDF"),
        ],
        "seed": 506,
    },
    {
        "locale": "sv",
        "slug": "foretagsstempel-online",
        "badge": "SE · 28 kap. ABL · Org.nr & F-skatt",
        "title": "Företagsstämpel Org.nr",
        "subtitle": "Aktiebolag (AB) & Enskild firma — 58×22 mm transparent PNG & SVG",
        "paper": "#f6f9fc",
        "accent": "#0369a1",
        "secondary": "#b45309",
        "dark": "#0c1b2a",
        "stamp_lines": [
            "NORDVIK TEKNIK AB",
            "Kungsgatan 44 · 111 35 Stockholm",
            "Org.nr 559284-1039 · Moms SE559284103901",
            "Godkänd för F-skatt · Säte: Stockholm",
        ],
        "round_top": "BOLAGSSIGILL SE",
        "round_main": "NORDVIK AB",
        "round_sub": "ORG. 559284-1039",
        "spec_heading": "600 DPI Avtryck · Svensk Företagsstämpel",
        "spec_note": "Skarp återgivning av Å Ä Ö med 100 % transparent bakgrund i PDF.",
        "comp_heading": "Krav enligt Aktiebolagslagen & Skatteverket",
        "comp_items": [
            ("Org.nr", "10-siffrigt organisationsnummer (XXXXXX-XXXX)"),
            ("F-skatt/Moms", "”Godkänd för F-skatt” samt SE-momsreg.nr"),
            ("Bolagsnamn", "Fullständigt registrerat namn med AB / HB"),
            ("Säte/Adress", "Gatuadress, postnummer och styrelsens säte"),
        ],
        "print_heading": "Gravyr- & måttspecifikation · 58×22 mm",
        "print_metrics": [
            ("Standardplatta", "58 × 22 mm (Trodat 4913)"),
            ("Kompakt / Runt", "47 × 18 mm · Ø 40 mm"),
            ("Linjebredd", "≥ 0,25 mm CO2-laser"),
            ("Filformat", "PNG 600 DPI · SVG · PDF"),
        ],
        "seed": 507,
    },
    {
        "locale": "nb",
        "slug": "firmastempel-orgnr",
        "badge": "NO · Foretaksregisterloven · Org.nr MVA",
        "title": "Firmastempel Org.nr MVA",
        "subtitle": "Norsk AS & ENK — 58×22 mm gjennomsiktig PNG 600 DPI og vektor-SVG",
        "paper": "#faf8f9",
        "accent": "#1d4ed8",
        "secondary": "#b91c1c",
        "dark": "#111827",
        "stamp_lines": [
            "FJORDKRAFT MARIN AS",
            "Karl Johans gate 18 · 0154 Oslo",
            "Org.nr NO 924 815 632 MVA",
            "Tlf. +47 22 48 19 00 · post@fjordkraft.no",
        ],
        "round_top": "SELSKAPSSEGL NO",
        "round_main": "FJORDKRAFT AS",
        "round_sub": "ORG 924 815 632",
        "spec_heading": "600 DPI Avtrykk · Norsk AS Firmastempel",
        "spec_note": "Full støtte for Æ Ø Å og helt gjennomsiktig alfakanal over PDF.",
        "comp_heading": "Krav etter Foretaksregisterloven § 10-2",
        "comp_items": [
            ("Org.nr 9", "9-sifret organisasjonsnummer (XXX XXX XXX)"),
            ("MVA-tillegg", "Bokstavene «MVA» bak nummeret ved avgiftsplikt"),
            ("Foretaksnavn", "Registrert navn med selskapsform (AS / ENK)"),
            ("Adresse", "Gateadresse, 4-sifret postnummer og poststed"),
        ],
        "print_heading": "Graverings- & målark · 58×22 mm",
        "print_metrics": [
            ("Standardmål", "58 × 22 mm (Trodat 4913)"),
            ("Kompakt / Rundt", "47 × 18 mm · Ø 40 mm"),
            ("Strekbredde", "≥ 0,25 mm CO2-laser"),
            ("Eksport", "PNG 600 DPI · SVG · PDF"),
        ],
        "seed": 508,
    },
    {
        "locale": "da",
        "slug": "firmastempel-cvr",
        "badge": "DK · Selskabsloven · 8-cifret CVR-nr.",
        "title": "Firmastempel CVR-nummer",
        "subtitle": "Dansk ApS & A/S — 58×22 mm gennemsigtig PNG 600 DPI og vektor-SVG",
        "paper": "#fdf8f6",
        "accent": "#be123c",
        "secondary": "#1e3a8a",
        "dark": "#1f1619",
        "stamp_lines": [
            "KRONBORG DESIGN APS",
            "Bredgade 36 · 1260 København K",
            "CVR-nr. 41892035 · Moms DK41892035",
            "Tlf. +45 33 14 28 90 · mail@kronborg.dk",
        ],
        "round_top": "SELSKABSSEGL DK",
        "round_main": "KRONBORG APS",
        "round_sub": "CVR 41892035",
        "spec_heading": "600 DPI Aftryk · Dansk ApS Firmastempel",
        "spec_note": "Skarpe Æ Ø Å-tegn og ægte gennemsigtighed uden hvid firkant.",
        "comp_heading": "Virksomhedsdata · Selskabsloven & CVR-nummer",
        "comp_items": [
            ("CVR 8", "8-cifret CVR-nummer fra Erhvervsstyrelsen"),
            ("DK-Moms", "Præfiks DK foran CVR ved EU-samhandel"),
            ("Selskabsnavn", "Officielt navn inkl. ApS, A/S eller I/S"),
            ("Adresse", "Vej, 4-cifret postnummer, by og kontaktinfo"),
        ],
        "print_heading": "Graverings- & PDF-specifikation · 58×22 mm",
        "print_metrics": [
            ("Standardplade", "58 × 22 mm (Trodat 4913)"),
            ("Kompakt / Rundt", "47 × 18 mm · Ø 40 mm"),
            ("Linjetykkelse", "≥ 0,25 mm CO2-laser"),
            ("Formater", "PNG 600 DPI · SVG · PDF"),
        ],
        "seed": 509,
    },
    {
        "locale": "fi",
        "slug": "yritysleimasin-ytunnus",
        "badge": "FI · YTJ / PRH · Y-tunnus & ALV FI",
        "title": "Yritysleimasin Y-tunnus",
        "subtitle": "Suomalainen Oy & Tmi — 58×22 mm läpinäkyvä PNG 600 DPI & vektori-SVG",
        "paper": "#f5f8fc",
        "accent": "#1e3a8a",
        "secondary": "#0f766e",
        "dark": "#0f172a",
        "stamp_lines": [
            "POHJOLA INSINÖÖRIT OY",
            "Aleksanterinkatu 15 · 00100 Helsinki",
            "Y-tunnus 3148295-7 · ALV FI31482957",
            "Puh. +358 9 4245 1100 · info@pohjola.fi",
        ],
        "round_top": "YHTIÖSINETTI FI",
        "round_main": "POHJOLA OY",
        "round_sub": "Y-3148295-7",
        "spec_heading": "600 DPI Jälki · Suomalainen Oy-leimasin",
        "spec_note": "Tarkat Ä Ö Å -kirjaimet ja täysin läpinäkyvä tausta PDF-laskuilla.",
        "comp_heading": "Pakolliset tiedot · Osakeyhtiölaki & YTJ",
        "comp_items": [
            ("Y-tunnus", "7+1-merkkinen YTJ-tunnus (XXXXXXX-X)"),
            ("ALV FI", "Kansainvälinen ALV-numero (FI + 8 numeroa)"),
            ("Toiminimi", "Virallinen PRH-nimi (Oy / Oyj / Ky / Tmi)"),
            ("Osoite", "Katuosoite, 5-numeroinen postinumero ja kotipaikka"),
        ],
        "print_heading": "Kaiverrus- & mittakuva · 58×22 mm",
        "print_metrics": [
            ("Vakiokoko", "58 × 22 mm (Trodat 4913)"),
            ("Kompakti / Pyör.", "47 × 18 mm · Ø 40 mm"),
            ("Viivanleveys", "≥ 0,25 mm CO2-laser"),
            ("Tiedostot", "PNG 600 DPI · SVG · PDF"),
        ],
        "seed": 510,
    },
]


def draw_backdrop(img: Image.Image, accent: tuple[int, int, int], paper: tuple[int, int, int], seed: int, variant: int) -> None:
    w, h = img.size
    draw = ImageDraw.Draw(img)
    grid_c = tuple(max(0, c - 10) for c in paper)
    border_c = tuple(max(0, c - 26) for c in paper)

    step = 36 + (variant % 3) * 8
    for x in range(0, w, step):
        draw.line([(x, 0), (x, h)], fill=grid_c, width=1)
    for y in range(0, h, step):
        draw.line([(0, y), (w, y)], fill=grid_c, width=1)

    draw.rectangle([24, 24, w - 24, h - 24], outline=border_c, width=2)
    if variant % 2 == 0:
        draw.rectangle([24, 24, 38, h - 24], fill=accent)
    else:
        draw.rectangle([24, 24, w - 24, 38], fill=accent)

    add_speckles(draw, (44, 44, w - 44, h - 44), border_c, seed + variant * 13, 190)


def render_eu_og(spec: dict, out_path: Path, variant: int) -> None:
    w, h = 1200, 630
    paper = hex_to_rgb(spec["paper"])
    accent = hex_to_rgb(spec["accent"])
    secondary = hex_to_rgb(spec["secondary"])
    dark = hex_to_rgb(spec["dark"])
    ink_soft = (75, 82, 95)

    img = Image.new("RGB", (w, h), paper)
    draw_backdrop(img, accent, paper, spec["seed"], variant)
    draw = ImageDraw.Draw(img)

    # Top brand row
    draw.ellipse([70, 58, 108, 96], outline=secondary, width=3)
    draw.text((89, 77), "SB", fill=secondary, font=load_font(15), anchor="mm")
    draw.text((122, 66), "StampBeam · stampbeam.org", fill=dark, font=load_font(22))

    # Country badge pill
    badge = spec["badge"]
    f_badge = load_font(16)
    bw = draw.textbbox((0, 0), badge, font=f_badge)[2]
    draw.rounded_rectangle([70, 126, 70 + bw + 34, 164], radius=18, fill=(255, 255, 255), outline=accent, width=2)
    draw.text((87, 136), badge, fill=accent, font=f_badge)

    # Native headline
    f_title = load_font(44)
    title_lines = wrap_text(draw, spec["title"], f_title, 540, max_lines=2)
    y = 196
    for line in title_lines:
        draw.text((70, y), line, fill=dark, font=f_title)
        y += 58

    # Native subtitle
    f_sub = load_font(21)
    sub_lines = wrap_text(draw, spec["subtitle"], f_sub, 550, max_lines=3)
    y += 10
    for line in sub_lines:
        draw.text((70, y), line, fill=ink_soft, font=f_sub)
        y += 32

    # Bottom metric pills
    draw.line([(70, h - 102), (630, h - 102)], fill=(215, 210, 200), width=2)
    draw.text((70, h - 82), "600 DPI Alpha PNG  •  Vector SVG  •  Print PDF  •  58×22 mm", fill=ink_soft, font=load_font(16))

    # Right side: dark card showcase + real drawn rectangular & circular stamp mockups
    draw.rounded_rectangle([668, 72, 1146, 558], radius=18, fill=(255, 255, 255), outline=(218, 214, 206), width=2)
    # Subtle checkerboard hint inside preview box
    for cx_b in range(690, 1126, 20):
        for cy_b in range(96, 360, 20):
            if ((cx_b // 20) + (cy_b // 20)) % 2 == 0:
                draw.rectangle([cx_b, cy_b, cx_b + 19, cy_b + 19], fill=(244, 245, 248))

    draw_rect_stamp(draw, 907, 232, 404, 198, accent, (255, 255, 255), spec["stamp_lines"], spec["seed"])

    # Secondary mini round seal + dimension bar at bottom of card
    draw_round_seal(
        draw, 770, 456, 74, secondary, (255, 255, 255),
        spec["round_top"], spec["round_main"], spec["round_sub"], spec["seed"] + 31,
    )
    draw.rounded_rectangle([866, 396, 1122, 520], radius=12, fill=dark)
    draw.text((886, 414), "TRODAT 4913 SPEC", fill=(252, 165, 165), font=load_font(12))
    draw.text((886, 438), "58 × 22 mm", fill=(255, 255, 255), font=load_font(24))
    draw.text((886, 474), "300 / 600 DPI Alpha", fill=(203, 213, 225), font=load_font(14))
    draw.text((886, 496), "SVG Laser Ready", fill=(147, 197, 253), font=load_font(14))

    img.save(out_path, "PNG", optimize=True)


def render_specimen_webp(spec: dict, out_path: Path, variant: int) -> None:
    w, h = 1200, 750
    paper = hex_to_rgb(spec["paper"])
    accent = hex_to_rgb(spec["accent"])
    secondary = hex_to_rgb(spec["secondary"])
    dark = hex_to_rgb(spec["dark"])

    img = Image.new("RGB", (w, h), paper)
    draw_backdrop(img, accent, paper, spec["seed"] + 101, variant)
    draw = ImageDraw.Draw(img)

    # Top header bar
    draw.text((64, 54), f"01 · {spec['badge']}", fill=accent, font=load_font(18))
    draw.text((64, 86), spec["spec_heading"], fill=dark, font=load_font(34))
    draw.text((64, 134), spec["spec_note"], fill=(75, 82, 95), font=load_font(19))

    # Left: simulated PDF invoice sheet with transparent stamp overlay
    draw.rounded_rectangle([64, 186, 740, 690], radius=14, fill=(255, 255, 255), outline=(210, 212, 218), width=2)
    draw.rectangle([64, 186, 740, 240], fill=dark)
    draw.text((90, 203), f"PDF INVOICE / DOCUMENT · {spec['locale'].upper()}", fill=(255, 255, 255), font=load_font(16))
    draw.text((590, 203), "600 DPI ALPHA", fill=(252, 165, 165), font=load_font(14))

    # Faux document table lines under the stamp
    for row_y in range(275, 650, 44):
        draw.line([(96, row_y), (708, row_y)], fill=(230, 232, 238), width=2)
        draw.rectangle([96, row_y - 22, 290, row_y - 10], fill=(236, 238, 243))
        draw.rectangle([580, row_y - 22, 695, row_y - 10], fill=(236, 238, 243))

    # Real drawn rectangular stamp overlapping table lines cleanly
    draw_rect_stamp(draw, 402, 466, 480, 224, accent, (255, 255, 255), spec["stamp_lines"], spec["seed"] + 101)

    # Right: round companion seal + ink/export metadata card
    draw.rounded_rectangle([770, 186, 1136, 456], radius=14, fill=(255, 255, 255), outline=(210, 212, 218), width=2)
    draw_round_seal(
        draw, 953, 322, 112, secondary, (255, 255, 255),
        spec["round_top"], spec["round_main"], spec["round_sub"], spec["seed"] + 105,
    )

    draw.rounded_rectangle([770, 480, 1136, 690], radius=14, fill=dark)
    draw.text((796, 504), "STAMPBEAM ENGINE", fill=(252, 165, 165), font=load_font(14))
    draw.text((796, 536), f"Locale: {spec['locale'].upper()}", fill=(255, 255, 255), font=load_font(20))
    draw.text((796, 572), "True Alpha Channel PNG", fill=(203, 213, 225), font=load_font(16))
    draw.text((796, 602), "Pure Mathematical SVG", fill=(203, 213, 225), font=load_font(16))
    draw.text((796, 632), "100% Browser-Local Privacy", fill=(134, 239, 172), font=load_font(16))

    img.save(out_path, "WEBP", quality=90, method=6)


def render_compliance_webp(spec: dict, out_path: Path, variant: int) -> None:
    w, h = 1200, 750
    paper = hex_to_rgb(spec["paper"])
    accent = hex_to_rgb(spec["accent"])
    secondary = hex_to_rgb(spec["secondary"])
    dark = hex_to_rgb(spec["dark"])

    img = Image.new("RGB", (w, h), paper)
    draw_backdrop(img, secondary, paper, spec["seed"] + 201, variant + 1)
    draw = ImageDraw.Draw(img)

    draw.text((64, 54), f"02 · {spec['badge']}", fill=secondary, font=load_font(18))
    draw.text((64, 86), spec["comp_heading"], fill=dark, font=load_font(32))

    # 2x2 compliance checklist cards
    positions = [
        (64, 156, 586, 366),
        (614, 156, 1136, 366),
        (64, 392, 586, 602),
        (614, 392, 1136, 602),
    ]
    for idx, ((tag, desc), box) in enumerate(zip(spec["comp_items"], positions)):
        x0, y0, x1, y1 = box
        draw.rounded_rectangle(box, radius=14, fill=(255, 255, 255), outline=(212, 214, 220), width=2)
        draw.rectangle([x0, y0 + 14, x0 + 8, y1 - 14], fill=accent if idx % 2 == 0 else secondary)
        draw.rounded_rectangle([x0 + 26, y0 + 22, x0 + 188, y0 + 54], radius=8, fill=dark)
        draw.text((x0 + 38, y0 + 30), f"0{idx + 1} · {tag}", fill=(255, 255, 255), font=load_font(15))
        lines = wrap_text(draw, desc, load_font(21), (x1 - x0) - 56, max_lines=3)
        ty = y0 + 76
        for ln in lines:
            draw.text((x0 + 26, ty), ln, fill=dark, font=load_font(21))
            ty += 32

    # Bottom verification bar
    draw.rounded_rectangle([64, 628, 1136, 698], radius=12, fill=dark)
    draw.text((90, 652), f"{spec['stamp_lines'][0]}  |  {spec['stamp_lines'][2]}", fill=(255, 255, 255), font=load_font(18))
    draw.text((920, 652), "STAMPBEAM.ORG", fill=(252, 165, 165), font=load_font(16))

    img.save(out_path, "WEBP", quality=90, method=6)


def render_printsheet_webp(spec: dict, out_path: Path, variant: int) -> None:
    w, h = 1200, 750
    paper = hex_to_rgb(spec["paper"])
    accent = hex_to_rgb(spec["accent"])
    secondary = hex_to_rgb(spec["secondary"])
    dark = hex_to_rgb(spec["dark"])

    img = Image.new("RGB", (w, h), dark)
    draw = ImageDraw.Draw(img)

    # Blueprint grid
    for x in range(0, w, 40):
        draw.line([(x, 0), (x, h)], fill=(28, 36, 52), width=1)
    for y in range(0, h, 40):
        draw.line([(0, y), (w, y)], fill=(28, 36, 52), width=1)

    draw.rectangle([28, 28, w - 28, h - 28], outline=(62, 74, 96), width=2)
    draw.text((64, 52), f"03 · LASER ENGRAVING BLUEPRINT · {spec['locale'].upper()}", fill=(252, 165, 165), font=load_font(16))
    draw.text((64, 82), spec["print_heading"], fill=(255, 255, 255), font=load_font(33))

    # Center white technical sheet with millimeter callouts
    draw.rounded_rectangle([64, 152, 742, 540], radius=14, fill=(255, 255, 255))
    # Dimension arrows top & left
    draw.line([(160, 198), (646, 198)], fill=secondary, width=2)
    draw.line([(160, 188), (160, 208)], fill=secondary, width=2)
    draw.line([(646, 188), (646, 208)], fill=secondary, width=2)
    draw.text((403, 180), "58.0 mm (Trodat Printy 4913)", fill=secondary, font=load_font(15), anchor="mm")

    draw.line([(122, 232), (122, 466)], fill=secondary, width=2)
    draw.line([(112, 232), (132, 232)], fill=secondary, width=2)
    draw.line([(112, 466), (132, 466)], fill=secondary, width=2)
    draw.text((100, 349), "22 mm", fill=secondary, font=load_font(14), anchor="mm")

    draw_rect_stamp(draw, 403, 349, 484, 232, accent, (255, 255, 255), spec["stamp_lines"], spec["seed"] + 301)

    # Right column: circular seal blueprint + 4 metric blocks
    draw.rounded_rectangle([770, 152, 1136, 540], radius=14, fill=(255, 255, 255))
    draw_round_seal(
        draw, 953, 330, 128, accent, (255, 255, 255),
        spec["round_top"], spec["round_main"], spec["round_sub"], spec["seed"] + 309,
    )
    draw.text((953, 492), "Ø 40.0 mm · Round Corporate Seal", fill=dark, font=load_font(16), anchor="mm")

    # Bottom 4 metric boxes
    bw = 250
    for idx, (lbl, val) in enumerate(spec["print_metrics"]):
        bx = 64 + idx * (bw + 24)
        draw.rounded_rectangle([bx, 574, bx + bw, 688], radius=12, fill=(26, 33, 48), outline=(72, 86, 112), width=1)
        draw.text((bx + 18, 594), lbl.upper(), fill=(148, 163, 184), font=load_font(12))
        draw.text((bx + 18, 626), val, fill=(255, 255, 255), font=load_font(17))

    img.save(out_path, "WEBP", quality=90, method=6)


NEW_LOCALE_HOMEPAGE_OGS = [
    ("locale-pl.png", "Polski · Pieczątka Firmowa", "Pieczątka Firmowa NIP i KRS", "Twórz polskie pieczątki 58×22 mm z NIP/REGON w 600 DPI PNG i SVG.", "#b91c1c", "POLTECH SP. Z O.O.", "NIP 525-284-19-03", 701),
    ("locale-nl.png", "Nederlands · Bedrijfsstempel", "Bedrijfsstempel KvK & BTW", "Ontwerp Nederlandse & Belgische stempels in 600 DPI PNG en vector-SVG.", "#c2410c", "NOORDZEE B.V.", "KVK 84291053 · BTW", 702),
    ("locale-it.png", "Italiano · Timbro Aziendale", "Timbro Aziendale Partita IVA", "Crea timbri S.r.l. con P.IVA, REA e PEC in PNG trasparente e SVG.", "#15803d", "VERONA S.R.L.", "P.IVA 04829170235", 703),
    ("locale-sv.png", "Svenska · Företagsstämpel", "Företagsstämpel med Org.nr", "Designa svenska AB-stämplar med org.nr och F-skatt i PNG & SVG.", "#0369a1", "NORDVIK AB", "ORG.NR 559284-1039", 704),
    ("locale-nb.png", "Norsk Bokmål · Firmastempel", "Firmastempel Org.nr MVA", "Lag norske firmastempler for AS og ENK i 600 DPI PNG og vektor-SVG.", "#1d4ed8", "FJORDKRAFT AS", "ORG 924 815 632 MVA", 705),
    ("locale-da.png", "Dansk · Firmastempel CVR", "Firmastempel med CVR-nummer", "Lav danske firmastempler til ApS og A/S i gennemsigtig PNG og SVG.", "#be123c", "KRONBORG APS", "CVR-NR. 41892035", 706),
    ("locale-fi.png", "Suomi · Yritysleimasin", "Yritysleimasin Y-tunnuksella", "Luo suomalaiset Oy-leimasimet Y-tunnuksella ja ALV-tiedolla verkossa.", "#1e3a8a", "POHJOLA OY", "Y-TUNNUS 3148295-7", 707),
]


def render_locale_home_og(filename: str, badge: str, title: str, subtitle: str, accent_hex: str, line1: str, line2: str, seed: int) -> Path:
    w, h = 1200, 630
    paper = (250, 248, 244)
    accent = hex_to_rgb(accent_hex)
    ink = (20, 24, 34)
    ink_soft = (75, 82, 95)

    img = Image.new("RGB", (w, h), paper)
    draw_backdrop(img, accent, paper, seed, seed % 5)
    draw = ImageDraw.Draw(img)

    draw.ellipse([74, 62, 110, 98], outline=accent, width=3)
    draw.text((92, 80), "SB", fill=accent, font=load_font(14), anchor="mm")
    draw.text((124, 69), "StampBeam · stampbeam.org", fill=ink, font=load_font(22))

    f_badge = load_font(16)
    bw = draw.textbbox((0, 0), badge, font=f_badge)[2]
    draw.rounded_rectangle([74, 130, 74 + bw + 34, 168], radius=18, fill=(255, 255, 255), outline=accent, width=2)
    draw.text((91, 140), badge, fill=accent, font=f_badge)

    f_title = load_font(44)
    y = 204
    for ln in wrap_text(draw, title, f_title, 580, 2):
        draw.text((74, y), ln, fill=ink, font=f_title)
        y += 58

    f_sub = load_font(21)
    y += 10
    for ln in wrap_text(draw, subtitle, f_sub, 590, 2):
        draw.text((74, y), ln, fill=ink_soft, font=f_sub)
        y += 32

    draw.line([(74, h - 98), (660, h - 98)], fill=(220, 214, 204), width=2)
    draw.text((74, h - 78), "300 / 600 DPI Transparent PNG  •  Vector SVG  •  Print PDF", fill=ink_soft, font=load_font(16))

    draw_rect_stamp(draw, 932, 315, 396, 204, accent, paper, [line1, line2, "TRODAT 4913 · 58×22 MM", "STAMPBEAM.ORG"], seed)

    out_path = OG_DIR / filename
    img.save(out_path, "PNG", optimize=True)
    return out_path


def main() -> None:
    eu_files: list[Path] = []
    for idx, spec in enumerate(EU_SPECS):
        key = f"{spec['locale']}-{spec['slug']}"
        og_path = OG_EU_DIR / f"{key}.png"
        render_eu_og(spec, og_path, idx)
        eu_files.append(og_path)

        sub_dir = IMG_EU_DIR / key
        sub_dir.mkdir(parents=True, exist_ok=True)
        for name, fn in [
            ("specimen.webp", render_specimen_webp),
            ("compliance.webp", render_compliance_webp),
            ("printsheet.webp", render_printsheet_webp),
        ]:
            out = sub_dir / name
            fn(spec, out, idx)
            eu_files.append(out)

    locale_files: list[Path] = []
    for row in NEW_LOCALE_HOMEPAGE_OGS:
        locale_files.append(render_locale_home_og(*row))

    all_generated = eu_files + locale_files
    hashes: dict[str, str] = {}
    for p in all_generated:
        digest = hashlib.sha256(p.read_bytes()).hexdigest()
        if digest in hashes:
            raise SystemExit(f"DUPLICATE SHA-256 detected between {hashes[digest]} and {p}")
        hashes[digest] = str(p.relative_to(ROOT))

    print(f"EU/Nordic assets generated: {len(eu_files)} files (10 OG PNG + 30 WebP visuals) — 100% unique SHA-256.")
    print(f"New locale homepage OG PNGs generated: {len(locale_files)} files — 100% unique SHA-256.")
    print(f"Total newly generated unique assets: {len(all_generated)} / {len(hashes)} unique hashes.")


if __name__ == "__main__":
    main()
