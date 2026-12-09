"use client";

import { useEffect, useRef, useState } from "react";
import { CloudUpload, Download, FileCode, FileText, RotateCcw, Sparkles, Upload } from "lucide-react";
import { PDFDocument } from "pdf-lib";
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
}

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

export function StampStudio({ initialConfig, presetSlug, presetTitle }: StampStudioProps) {
  const mergedInitial: StampConfig = {
    ...DEFAULT_STAMP_CONFIG,
    ...initialConfig,
  };

  const [config, setConfig] = useState<StampConfig>(mergedInitial);
  const [logoImg, setLogoImg] = useState<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<{ text: string; isError?: boolean } | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    renderStampToCanvas(canvasRef.current, config, {
      sizePx: 640,
      logoImage: logoImg,
      watermark: false,
    });
  }, [config, logoImg]);

  const updateField = <K extends keyof StampConfig>(key: K, value: StampConfig[K]) => {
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

  const ensureSessionAndDeduct = async (reason: string): Promise<boolean> => {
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
      setStatus({
        text: "You have 0 credits left. Pick a one-time credit pack on the Pricing page.",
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
      triggerDownload(blob, `stampbeam-${presetSlug || config.shape}-150dpi.png`);
      setStatus({ text: "Downloaded 150 DPI transparent PNG." });
    }, "image/png");
  };

  const handleProPng = async () => {
    setBusy("png");
    setStatus(null);
    try {
      const ok = await ensureSessionAndDeduct(`png_${config.dpi}dpi`);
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
      const ok = await ensureSessionAndDeduct("vector_svg");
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
      const ok = await ensureSessionAndDeduct(`print_pdf_${config.dpi}dpi`);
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
        watermark: false,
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

      setStatus({ text: "Saved to your Cloud Library! Open Library to access or re-download." });
    } finally {
      setBusy(null);
    }
  };

  const isAsianSeal = config.shape === "hanko" || config.shape === "kakuin";

  return (
    <div id="studio" className="sb-studio-grid">
      {/* Left: Live Canvas & Export Bar */}
      <div className="sb-panel">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 700, color: "var(--sb-ink-soft)" }}>
            LIVE ALPHA CANVAS • {config.dpi} DPI READY
          </span>
          <button
            type="button"
            className="sb-btn sb-btn-ghost"
            style={{ minHeight: 36, padding: "4px 10px", fontSize: 13 }}
            onClick={() => {
              setConfig(mergedInitial);
              setLogoImg(null);
              setStatus({ text: "Reset studio to default preset." });
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="sb-canvas-stage">
          <canvas
            ref={canvasRef}
            className="sb-canvas"
            aria-label="Interactive StampBeam live stamp canvas"
          />
        </div>

        <div className="sb-export-bar">
          <button
            type="button"
            className="sb-btn sb-btn-secondary"
            onClick={handleFreePng}
            disabled={busy !== null}
          >
            <Download size={16} aria-hidden="true" />
            <span>Free PNG (150 DPI)</span>
          </button>

          <button
            type="button"
            className="sb-btn sb-btn-primary"
            onClick={handleProPng}
            disabled={busy !== null}
          >
            <Sparkles size={16} aria-hidden="true" />
            <span>{busy === "png" ? "Rendering..." : `Pro PNG (${config.dpi} DPI)`}</span>
          </button>

          <button
            type="button"
            className="sb-btn sb-btn-secondary"
            onClick={handleVectorSvg}
            disabled={busy !== null}
          >
            <FileCode size={16} aria-hidden="true" />
            <span>{busy === "svg" ? "Building..." : "Vector SVG"}</span>
          </button>

          <button
            type="button"
            className="sb-btn sb-btn-secondary"
            onClick={handlePrintPdf}
            disabled={busy !== null}
          >
            <FileText size={16} aria-hidden="true" />
            <span>{busy === "pdf" ? "Generating..." : "Print PDF"}</span>
          </button>
        </div>

        <div style={{ marginTop: 10 }}>
          <button
            type="button"
            className="sb-btn sb-btn-secondary"
            style={{ width: "100%" }}
            onClick={handleSaveCloud}
            disabled={busy !== null}
          >
            <CloudUpload size={16} aria-hidden="true" />
            <span>{busy === "save" ? "Saving to Library..." : "Save to Cloud Library (D1 + R2)"}</span>
          </button>
        </div>

        {status && (
          <div className={`sb-status-banner ${status.isError ? "sb-status-error" : ""}`}>
            {status.text}
          </div>
        )}
      </div>

      {/* Right: Studio Controls */}
      <div className="sb-panel">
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

        <div className="sb-field-group sb-field-row-2">
          <div>
            <label htmlFor="sb-border" className="sb-label">
              Border Style
            </label>
            <select
              id="sb-border"
              className="sb-select"
              value={config.borderStyle}
              onChange={(e) => updateField("borderStyle", e.target.value as StampBorderStyle)}
            >
              {BORDER_OPTIONS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sb-font" className="sb-label">
              Typography
            </label>
            <select
              id="sb-font"
              className="sb-select"
              value={config.fontStyle}
              onChange={(e) => updateField("fontStyle", e.target.value as StampFontStyle)}
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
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
              style={{ width: 44, height: 44, border: "1px solid var(--sb-border-strong)", borderRadius: 8, padding: 2, cursor: "pointer" }}
            />
          </div>
        </div>

        <div className="sb-field-group sb-field-row-2">
          <div>
            <label htmlFor="sb-grunge" className="sb-label">
              Distressed Ink Texture ({config.grunge}%)
            </label>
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
            <label htmlFor="sb-rotation" className="sb-label">
              Hand-Pressed Tilt ({config.rotation}°)
            </label>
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

        <div className="sb-field-group sb-field-row-2">
          <div>
            <label htmlFor="sb-dpi" className="sb-label">
              Export Resolution
            </label>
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
            <label htmlFor="sb-logo-upload" className="sb-label">
              Center Logo / Emblem
            </label>
            <div style={{ display: "flex", gap: 8 }}>
              <label
                htmlFor="sb-logo-upload"
                className="sb-btn sb-btn-secondary"
                style={{ flex: 1, fontSize: 14 }}
              >
                <Upload size={15} aria-hidden="true" />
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
    </div>
  );
}
