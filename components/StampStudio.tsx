"use client";

import { useEffect, useRef, useState } from "react";
import { CloudUpload, Download, FileCode, FileText, Lock, RotateCcw, SlidersHorizontal, Sparkles, Upload } from "lucide-react";
import { PDFDocument } from "pdf-lib";
import { PaywallModal } from "@/components/PaywallModal";
import { loadDraftState, saveDraftState, trackFunnelEvent } from "@/lib/tracking";
import {
  DEFAULT_STAMP_CONFIG,
  INK_PRESETS,
  renderStampToCanvas,
  renderStampToSvg,
  type StampBorderStyle,
  type StampConfig,
  type StampFontStyle,
  type StampShape,
} from "@/lib/stamp-renderer";

interface StampStudioProps {
  initialConfig?: Partial<StampConfig>;
  presetSlug?: string;
  presetTitle?: string;
  locale?: string;
}

const STUDIO_UI: Record<
  string,
  {
    reset: string;
    freePng: string;
    proPng: string;
    unlockCta: (dpi: number) => string;
    vectorSvg: string;
    printPdf: string;
    stampPdf: string;
    draftLink: string;
    liveReady: (dpi: number) => string;
    editsSaved: (dpi: number) => string;
    saveCloud: string;
    tabAi: string;
    tabClassic: string;
    describeLabel: string;
  }
> = {
  en: { reset: "Reset", freePng: "Free Draft PNG", proPng: "Pro PNG", unlockCta: (d) => `Unlock Clean ${d} DPI PNG (1 Credit)`, vectorSvg: "Vector SVG", printPdf: "Print PDF", stampPdf: "Stamp PDF", draftLink: "Download Free Watermarked Draft PNG", liveReady: (d) => `LIVE ALPHA CANVAS · ${d} DPI READY`, editsSaved: (d) => `EDITS AUTO-SAVED · ${d} DPI ALPHA READY`, saveCloud: "Save to Cloud Library", tabAi: "AI Smart Mode", tabClassic: "Classic Manual", describeLabel: "Describe your stamp" },
  de: { reset: "Zurücksetzen", freePng: "Gratis Entwurf-PNG", proPng: "Pro PNG", unlockCta: (d) => `Sauberes ${d} DPI PNG freischalten (1 Credit)`, vectorSvg: "Vektor SVG", printPdf: "Druck-PDF", stampPdf: "PDF stempeln", draftLink: "Gratis Entwurf-PNG mit Wasserzeichen laden", liveReady: (d) => `LIVE ALPHA-VORSCHAU · ${d} DPI BEREIT`, editsSaved: (d) => `ENTWURF GESPEICHERT · ${d} DPI BEREIT`, saveCloud: "In Bibliothek speichern", tabAi: "KI-Schnellmodus", tabClassic: "Klassisch bearbeiten", describeLabel: "Stempel beschreiben" },
  fr: { reset: "Réinitialiser", freePng: "PNG Brouillon", proPng: "PNG Pro", unlockCta: (d) => `Débloquer PNG ${d} DPI sans filigrane (1 Crédit)`, vectorSvg: "SVG vectoriel", printPdf: "PDF imprimable", stampPdf: "Tamponner PDF", draftLink: "Télécharger le brouillon PNG filigrané gratuit", liveReady: (d) => `APERÇU ALPHA EN DIRECT · ${d} DPI PRÊT`, editsSaved: (d) => `BROUILLON SAUVEGARDÉ · ${d} DPI PRÊT`, saveCloud: "Enregistrer dans le cloud", tabAi: "Mode IA Rapide", tabClassic: "Éditeur Manuel", describeLabel: "Décrivez votre tampon" },
  es: { reset: "Restablecer", freePng: "PNG Borrador", proPng: "PNG Pro", unlockCta: (d) => `Desbloquear PNG ${d} DPI limpio (1 Crédito)`, vectorSvg: "SVG vectorial", printPdf: "PDF imprimible", stampPdf: "Sellar PDF", draftLink: "Descargar borrador PNG con marca de agua gratis", liveReady: (d) => `LIENZO ALPHA EN VIVO · ${d} DPI LISTO`, editsSaved: (d) => `BORRADOR GUARDADO · ${d} DPI LISTO`, saveCloud: "Guardar en biblioteca", tabAi: "Modo IA Rápido", tabClassic: "Editor Manual", describeLabel: "Describe tu sello" },
  it: { reset: "Ripristina", freePng: "Bozza PNG", proPng: "PNG Pro", unlockCta: (d) => `Sblocca PNG ${d} DPI pulito (1 Credito)`, vectorSvg: "SVG vettoriale", printPdf: "PDF stampa", stampPdf: "Timbra PDF", draftLink: "Scarica bozza PNG gratuita con filigrana", liveReady: (d) => `ANTEPRIMA ALPHA LIVE · ${d} DPI PRONTO`, editsSaved: (d) => `BOZZA SALVATA · ${d} DPI PRONTO`, saveCloud: "Salva in libreria", tabAi: "Modalità IA", tabClassic: "Editor Manuale", describeLabel: "Descrivi il tuo timbro" },
  pl: { reset: "Resetuj", freePng: "Szkic PNG", proPng: "Pro PNG", unlockCta: (d) => `Odblokuj czysty PNG ${d} DPI (1 Kredyt)`, vectorSvg: "Wektor SVG", printPdf: "PDF do druku", stampPdf: "Ostempluj PDF", draftLink: "Pobierz darmowy szkic PNG ze znakiem wodnym", liveReady: (d) => `PODGLĄD ALPHA NA ŻYWO · ${d} DPI GOTOWY`, editsSaved: (d) => `SZKIC ZAPISANY · ${d} DPI GOTOWY`, saveCloud: "Zapisz w bibliotece", tabAi: "Tryb AI", tabClassic: "Edytor ręczny", describeLabel: "Opisz swoją pieczątkę" },
  nl: { reset: "Resetten", freePng: "Proef PNG", proPng: "Pro PNG", unlockCta: (d) => `Schone ${d} DPI PNG ontgrendelen (1 Credit)`, vectorSvg: "Vector SVG", printPdf: "Print-PDF", stampPdf: "PDF stempelen", draftLink: "Download gratis proef-PNG met watermerk", liveReady: (d) => `LIVE ALPHA CANVAS · ${d} DPI KLAAR`, editsSaved: (d) => `CONCEPT OPGESLAGEN · ${d} DPI KLAAR`, saveCloud: "Opslaan in bibliotheek", tabAi: "AI-modus", tabClassic: "Handmatig bewerken", describeLabel: "Beschrijf uw stempel" },
  sv: { reset: "Återställ", freePng: "Utkast PNG", proPng: "Pro PNG", unlockCta: (d) => `Lås upp ren ${d} DPI PNG (1 Kredit)`, vectorSvg: "Vektor SVG", printPdf: "Utskrifts-PDF", stampPdf: "Stämpla PDF", draftLink: "Ladda ner gratis utkast PNG med vattenstämpel", liveReady: (d) => `LIVE ALPHA CANVAS · ${d} DPI REDO`, editsSaved: (d) => `UTKAST SPARAT · ${d} DPI REDO`, saveCloud: "Spara i bibliotek", tabAi: "AI-läge", tabClassic: "Manuell redigerare", describeLabel: "Beskriv din stämpel" },
  nb: { reset: "Tilbakestill", freePng: "Utkast PNG", proPng: "Pro PNG", unlockCta: (d) => `Lås opp ren ${d} DPI PNG (1 Kreditt)`, vectorSvg: "Vektor SVG", printPdf: "Utskrifts-PDF", stampPdf: "Stemple PDF", draftLink: "Last ned gratis utkast PNG med vannmerke", liveReady: (d) => `LIVE ALPHA CANVAS · ${d} DPI KLAR`, editsSaved: (d) => `UTKAST LAGRET · ${d} DPI KLAR`, saveCloud: "Lagre i bibliotek", tabAi: "AI-modus", tabClassic: "Manuell redigering", describeLabel: "Beskriv stempelet ditt" },
  da: { reset: "Nulstil", freePng: "Udkast PNG", proPng: "Pro PNG", unlockCta: (d) => `Lås op for ren ${d} DPI PNG (1 Kredit)`, vectorSvg: "Vektor SVG", printPdf: "Print-PDF", stampPdf: "Stempel PDF", draftLink: "Download gratis udkast PNG med vandmærke", liveReady: (d) => `LIVE ALPHA CANVAS · ${d} DPI KLAR`, editsSaved: (d) => `UDKAST GEMT · ${d} DPI KLAR`, saveCloud: "Gem i bibliotek", tabAi: "AI-tilstand", tabClassic: "Manuel editor", describeLabel: "Beskriv dit stempel" },
  fi: { reset: "Palauta", freePng: "Vedos PNG", proPng: "Pro PNG", unlockCta: (d) => `Avaa puhdas ${d} DPI PNG (1 Krediitti)`, vectorSvg: "Vektori SVG", printPdf: "Tulostus-PDF", stampPdf: "Leimaa PDF", draftLink: "Lataa ilmainen vesileimattu vedos PNG", liveReady: (d) => `LIVE ALPHA -ESIKATSELU · ${d} DPI VALMIS`, editsSaved: (d) => `LUONNOS TALLENNETTU · ${d} DPI VALMIS`, saveCloud: "Tallenna kirjastoon", tabAi: "AI-tila", tabClassic: "Manuaalinen muokkaus", describeLabel: "Kuvaile leimasimesi" },
  ja: { reset: "リセット", freePng: "無料下書きPNG", proPng: "高解像度PNG", unlockCta: (d) => `透かしなし ${d} DPI PNGを出力 (1クレジット)`, vectorSvg: "ベクターSVG", printPdf: "印刷用PDF", stampPdf: "PDFに押印", draftLink: "透かし入り下書きPNGを無料ダウンロード", liveReady: (d) => `リアルタイム透過プレビュー · ${d} DPI対応`, editsSaved: (d) => `編集内容を自動保存済み · ${d} DPI対応`, saveCloud: "クラウド保存", tabAi: "AIスマート作成", tabClassic: "手動編集", describeLabel: "印鑑・スタンプ内容を入力" },
  pt: { reset: "Redefinir", freePng: "Rascunho PNG", proPng: "Pro PNG", unlockCta: (d) => `Desbloquear PNG ${d} DPI limpo (1 Crédito)`, vectorSvg: "Vetor SVG", printPdf: "PDF Impressão", stampPdf: "Carimbar PDF", draftLink: "Baixar rascunho PNG gratuito com marca d'água", liveReady: (d) => `CANVAS ALPHA AO VIVO · ${d} DPI PRONTO`, editsSaved: (d) => `RASCUNHO SALVO · ${d} DPI PRONTO`, saveCloud: "Salvar na biblioteca", tabAi: "Modo IA Rápido", tabClassic: "Editor Manual", describeLabel: "Descreva seu carimbo" },
};

const SHAPE_OPTIONS: { id: StampShape; label: string }[] = [
  { id: "circle", label: "Circular Seal" },
  { id: "oval", label: "Oval Stamp" },
  { id: "rectangle", label: "Rect / Date" },
  { id: "hanko", label: "Hanko 丸印" },
  { id: "kakuin", label: "Kakuin 角印" },
  { id: "tax-corporate", label: "Tax / Corp" },
];

const BORDER_OPTIONS: { id: StampBorderStyle; label: string }[] = [
  { id: "double", label: "Double Ring" },
  { id: "single", label: "Single Bold" },
  { id: "stars", label: "Stars Accent" },
  { id: "dashed", label: "Dashed Inner" },
];

const FONT_OPTIONS: { id: StampFontStyle; label: string }[] = [
  { id: "serif", label: "Editorial Serif" },
  { id: "sans", label: "Modern Sans" },
  { id: "mincho", label: "Mincho 明朝" },
  { id: "gothic", label: "Gothic ゴシック" },
  { id: "mono", label: "Dater Mono" },
];

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function StampStudio({ initialConfig, presetSlug, presetTitle, locale = "en" }: StampStudioProps) {
  const uiText = STUDIO_UI[locale] || STUDIO_UI.en;
  const mergedInitial: StampConfig = {
    ...DEFAULT_STAMP_CONFIG,
    ...initialConfig,
  };

  const [config, setConfig] = useState<StampConfig>(mergedInitial);
  const [logoImg, setLogoImg] = useState<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<{ text: string; isError?: boolean } | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [paywallLabel, setPaywallLabel] = useState("Clean 600 DPI PNG, Vector SVG & PDF Stamping");
  const [paywallPreviewSrc, setPaywallPreviewSrc] = useState<string | null>(null);
  const draftKey = `sb_draft_${presetSlug || "home"}`;
  const hydratedRef = useRef(false);

  useEffect(() => {
    if (!paywallOpen) return;
    try {
      const off = document.createElement("canvas");
      renderStampToCanvas(off, config, { sizePx: 360, logoImage: logoImg, watermark: true });
      setPaywallPreviewSrc(off.toDataURL("image/png"));
    } catch {
      setPaywallPreviewSrc(null);
    }
  }, [paywallOpen, config, logoImg]);

  useEffect(() => {
    const saved = loadDraftState<Partial<StampConfig>>(draftKey);
    if (saved && typeof saved === "object") {
      setConfig((prev) => ({ ...prev, ...saved, logoDataUrl: prev.logoDataUrl ?? null }));
    }
    hydratedRef.current = true;
  }, [draftKey]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    const { logoDataUrl: _omit, ...storable } = config;
    void _omit;
    saveDraftState(draftKey, storable);
  }, [draftKey, config]);
  const [studioTab, setStudioTab] = useState<"ai" | "classic">("classic");
  const [editedOnce, setEditedOnce] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiNotes, setAiNotes] = useState<string[]>([]);
  const [aiSource, setAiSource] = useState<string | null>(null);
  const [refHint, setRefHint] = useState<{ aspectRatio: number; dominantHex: string; fileName: string } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const AI_STAMP_SAMPLES = [
    { label: "Tokyo Kakuin 角印", prompt: "Tokyo K.K. Yamada Trading (株式会社山田商事之印) square Kakuin stamp, traditional Mincho, vermilion ink with vintage distressed texture" },
    { label: "Berlin GmbH Tax Seal", prompt: "Berlin Mustermann Tech GmbH corporate tax stamp with USt-IdNr DE298441203, royal cobalt blue, clean double border" },
    { label: "Paris SARL SIRET", prompt: "Paris Atelier Lumière SARL tampon entreprise with SIRET 842 190 314 00027, archival black, rectangular corporate style" },
    { label: "US Notary Round Seal", prompt: "State of California Notary Public round double-ring star seal for Elena Vance, navy blue, crisp serif" },
  ];

  const handleRefPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = typeof reader.result === "string" ? reader.result : "";
      if (!url) return;
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = 24;
        c.height = 24;
        const ctx = c.getContext("2d");
        let dominantHex = "#c42b23";
        if (ctx) {
          ctx.drawImage(img, 0, 0, 24, 24);
          const data = ctx.getImageData(0, 0, 24, 24).data;
          let rSum = 0, gSum = 0, bSum = 0, n = 0;
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
            if (a > 120 && !(r > 235 && g > 235 && b > 235)) {
              rSum += r; gSum += g; bSum += b; n += 1;
            }
          }
          if (n > 0) {
            const toHex = (v: number) => Math.round(v / n).toString(16).padStart(2, "0");
            dominantHex = `#${toHex(rSum)}${toHex(gSum)}${toHex(bSum)}`;
          }
        }
        const ratio = Number((img.width / Math.max(1, img.height)).toFixed(2));
        setRefHint({ aspectRatio: ratio, dominantHex, fileName: file.name });
        setStatus({ text: `Analyzed reference stamp (${file.name} · ratio ${ratio} · ink ${dominantHex}). Click Generate to recreate.` });
      };
      img.src = url;
    };
    reader.readAsDataURL(file);
  };

  const handleAiGenerateStamp = async (overridePrompt?: string) => {
    const promptToSend = (overridePrompt ?? aiPrompt).trim();
    if (!promptToSend && !refHint) {
      setStatus({ text: "Describe the stamp you want or upload a reference stamp photo.", isError: true });
      return;
    }
    setBusy("ai");
    setStatus(null);
    try {
      const res = await fetch("/api/ai/stamp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: promptToSend, imageHint: refHint || undefined }),
      });
      const data = (await res.json()) as {
        shape?: StampShape;
        topText?: string;
        bottomText?: string;
        centerText?: string;
        subText?: string;
        inkColor?: string;
        borderStyle?: StampBorderStyle;
        fontStyle?: StampFontStyle;
        distress?: number;
        hankoDirection?: "vertical" | "horizontal";
        designNotes?: string[];
        source?: string;
        error?: string;
      };
      if (!res.ok || data.error) {
        setStatus({ text: data.error || "Unable to generate stamp.", isError: true });
        return;
      }
      setConfig((prev) => ({
        ...prev,
        shape: data.shape || prev.shape,
        topText: data.topText ?? prev.topText,
        bottomText: data.bottomText ?? prev.bottomText,
        centerLine1: data.centerText ?? prev.centerLine1,
        centerLine2: data.subText ?? prev.centerLine2,
        inkColor: data.inkColor || prev.inkColor,
        borderStyle: data.borderStyle || prev.borderStyle,
        fontStyle: data.fontStyle || prev.fontStyle,
        grunge: typeof data.distress === "number" ? data.distress : prev.grunge,
        hankoDirection: data.hankoDirection || prev.hankoDirection,
      }));
      setAiNotes(Array.isArray(data.designNotes) ? data.designNotes : []);
      setAiSource(data.source || "ai");
      setStatus({ text: "AI applied your layout to the live canvas! Export now or switch to Classic Manual Mode to fine-tune." });
    } catch {
      setStatus({ text: "Network error while generating stamp.", isError: true });
    } finally {
      setBusy(null);
    }
  };

  useEffect(() => {
    if (!canvasRef.current) return;
    renderStampToCanvas(canvasRef.current, config, {
      sizePx: 640,
      logoImage: logoImg,
      watermark: false,
    });
  }, [config, logoImg]);

  const updateField = <K extends keyof StampConfig>(key: K, value: StampConfig[K]) => {
    setEditedOnce(true);
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : null;
      if (!dataUrl) return;
      const img = new Image();
      img.onload = () => {
        setLogoImg(img);
        updateField("logoDataUrl", dataUrl);
        setStatus({ text: `Loaded emblem: ${file.name}` });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const ensureSessionAndDeduct = async (reason: string, deliverableLabel: string): Promise<boolean> => {
    const meRes = await fetch("/api/auth/me");
    const meData = (await meRes.json()) as { user?: { id: string; credits: number } | null };

    if (!meData.user) {
      const guestRes = await fetch("/api/auth/guest", { method: "POST" });
      if (!guestRes.ok) {
        setStatus({ text: "Sign in or visit /auth to use Pro export credits.", isError: true });
        return false;
      }
      window.dispatchEvent(new Event("sb-auth-updated"));
    }

    const deductRes = await fetch("/api/credits/deduct", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 1, reason, referenceId: presetSlug || "studio" }),
    });

    if (deductRes.status === 402) {
      setPaywallLabel(deliverableLabel);
      setPaywallOpen(true);
      setStatus({
        text: "Unlock clean 600 DPI PNG, Vector SVG & PDF stamping with a permanent one-time pack from $19 (your design is saved).",
        isError: true,
      });
      return false;
    }
    if (!deductRes.ok) {
      setStatus({ text: "Could not verify export credits. Please try again.", isError: true });
      return false;
    }

    window.dispatchEvent(new Event("sb-auth-updated"));
    return true;
  };

  const handleFreePng = () => {
    const offscreen = document.createElement("canvas");
    renderStampToCanvas(offscreen, config, {
      sizePx: 480,
      logoImage: logoImg,
      watermark: true,
    });
    offscreen.toBlob((blob) => {
      if (!blob) return;
      triggerDownload(blob, `stampbeam-${presetSlug || config.shape}-draft.png`);
      trackFunnelEvent("preview_generated", { shape: config.shape, preset: presetSlug || "home" });
      setStatus({ text: "Downloaded free watermarked draft PNG. Unlock clean 600 DPI & Vector SVG from $19." });
    }, "image/png");
  };

  const handleProPng = async () => {
    setBusy("png");
    setStatus(null);
    try {
      const ok = await ensureSessionAndDeduct(`png_${config.dpi}dpi`, `Clean ${config.dpi} DPI Transparent PNG Seal`);
      if (!ok) return;
      const offscreen = document.createElement("canvas");
      renderStampToCanvas(offscreen, config, {
        sizePx: config.dpi === 600 ? 2200 : 1200,
        logoImage: logoImg,
        watermark: false,
      });
      await new Promise<void>((resolve) => {
        offscreen.toBlob((blob) => {
          if (blob) {
            triggerDownload(blob, `stampbeam-${presetSlug || config.shape}-${config.dpi}dpi.png`);
          }
          resolve();
        }, "image/png");
      });
      setStatus({ text: `Exported clean ${config.dpi} DPI transparent PNG (1 credit used).` });
    } finally {
      setBusy(null);
    }
  };

  const handleVectorSvg = async () => {
    setBusy("svg");
    setStatus(null);
    try {
      const ok = await ensureSessionAndDeduct("vector_svg", "Mathematical Laser-Ready Vector SVG Seal");
      if (!ok) return;
      const svgMarkup = renderStampToSvg(config);
      const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
      triggerDownload(blob, `stampbeam-${presetSlug || config.shape}-vector.svg`);
      setStatus({ text: "Exported mathematical Vector SVG (1 credit used)." });
    } finally {
      setBusy(null);
    }
  };

  const handlePrintPdf = async () => {
    setBusy("pdf");
    setStatus(null);
    try {
      const ok = await ensureSessionAndDeduct(`print_pdf_${config.dpi}dpi`, `Clean ${config.dpi} DPI Print-Ready PDF Seal`);
      if (!ok) return;
      const offscreen = document.createElement("canvas");
      renderStampToCanvas(offscreen, config, {
        sizePx: config.dpi === 600 ? 1800 : 1200,
        logoImage: logoImg,
        watermark: false,
      });
      const pngDataUrl = offscreen.toDataURL("image/png");
      const pngBytes = await fetch(pngDataUrl).then((r) => r.arrayBuffer());

      const pdfDoc = await PDFDocument.create();
      pdfDoc.setTitle(`StampBeam — ${presetTitle || config.centerLine1 || "Custom Seal"}`);
      pdfDoc.setCreator("StampBeam (stampbeam.org)");

      const pngEmbed = await pdfDoc.embedPng(pngBytes);
      const pageWidth = 420;
      const pageHeight = 420;
      const page = pdfDoc.addPage([pageWidth, pageHeight]);
      const scaled = pngEmbed.scaleToFit(320, 320);

      page.drawImage(pngEmbed, {
        x: (pageWidth - scaled.width) / 2,
        y: (pageHeight - scaled.height) / 2,
        width: scaled.width,
        height: scaled.height,
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
      triggerDownload(blob, `stampbeam-${presetSlug || config.shape}-print.pdf`);
      setStatus({ text: `Exported ${config.dpi} DPI print-ready PDF sheet (1 credit used).` });
    } catch {
      setStatus({ text: "PDF generation failed in this browser.", isError: true });
    } finally {
      setBusy(null);
    }
  };

  const handleStampExistingPdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy("stamp-pdf");
    setStatus(null);
    try {
      const ok = await ensureSessionAndDeduct("stamp_existing_pdf", `Stamp Clean Seal onto "${file.name}"`);
      if (!ok) return;
      const existingBytes = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(existingBytes);
      const offscreen = document.createElement("canvas");
      renderStampToCanvas(offscreen, config, {
        sizePx: 1200,
        logoImage: logoImg,
        watermark: false,
      });
      const pngDataUrl = offscreen.toDataURL("image/png");
      const pngBytes = await fetch(pngDataUrl).then((r) => r.arrayBuffer());
      const pngEmbed = await pdfDoc.embedPng(pngBytes);

      const pages = pdfDoc.getPages();
      const targetPage = pages[pages.length - 1];
      if (targetPage) {
        const { width } = targetPage.getSize();
        const scaled = pngEmbed.scaleToFit(148, 148);
        targetPage.drawImage(pngEmbed, {
          x: Math.max(24, width - scaled.width - 42),
          y: 44,
          width: scaled.width,
          height: scaled.height,
          opacity: 0.92,
        });
      }

      const outBytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(outBytes)], { type: "application/pdf" });
      const baseName = file.name.replace(/\.pdf$/i, "");
      triggerDownload(blob, `${baseName}-stamped.pdf`);
      setStatus({ text: `Stamped "${file.name}" locally in your browser (0 bytes uploaded).` });
    } catch {
      setStatus({ text: "Could not read this PDF file (ensure it is an unencrypted PDF).", isError: true });
    } finally {
      setBusy(null);
    }
  };

  const handleSaveCloud = async () => {
    setBusy("save");
    setStatus(null);
    try {
      const meRes = await fetch("/api/auth/me");
      const meData = (await meRes.json()) as { user?: { id: string } | null };
      if (!meData.user) {
        const guestRes = await fetch("/api/auth/guest", { method: "POST" });
        if (!guestRes.ok) {
          setStatus({ text: "Sign in on /auth to save stamps to your library.", isError: true });
          return;
        }
        window.dispatchEvent(new Event("sb-auth-updated"));
      }

      const offscreen = document.createElement("canvas");
      renderStampToCanvas(offscreen, config, {
        sizePx: 640,
        logoImage: logoImg,
        watermark: true,
      });
      const pngDataUrl = offscreen.toDataURL("image/png");
      const { logoDataUrl: _omit, ...storableConfig } = config;
      void _omit;

      const resp = await fetch("/api/stamps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: presetTitle || config.topText || config.centerLine1 || "Custom Stamp",
          shape: config.shape,
          presetSlug: presetSlug || null,
          config: storableConfig,
          pngDataUrl,
        }),
      });

      if (!resp.ok) {
        const err = (await resp.json().catch(() => ({}))) as { error?: string };
        setStatus({ text: err.error || "Unable to archive stamp.", isError: true });
        return;
      }

      setStatus({
        text: "Saved editable draft to your Cloud Library (watermarked preview). Unlock clean 600 DPI PNG/SVG in the studio anytime.",
      });
    } finally {
      setBusy(null);
    }
  };

  const isAsianSeal = config.shape === "hanko" || config.shape === "kakuin";

  return (
    <div id="studio" className="sb-studio-grid">
      {/* Left: Sticky Live Canvas & High-Conversion Single Primary CTA Hierarchy */}
      <div className="sb-panel sb-canvas-panel">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <span className="sb-live-pill">
            <span className="sb-live-dot" aria-hidden="true" />
            <span>
              {editedOnce
                ? uiText.editsSaved(config.dpi)
                : uiText.liveReady(config.dpi)}
            </span>
          </span>
          <button
            type="button"
            className="sb-btn sb-btn-ghost"
            style={{ minHeight: 32, padding: "2px 8px", fontSize: 12.5 }}
            onClick={() => {
              setConfig(mergedInitial);
              setLogoImg(null);
              setEditedOnce(false);
              setStatus({ text: "Reset studio to default preset." });
            }}
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>{uiText.reset}</span>
          </button>
        </div>

        <div className="sb-canvas-stage">
          <canvas
            ref={canvasRef}
            className="sb-canvas"
            aria-label="Interactive StampBeam live stamp canvas"
          />
        </div>

        {/* Single Dominant Hero CTA + Compact 3-Format Secondary Bar + Quiet Free Draft Link */}
        <div className="sb-cta-stack">
          <button
            type="button"
            className="sb-btn sb-btn-primary sb-cta-hero"
            onClick={handleProPng}
            disabled={busy !== null}
          >
            <Lock size={15} aria-hidden="true" />
            <span>{busy === "png" ? "Rendering..." : uiText.unlockCta(config.dpi)}</span>
          </button>

          <div className="sb-cta-secondary-3">
            <button
              type="button"
              className="sb-btn sb-btn-secondary"
              onClick={handleVectorSvg}
              disabled={busy !== null}
            >
              <FileCode size={15} aria-hidden="true" />
              <span>{busy === "svg" ? "Building..." : uiText.vectorSvg}</span>
            </button>

            <button
              type="button"
              className="sb-btn sb-btn-secondary"
              onClick={handlePrintPdf}
              disabled={busy !== null}
            >
              <FileText size={15} aria-hidden="true" />
              <span>{busy === "pdf" ? "Generating..." : uiText.printPdf}</span>
            </button>

            <label
              className="sb-btn sb-btn-secondary"
              style={{ cursor: busy ? "not-allowed" : "pointer", textAlign: "center" }}
            >
              <Upload size={15} aria-hidden="true" />
              <span>{busy === "stamp-pdf" ? "Stamping..." : uiText.stampPdf}</span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                disabled={busy !== null}
                onChange={handleStampExistingPdf}
                style={{ display: "none" }}
              />
            </label>
          </div>

          <div className="sb-quiet-row">
            <button
              type="button"
              className="sb-quiet-link"
              onClick={handleFreePng}
              disabled={busy !== null}
            >
              <Download size={13} aria-hidden="true" />
              <span>{uiText.draftLink}</span>
            </button>
            <button
              type="button"
              className="sb-quiet-link"
              onClick={handleSaveCloud}
              disabled={busy !== null}
            >
              <CloudUpload size={13} aria-hidden="true" />
              <span>{busy === "save" ? "Saving..." : uiText.saveCloud}</span>
            </button>
          </div>
        </div>

        {status && (
          <div className={`sb-status-banner ${status.isError ? "sb-status-error" : ""}`}>
            {status.text}
          </div>
        )}
      </div>

      {/* Right: Direct Stamp Editor First + AI Smart Mode Second */}
      <div className="sb-panel">
        <div
          role="tablist"
          aria-label="Stamp Editor Mode"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 4,
            padding: 4,
            background: "#f1f3f6",
            border: "1px solid #e5e7eb",
            borderRadius: 11,
            marginBottom: 14,
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={studioTab === "classic"}
            onClick={() => setStudioTab("classic")}
            style={{
              minHeight: 38,
              borderRadius: 8,
              border: studioTab === "classic" ? "1px solid rgba(11,13,18,0.08)" : "1px solid transparent",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: 13.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              background: studioTab === "classic" ? "#ffffff" : "transparent",
              color: studioTab === "classic" ? "#0b0d12" : "#525866",
              boxShadow: studioTab === "classic" ? "0 1px 3px rgba(11,13,18,0.08)" : "none",
              transition: "all 0.15s ease",
            }}
          >
            <SlidersHorizontal size={14} aria-hidden="true" style={{ flexShrink: 0 }} />
            <span style={{ whiteSpace: "nowrap" }}>{uiText.tabClassic}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={studioTab === "ai"}
            onClick={() => setStudioTab("ai")}
            style={{
              minHeight: 38,
              borderRadius: 8,
              border: studioTab === "ai" ? "1px solid rgba(11,13,18,0.08)" : "1px solid transparent",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: 13.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              background: studioTab === "ai" ? "#ffffff" : "transparent",
              color: studioTab === "ai" ? "#0b0d12" : "#525866",
              boxShadow: studioTab === "ai" ? "0 1px 3px rgba(11,13,18,0.08)" : "none",
              transition: "all 0.15s ease",
            }}
          >
            <Sparkles size={14} aria-hidden="true" style={{ flexShrink: 0, color: studioTab === "ai" ? "#b91c1c" : "currentColor" }} />
            <span style={{ whiteSpace: "nowrap" }}>{uiText.tabAi}</span>
          </button>
        </div>

        {studioTab === "ai" ? (
          <div>
            <div className="sb-field-group">
              <label className="sb-label" htmlFor="sb-ai-prompt">
                {uiText.describeLabel}
              </label>
              <textarea
                id="sb-ai-prompt"
                rows={3}
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="e.g. Tokyo Yamada Trading square Kakuin in vermilion, or Berlin GmbH seal with USt-IdNr DE298441203"
                style={{
                  width: "100%",
                  fontSize: 15,
                  padding: "11px 13px",
                  borderRadius: 10,
                  border: "1px solid var(--sb-border-strong)",
                  background: "#fff",
                  color: "var(--sb-ink)",
                  fontFamily: "inherit",
                  resize: "vertical",
                }}
              />
            </div>

            <div className="sb-field-group">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {AI_STAMP_SAMPLES.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      setAiPrompt(s.prompt);
                      void handleAiGenerateStamp(s.prompt);
                    }}
                    style={{
                      padding: "6px 11px",
                      borderRadius: 999,
                      border: "1px solid #e5e7eb",
                      background: "#f8f9fb",
                      color: "#374151",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <details style={{ marginBottom: 14 }}>
              <summary style={{ fontSize: 12.5, fontWeight: 600, color: "var(--sb-ink-muted)", cursor: "pointer" }}>
                Match an existing stamp photo (optional)
              </summary>
              <div style={{ marginTop: 8 }}>
                <input
                  id="sb-ref-photo"
                  type="file"
                  accept="image/*"
                  onChange={handleRefPhotoUpload}
                  style={{ fontSize: 13.5, width: "100%" }}
                />
                {refHint && (
                  <div style={{ marginTop: 6, fontSize: 12, display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 14, height: 14, borderRadius: 4, background: refHint.dominantHex, display: "inline-block", border: "1px solid #0002" }} />
                    <span>{refHint.fileName} · {refHint.dominantHex}</span>
                  </div>
                )}
              </div>
            </details>

            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button
                type="button"
                className="sb-btn sb-btn-primary"
                style={{ width: "100%", minHeight: 44 }}
                disabled={busy !== null}
                onClick={() => void handleAiGenerateStamp()}
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>{busy === "ai" ? "Designing..." : "Generate Stamp"}</span>
              </button>
            </div>

            {aiNotes.length > 0 && (
              <div
                style={{
                  marginTop: 14,
                  padding: 12,
                  borderRadius: 10,
                  background: "rgba(196,43,35,0.06)",
                  border: "1px solid rgba(196,43,35,0.18)",
                  fontSize: 13,
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: 6 }}>
                  AI Typography &amp; Print Notes {aiSource === "ai" ? "(Live AI)" : "(Instant Smart Engine)"}
                </div>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {aiNotes.map((n, i) => (
                    <li key={i} style={{ marginBottom: 4 }}>{n}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
        <>
        <div className="sb-field-group">
          <label className="sb-label">1. Stamp Shape</label>
          <div className="sb-shape-pills">
            {SHAPE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`sb-pill-btn ${config.shape === opt.id ? "sb-pill-btn-active" : ""}`}
                onClick={() => updateField("shape", opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {config.shape === "hanko" && (
          <div className="sb-field-group">
            <label className="sb-label">Hanko Writing Direction</label>
            <div className="sb-field-row-2">
              <button
                type="button"
                className={`sb-pill-btn ${config.hankoDirection !== "horizontal" ? "sb-pill-btn-active" : ""}`}
                onClick={() => updateField("hankoDirection", "vertical")}
              >
                Vertical (縦書き)
              </button>
              <button
                type="button"
                className={`sb-pill-btn ${config.hankoDirection === "horizontal" ? "sb-pill-btn-active" : ""}`}
                onClick={() => updateField("hankoDirection", "horizontal")}
              >
                Horizontal (横書き)
              </button>
            </div>
          </div>
        )}

        {!isAsianSeal && (
          <div className="sb-field-group sb-field-row-2">
            <div>
              <label htmlFor="sb-top-text" className="sb-label">
                {config.shape === "tax-corporate" ? "Company Legal Name" : "Top Curved / Header Text"}
              </label>
              <input
                id="sb-top-text"
                type="text"
                className="sb-input"
                value={config.topText}
                onChange={(e) => updateField("topText", e.target.value)}
                placeholder="COMPANY NAME"
              />
            </div>
            <div>
              <label htmlFor="sb-bottom-text" className="sb-label">
                {config.shape === "tax-corporate" ? "Tax ID (USt-IdNr / SIRET / CNPJ)" : "Bottom Text"}
              </label>
              <input
                id="sb-bottom-text"
                type="text"
                className="sb-input"
                value={config.bottomText}
                onChange={(e) => updateField("bottomText", e.target.value)}
                placeholder="CITY • REG NO."
              />
            </div>
          </div>
        )}

        <div className="sb-field-group">
          <div>
            <label htmlFor="sb-center-1" className="sb-label">
              {config.shape === "hanko"
                ? "Hanko Name (Kanji / Kana / Latin)"
                : config.shape === "kakuin"
                  ? "Kakuin Characters (3-Column Grid)"
                  : config.shape === "tax-corporate"
                    ? "Address Line 1"
                    : "Center Headline"}
            </label>
            <input
              id="sb-center-1"
              type="text"
              className="sb-input"
              value={config.centerLine1}
              onChange={(e) => updateField("centerLine1", e.target.value)}
            />
          </div>

          {!isAsianSeal && (
            <div className="sb-field-row-2">
              <div>
                <label htmlFor="sb-center-2" className="sb-label">
                  {config.shape === "tax-corporate" ? "Address / Phone Line 2" : "Center Line 2"}
                </label>
                <input
                  id="sb-center-2"
                  type="text"
                  className="sb-input"
                  value={config.centerLine2}
                  onChange={(e) => updateField("centerLine2", e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="sb-center-3" className="sb-label">
                  {config.shape === "tax-corporate" ? "Registry / RCS / HRB" : "Center Line 3"}
                </label>
                <input
                  id="sb-center-3"
                  type="text"
                  className="sb-input"
                  value={config.centerLine3}
                  onChange={(e) => updateField("centerLine3", e.target.value)}
                />
              </div>
            </div>
          )}
        </div>

        <div className="sb-field-group">
          <label className="sb-label">Ink Color</label>
          <div className="sb-swatches">
            {INK_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                aria-label={preset.name}
                title={preset.name}
                className={`sb-swatch ${config.inkColor.toLowerCase() === preset.hex ? "sb-swatch-active" : ""}`}
                onClick={() => updateField("inkColor", preset.hex)}
              >
                <span className="sb-swatch-dot" style={{ backgroundColor: preset.hex }} />
              </button>
            ))}
            <input
              type="color"
              aria-label="Custom ink color"
              value={config.inkColor}
              onChange={(e) => updateField("inkColor", e.target.value)}
              style={{ width: 40, height: 40, border: "1px solid var(--sb-border-strong)", borderRadius: 8, padding: 2, cursor: "pointer" }}
            />
          </div>
        </div>

        <details className="sb-optional-drawer">
          <summary>
            <span>Advanced Style · Border, Font, Distress, Tilt &amp; Center Logo</span>
            <span style={{ fontSize: 11.5, color: "#6b7280" }}>{config.dpi} DPI</span>
          </summary>
          <div style={{ marginTop: 12, display: "grid", gap: 12 }}>
            <div className="sb-field-row-2">
              <div>
                <label htmlFor="sb-border" className="sb-label">Border Style</label>
                <select
                  id="sb-border"
                  className="sb-select"
                  value={config.borderStyle}
                  onChange={(e) => updateField("borderStyle", e.target.value as StampBorderStyle)}
                >
                  {BORDER_OPTIONS.map((b) => (
                    <option key={b.id} value={b.id}>{b.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="sb-font" className="sb-label">Typography</label>
                <select
                  id="sb-font"
                  className="sb-select"
                  value={config.fontStyle}
                  onChange={(e) => updateField("fontStyle", e.target.value as StampFontStyle)}
                >
                  {FONT_OPTIONS.map((f) => (
                    <option key={f.id} value={f.id}>{f.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sb-field-row-2">
              <div>
                <label htmlFor="sb-grunge" className="sb-label">Distressed Ink Texture ({config.grunge}%)</label>
                <input
                  id="sb-grunge"
                  type="range"
                  min={0}
                  max={100}
                  value={config.grunge}
                  onChange={(e) => updateField("grunge", Number(e.target.value))}
                  className="sb-range"
                />
              </div>
              <div>
                <label htmlFor="sb-rotation" className="sb-label">Hand-Pressed Tilt ({config.rotation}°)</label>
                <input
                  id="sb-rotation"
                  type="range"
                  min={-15}
                  max={15}
                  value={config.rotation}
                  onChange={(e) => updateField("rotation", Number(e.target.value))}
                  className="sb-range"
                />
              </div>
            </div>

            <div className="sb-field-row-2">
              <div>
                <label htmlFor="sb-dpi" className="sb-label">Export Resolution</label>
                <select
                  id="sb-dpi"
                  className="sb-select"
                  value={config.dpi}
                  onChange={(e) => updateField("dpi", Number(e.target.value) as 300 | 600)}
                >
                  <option value={300}>300 DPI (Standard Print)</option>
                  <option value={600}>600 DPI (Ultra-Crisp Laser)</option>
                </select>
              </div>
              <div>
                <label htmlFor="sb-logo-upload" className="sb-label">Center Logo / Emblem</label>
                <div style={{ display: "flex", gap: 8 }}>
                  <label
                    htmlFor="sb-logo-upload"
                    className="sb-btn sb-btn-secondary"
                    style={{ flex: 1, fontSize: 13 }}
                  >
                    <Upload size={14} aria-hidden="true" />
                    <span>{logoImg ? "Change Logo" : "Upload PNG/SVG"}</span>
                  </label>
                  <input
                    id="sb-logo-upload"
                    type="file"
                    accept="image/png,image/svg+xml,image/webp"
                    onChange={handleLogoUpload}
                    style={{ display: "none" }}
                  />
                  {logoImg && (
                    <button
                      type="button"
                      className="sb-btn sb-btn-ghost"
                      onClick={() => {
                        setLogoImg(null);
                        updateField("logoDataUrl", null);
                      }}
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </details>
        </>
        )}
      </div>

      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
        deliverableLabel={paywallLabel}
        previewImageSrc={paywallPreviewSrc}
        previewSummary={{
          badge: `${config.shape.toUpperCase()} · ${config.dpi} DPI ALPHA + VECTOR SVG`,
          headline: presetTitle || config.topText || config.centerLine1 || "Custom Digital Seal",
          lines: [
            `✓ Top/Header: ${config.topText || config.centerLine1 || "Configured"}`,
            `✓ Output: Clean ${config.dpi} DPI PNG + CO2 Laser SVG + Print PDF`,
            "✓ True Transparent Background (Zero White Box)",
          ],
          watermarkText: "WATERMARK REMOVED ON UNLOCK",
        }}
        onFallbackDraft={handleFreePng}
        fallbackDraftLabel="Download Free Watermarked Draft PNG First"
      />
    </div>
  );
}
