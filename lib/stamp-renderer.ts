export type StampShape =
  | "circle"
  | "oval"
  | "rectangle"
  | "hanko"
  | "kakuin"
  | "tax-corporate";

export type StampBorderStyle = "double" | "single" | "stars" | "dashed";
export type StampFontStyle = "serif" | "sans" | "mincho" | "gothic" | "mono";
export type HankoDirection = "vertical" | "horizontal";

export interface StampConfig {
  shape: StampShape;
  topText: string;
  bottomText: string;
  centerLine1: string;
  centerLine2: string;
  centerLine3: string;
  borderStyle: StampBorderStyle;
  inkColor: string;
  grunge: number; // 0 to 100
  fontStyle: StampFontStyle;
  dpi: 300 | 600;
  rotation: number; // -15 to 15 degrees
  hankoDirection?: HankoDirection;
  logoDataUrl?: string | null;
}

export const INK_PRESETS = [
  { id: "cinnabar", name: "Cinnabar Red", hex: "#c42b23" },
  { id: "cobalt", name: "Royal Cobalt", hex: "#1d4ed8" },
  { id: "sumi", name: "Archival Black", hex: "#1b1a18" },
  { id: "forest", name: "Forest Green", hex: "#166534" },
  { id: "violet", name: "Imperial Violet", hex: "#6d28d9" },
] as const;

export const DEFAULT_STAMP_CONFIG: StampConfig = {
  shape: "circle",
  topText: "STAMPBEAM DESIGN STUDIO",
  bottomText: "OFFICIAL DIGITAL SEAL • EST. 2026",
  centerLine1: "APPROVED",
  centerLine2: "TOKYO • BERLIN",
  centerLine3: "NO. 2026-088",
  borderStyle: "stars",
  inkColor: "#c42b23",
  grunge: 18,
  fontStyle: "serif",
  dpi: 300,
  rotation: -3,
  hankoDirection: "vertical",
  logoDataUrl: null,
};

export function getFontFamily(style: StampFontStyle): string {
  switch (style) {
    case "serif":
      return 'Georgia, "Times New Roman", "Baskerville", serif';
    case "sans":
      return '"Helvetica Neue", Arial, "Segoe UI", sans-serif';
    case "mincho":
      return '"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif JP", Georgia, serif';
    case "gothic":
      return '"Hiragino Kaku Gothic ProN", "Yu Gothic", "Noto Sans JP", Arial, sans-serif';
    case "mono":
      return '"SFMono-Regular", "Courier New", Consolas, monospace';
  }
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  color: string
) {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawCurvedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  isTop: boolean,
  fontSize: number,
  fontFamily: string,
  color: string
) {
  const clean = text.trim();
  if (!clean) return;
  ctx.save();
  ctx.font = `700 ${fontSize}px ${fontFamily}`;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const chars = Array.from(clean);
  const maxArc = Math.PI * 0.82;
  const baseStep = Math.min(maxArc / Math.max(chars.length, 1), (fontSize * 0.86) / radius);
  const totalArc = baseStep * (chars.length - 1);

  for (let i = 0; i < chars.length; i++) {
    const offset = -totalArc / 2 + i * baseStep;
    const angle = isTop ? -Math.PI / 2 + offset : Math.PI / 2 - offset;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(isTop ? angle + Math.PI / 2 : angle - Math.PI / 2);
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function drawEllipticalText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  isTop: boolean,
  fontSize: number,
  fontFamily: string,
  color: string
) {
  const clean = text.trim();
  if (!clean) return;
  ctx.save();
  ctx.font = `700 ${fontSize}px ${fontFamily}`;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const chars = Array.from(clean);
  const maxSpan = Math.PI * 0.68;
  const step = Math.min(maxSpan / Math.max(chars.length, 1), 0.11);
  const total = step * (chars.length - 1);

  for (let i = 0; i < chars.length; i++) {
    const offset = -total / 2 + i * step;
    const theta = isTop ? -Math.PI / 2 + offset : Math.PI / 2 - offset;
    const x = cx + Math.cos(theta) * rx;
    const y = cy + Math.sin(theta) * ry;
    const dx = -Math.sin(theta) * rx;
    const dy = Math.cos(theta) * ry;
    const tangent = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(isTop ? tangent : tangent + Math.PI);
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function applyDeterministicGrunge(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  intensity: number
) {
  if (intensity <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";

  // Deterministic LCG PRNG so slider changes feel smooth and repeatable.
  let seed = 133742 + intensity * 97;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const count = Math.floor((intensity / 100) * 1400);
  for (let i = 0; i < count; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const r = 0.6 + rand() * (width * 0.0065) * (0.4 + intensity / 110);
    ctx.fillStyle = `rgba(0,0,0,${0.25 + rand() * 0.55})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle horizontal paper-grain streaks
  const streaks = Math.floor((intensity / 100) * 42);
  for (let i = 0; i < streaks; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const w = width * (0.04 + rand() * 0.14);
    const h = 0.8 + rand() * 2.2;
    ctx.fillStyle = `rgba(0,0,0,${0.18 + rand() * 0.35})`;
    ctx.fillRect(x, y, w, h);
  }
  ctx.restore();
}

export function renderStampToCanvas(
  canvas: HTMLCanvasElement,
  config: StampConfig,
  options?: {
    sizePx?: number;
    logoImage?: HTMLImageElement | null;
    watermark?: boolean;
  }
): void {
  const size = options?.sizePx ?? 640;
  const isWide =
    config.shape === "oval" ||
    config.shape === "rectangle" ||
    config.shape === "tax-corporate";
  const width = isWide ? Math.round(size * 1.35) : size;
  const height = isWide ? Math.round(size * 0.82) : size;

  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, width, height);
  ctx.save();

  const cx = width / 2;
  const cy = height / 2;
  const scale = size / 600;
  const color = config.inkColor || "#c42b23";
  const fontFamily = getFontFamily(config.fontStyle);

  ctx.translate(cx, cy);
  ctx.rotate((config.rotation * Math.PI) / 180);
  ctx.translate(-cx, -cy);

  ctx.strokeStyle = color;
  ctx.fillStyle = color;

  if (config.shape === "circle") {
    const outerR = 250 * scale;
    const innerR = 166 * scale;

    ctx.lineWidth = (config.borderStyle === "single" ? 11 : 9) * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.stroke();

    if (config.borderStyle === "double" || config.borderStyle === "stars") {
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR - 14 * scale, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.save();
    ctx.lineWidth = 3.5 * scale;
    if (config.borderStyle === "dashed") {
      ctx.setLineDash([10 * scale, 8 * scale]);
    }
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    if (config.borderStyle === "stars") {
      const starR = 202 * scale;
      drawStar(ctx, cx - starR, cy, 11 * scale, 4.5 * scale, color);
      drawStar(ctx, cx + starR, cy, 11 * scale, 4.5 * scale, color);
    }

    drawCurvedText(
      ctx,
      config.topText,
      cx,
      cy,
      204 * scale,
      true,
      28 * scale,
      fontFamily,
      color
    );
    drawCurvedText(
      ctx,
      config.bottomText,
      cx,
      cy,
      204 * scale,
      false,
      25 * scale,
      fontFamily,
      color
    );

    if (options?.logoImage) {
      const logoSize = 96 * scale;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy - 16 * scale, logoSize / 2, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(
        options.logoImage,
        cx - logoSize / 2,
        cy - 16 * scale - logoSize / 2,
        logoSize,
        logoSize
      );
      ctx.restore();
      if (config.centerLine1) {
        ctx.font = `700 ${24 * scale}px ${fontFamily}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(config.centerLine1, cx, cy + 62 * scale, innerR * 1.7);
      }
    } else {
      const lines = [config.centerLine1, config.centerLine2, config.centerLine3].filter((l) =>
        l.trim()
      );
      if (config.centerLine1.trim() === "★") {
        // Authentic PRC Chinese Company Chop (中国公章) large centered 5-point vector star
        drawStar(ctx, cx, cy - 12 * scale, 64 * scale, 25 * scale, color);
        const subLines = [config.centerLine2, config.centerLine3].filter((l) => l.trim());
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        subLines.forEach((line, idx) => {
          ctx.font = `700 ${(idx === 0 ? 28 : 20) * scale}px ${fontFamily}`;
          ctx.fillText(line.trim(), cx, cy + (76 + idx * 30) * scale, innerR * 1.75);
        });
      } else {
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const lineSpacing = 36 * scale;
        const startY = cy - ((lines.length - 1) * lineSpacing) / 2;
        lines.forEach((line, idx) => {
          const fs = idx === 0 ? 34 * scale : 21 * scale;
          ctx.font = `${idx === 0 ? "800" : "600"} ${fs}px ${fontFamily}`;
          ctx.fillText(line.trim(), cx, startY + idx * lineSpacing, innerR * 1.75);
        });
      }
    }
  } else if (config.shape === "oval") {
    const rx = 340 * scale;
    const ry = 195 * scale;
    ctx.lineWidth = 9 * scale;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    if (config.borderStyle === "double" || config.borderStyle === "stars") {
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx - 14 * scale, ry - 14 * scale, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.save();
    ctx.lineWidth = 3 * scale;
    if (config.borderStyle === "dashed") ctx.setLineDash([10 * scale, 7 * scale]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx - 82 * scale, ry - 64 * scale, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    if (config.borderStyle === "stars") {
      drawStar(ctx, cx - (rx - 44 * scale), cy, 10 * scale, 4 * scale, color);
      drawStar(ctx, cx + (rx - 44 * scale), cy, 10 * scale, 4 * scale, color);
    }

    drawEllipticalText(
      ctx,
      config.topText,
      cx,
      cy,
      rx - 44 * scale,
      ry - 34 * scale,
      true,
      25 * scale,
      fontFamily,
      color
    );
    drawEllipticalText(
      ctx,
      config.bottomText,
      cx,
      cy,
      rx - 44 * scale,
      ry - 34 * scale,
      false,
      23 * scale,
      fontFamily,
      color
    );

    const lines = [config.centerLine1, config.centerLine2, config.centerLine3].filter((l) =>
      l.trim()
    );
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const step = 34 * scale;
    const startY = cy - ((lines.length - 1) * step) / 2;
    lines.forEach((line, idx) => {
      ctx.font = `${idx === 0 ? "800" : "600"} ${(idx === 0 ? 32 : 20) * scale}px ${fontFamily}`;
      ctx.fillText(line.trim(), cx, startY + idx * step, (rx - 100 * scale) * 1.85);
    });
  } else if (config.shape === "rectangle") {
    const rw = 660 * scale;
    const rh = 340 * scale;
    const x = cx - rw / 2;
    const y = cy - rh / 2;
    const rad = 18 * scale;

    const roundRect = (rx0: number, ry0: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(rx0 + r, ry0);
      ctx.lineTo(rx0 + w - r, ry0);
      ctx.quadraticCurveTo(rx0 + w, ry0, rx0 + w, ry0 + r);
      ctx.lineTo(rx0 + w, ry0 + h - r);
      ctx.quadraticCurveTo(rx0 + w, ry0 + h, rx0 + w - r, ry0 + h);
      ctx.lineTo(rx0 + r, ry0 + h);
      ctx.quadraticCurveTo(rx0, ry0 + h, rx0, ry0 + h - r);
      ctx.lineTo(rx0, ry0 + r);
      ctx.quadraticCurveTo(rx0, ry0, rx0 + r, ry0);
      ctx.closePath();
    };

    ctx.lineWidth = 10 * scale;
    roundRect(x, y, rw, rh, rad);
    ctx.stroke();

    if (config.borderStyle !== "single") {
      ctx.save();
      ctx.lineWidth = 3 * scale;
      if (config.borderStyle === "dashed") ctx.setLineDash([10 * scale, 8 * scale]);
      roundRect(x + 15 * scale, y + 15 * scale, rw - 30 * scale, rh - 30 * scale, rad * 0.65);
      ctx.stroke();
      ctx.restore();
    }

    // Horizontal divider rules
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(x + 28 * scale, y + 92 * scale);
    ctx.lineTo(x + rw - 28 * scale, y + 92 * scale);
    ctx.moveTo(x + 28 * scale, y + rh - 86 * scale);
    ctx.lineTo(x + rw - 28 * scale, y + rh - 86 * scale);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${26 * scale}px ${fontFamily}`;
    ctx.fillText(config.topText.trim(), cx, y + 54 * scale, rw - 80 * scale);

    const rectLines = [config.centerLine1, config.centerLine2, config.centerLine3]
      .map((l) => l.trim())
      .filter(Boolean);
    const bandTop = y + 96 * scale;
    const bandBot = y + rh - 90 * scale;
    const bandMid = (bandTop + bandBot) / 2;
    if (rectLines.length === 1) {
      ctx.font = `800 ${46 * scale}px ${fontFamily}`;
      ctx.fillText(rectLines[0], cx, bandMid, rw - 90 * scale);
    } else if (rectLines.length === 2) {
      ctx.font = `800 ${42 * scale}px ${fontFamily}`;
      ctx.fillText(rectLines[0], cx, bandMid - 20 * scale, rw - 90 * scale);
      ctx.font = `600 ${24 * scale}px ${fontFamily}`;
      ctx.fillText(rectLines[1], cx, bandMid + 26 * scale, rw - 90 * scale);
    } else if (rectLines.length >= 3) {
      ctx.font = `800 ${34 * scale}px ${fontFamily}`;
      ctx.fillText(rectLines[0], cx, bandMid - 38 * scale, rw - 90 * scale);
      ctx.font = `600 ${22 * scale}px ${fontFamily}`;
      ctx.fillText(rectLines[1], cx, bandMid + 4 * scale, rw - 90 * scale);
      ctx.font = `700 ${21 * scale}px ${fontFamily}`;
      ctx.fillText(rectLines[2], cx, bandMid + 38 * scale, rw - 90 * scale);
    }

    ctx.font = `700 ${22 * scale}px ${fontFamily}`;
    ctx.fillText(config.bottomText.trim(), cx, y + rh - 48 * scale, rw - 80 * scale);
  } else if (config.shape === "hanko") {
    const outerR = 235 * scale;
    ctx.lineWidth = 16 * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.stroke();

    if (config.borderStyle === "double") {
      ctx.lineWidth = 3.5 * scale;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR - 18 * scale, 0, Math.PI * 2);
      ctx.stroke();
    }

    const hankoFont = getFontFamily(
      config.fontStyle === "sans" || config.fontStyle === "gothic" ? "gothic" : "mincho"
    );
    const chars = Array.from((config.centerLine1 || "佐藤").replace(/\s+/g, ""));
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (config.hankoDirection === "horizontal") {
      const fs = Math.min(130, 320 / Math.max(chars.length, 1)) * scale;
      ctx.font = `700 ${fs}px ${hankoFont}`;
      const step = (300 * scale) / Math.max(chars.length, 1);
      const startX = cx - ((chars.length - 1) * step) / 2;
      chars.forEach((ch, idx) => {
        ctx.fillText(ch, startX + idx * step, cy + 4 * scale);
      });
    } else {
      const fs = Math.min(138, 340 / Math.max(chars.length, 1)) * scale;
      ctx.font = `700 ${fs}px ${hankoFont}`;
      const step = (320 * scale) / Math.max(chars.length, 1);
      const startY = cy - ((chars.length - 1) * step) / 2;
      chars.forEach((ch, idx) => {
        ctx.fillText(ch, cx, startY + idx * step);
      });
    }
  } else if (config.shape === "kakuin") {
    const side = 450 * scale;
    const x = cx - side / 2;
    const y = cy - side / 2;

    ctx.lineWidth = 16 * scale;
    ctx.strokeRect(x, y, side, side);

    if (config.borderStyle === "double" || config.borderStyle === "dashed") {
      ctx.save();
      ctx.lineWidth = 3.5 * scale;
      if (config.borderStyle === "dashed") ctx.setLineDash([12 * scale, 8 * scale]);
      ctx.strokeRect(x + 20 * scale, y + 20 * scale, side - 40 * scale, side - 40 * scale);
      ctx.restore();
    }

    // Traditional 3-column vertical right-to-left Kakuin grid
    const raw = (config.centerLine1 || "株式会社印鑑之印").replace(/\s+/g, "");
    const chars = Array.from(raw);
    const cols = 3;
    const perCol = Math.max(2, Math.ceil(chars.length / cols));
    const innerPad = 48 * scale;
    const gridW = side - innerPad * 2;
    const gridH = side - innerPad * 2;
    const colW = gridW / cols;
    const rowH = gridH / perCol;
    const fs = Math.min(colW * 0.86, rowH * 0.86);
    const kakuFont = getFontFamily(
      config.fontStyle === "sans" || config.fontStyle === "gothic" ? "gothic" : "mincho"
    );
    ctx.font = `700 ${fs}px ${kakuFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    chars.forEach((ch, idx) => {
      const colFromRight = Math.floor(idx / perCol);
      const row = idx % perCol;
      if (colFromRight >= cols) return;
      const colX = x + side - innerPad - colW * (colFromRight + 0.5);
      const rowY = y + innerPad + rowH * (row + 0.5);
      ctx.fillText(ch, colX, rowY);
    });
  } else if (config.shape === "tax-corporate") {
    const rw = 690 * scale;
    const rh = 360 * scale;
    const x = cx - rw / 2;
    const y = cy - rh / 2;

    ctx.lineWidth = 8 * scale;
    ctx.strokeRect(x, y, rw, rh);

    if (config.borderStyle !== "single") {
      ctx.save();
      ctx.lineWidth = 2.5 * scale;
      if (config.borderStyle === "dashed") ctx.setLineDash([9 * scale, 7 * scale]);
      ctx.strokeRect(x + 12 * scale, y + 12 * scale, rw - 24 * scale, rh - 24 * scale);
      ctx.restore();
    }

    const leftPad = options?.logoImage ? 148 * scale : 38 * scale;
    if (options?.logoImage) {
      const logoDim = 92 * scale;
      ctx.drawImage(options.logoImage, x + 34 * scale, cy - logoDim / 2, logoDim, logoDim);
    }

    ctx.textAlign = options?.logoImage ? "left" : "center";
    const textX = options?.logoImage ? x + leftPad : cx;
    const maxW = rw - leftPad - 40 * scale;

    ctx.textBaseline = "middle";
    ctx.font = `800 ${32 * scale}px ${fontFamily}`;
    ctx.fillText(config.topText.trim(), textX, y + 66 * scale, maxW);

    ctx.lineWidth = 2.5 * scale;
    ctx.beginPath();
    ctx.moveTo(x + 32 * scale, y + 102 * scale);
    ctx.lineTo(x + rw - 32 * scale, y + 102 * scale);
    ctx.stroke();

    const rows = [
      config.centerLine1.trim(),
      config.centerLine2.trim(),
      config.centerLine3.trim(),
      config.bottomText.trim(),
    ].filter(Boolean);

    rows.forEach((line, idx) => {
      const isTax = idx === rows.length - 1;
      ctx.font = `${isTax ? "700" : "500"} ${(isTax ? 23 : 22) * scale}px ${fontFamily}`;
      ctx.fillText(line, textX, y + 144 * scale + idx * 48 * scale, maxW);
    });
  }

  ctx.restore();

  applyDeterministicGrunge(ctx, width, height, config.grunge);

  if (options?.watermark) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.38);
    ctx.fillStyle = "rgba(185, 28, 28, 0.28)";
    ctx.font = `900 ${Math.round(44 * scale)}px ${getFontFamily("sans")}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("STAMPBEAM DRAFT", 0, 0);
    ctx.fillStyle = "rgba(27, 26, 24, 0.22)";
    ctx.font = `700 ${Math.round(18 * scale)}px ${getFontFamily("sans")}`;
    ctx.fillText("UNLOCK CLEAN 600 DPI AT STAMPBEAM.ORG", 0, 42 * scale);
    ctx.restore();
  }
}

function svgStarPolygon(cx: number, cy: number, outerR: number, innerR: number, fill: string): string {
  const pts: string[] = [];
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / 5;
  for (let i = 0; i < 5; i++) {
    pts.push(`${(cx + Math.cos(rot) * outerR).toFixed(1)},${(cy + Math.sin(rot) * outerR).toFixed(1)}`);
    rot += step;
    pts.push(`${(cx + Math.cos(rot) * innerR).toFixed(1)},${(cy + Math.sin(rot) * innerR).toFixed(1)}`);
    rot += step;
  }
  return `<polygon points="${pts.join(" ")}" fill="${fill}" />`;
}

export function renderStampToSvg(config: StampConfig): string {
  const isWide =
    config.shape === "oval" ||
    config.shape === "rectangle" ||
    config.shape === "tax-corporate";
  const width = isWide ? 810 : 600;
  const height = isWide ? 492 : 600;
  const cx = width / 2;
  const cy = height / 2;
  const color = escapeXml(config.inkColor || "#c42b23");
  const fontFamily = escapeXml(getFontFamily(config.fontStyle));
  const dashAttr = config.borderStyle === "dashed" ? ' stroke-dasharray="10 8"' : "";
  const safeRotation = Number.isFinite(Number(config.rotation)) ? Number(config.rotation) : 0;
  const safeLogoUrl =
    config.logoDataUrl && /^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);base64,/i.test(config.logoDataUrl)
      ? config.logoDataUrl
      : null;

  let body = "";

  if (config.shape === "circle") {
    const outerR = 250;
    const innerR = 166;
    const textR = 204;
    const topArcPath = `M ${cx - textR},${cy} A ${textR},${textR} 0 1,1 ${cx + textR},${cy}`;
    const bottomArcPath = `M ${cx - textR},${cy} A ${textR},${textR} 0 1,0 ${cx + textR},${cy}`;
    const lines = [config.centerLine1, config.centerLine2, config.centerLine3].filter((l) =>
      l.trim()
    );
    let centerSvg = "";
    if (safeLogoUrl) {
      const safeLogo = escapeXml(safeLogoUrl);
      centerSvg = `<clipPath id="sb-logo-clip"><circle cx="${cx}" cy="${cy - 16}" r="48" /></clipPath>
    <image href="${safeLogo}" x="${cx - 48}" y="${cy - 64}" width="96" height="96" preserveAspectRatio="xMidYMid slice" clip-path="url(#sb-logo-clip)" />
    ${config.centerLine1.trim() ? `<text x="${cx}" y="${cy + 62}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="700" font-size="24" fill="${color}">${escapeXml(config.centerLine1.trim())}</text>` : ""}`;
    } else if (config.centerLine1.trim() === "★") {
      const subLines = [config.centerLine2, config.centerLine3].filter((l) => l.trim());
      centerSvg = `${svgStarPolygon(cx, cy - 12, 64, 25, color)}
    ${subLines
      .map(
        (line, idx) =>
          `<text x="${cx}" y="${cy + 76 + idx * 30}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="700" font-size="${idx === 0 ? 28 : 20}" fill="${color}">${escapeXml(line.trim())}</text>`
      )
      .join("\n    ")}`;
    } else {
      const startY = cy - ((lines.length - 1) * 36) / 2;
      centerSvg = lines
        .map(
          (line, i) =>
            `<text x="${cx}" y="${startY + i * 36}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="${i === 0 ? 800 : 600}" font-size="${i === 0 ? 34 : 21}" fill="${color}">${escapeXml(line.trim())}</text>`
        )
        .join("\n    ");
    }

    const starsSvg =
      config.borderStyle === "stars"
        ? `${svgStarPolygon(cx - 202, cy, 11, 4.5, color)}\n    ${svgStarPolygon(cx + 202, cy, 11, 4.5, color)}`
        : "";

    body = `
    <defs>
      <path id="sb-top-arc" d="${topArcPath}" />
      <path id="sb-bot-arc" d="${bottomArcPath}" />
    </defs>
    <circle cx="${cx}" cy="${cy}" r="${outerR}" fill="none" stroke="${color}" stroke-width="${config.borderStyle === "single" ? 11 : 9}" />
    ${config.borderStyle === "double" || config.borderStyle === "stars" ? `<circle cx="${cx}" cy="${cy}" r="${outerR - 14}" fill="none" stroke="${color}" stroke-width="3" />` : ""}
    <circle cx="${cx}" cy="${cy}" r="${innerR}" fill="none" stroke="${color}" stroke-width="3.5"${dashAttr} />
    ${starsSvg}
    <text font-family="${fontFamily}" font-weight="700" font-size="27" fill="${color}" letter-spacing="1.5">
      <textPath href="#sb-top-arc" startOffset="50%" text-anchor="middle">${escapeXml(config.topText.trim())}</textPath>
    </text>
    <text font-family="${fontFamily}" font-weight="700" font-size="24" fill="${color}" letter-spacing="1.2">
      <textPath href="#sb-bot-arc" startOffset="50%" text-anchor="middle">${escapeXml(config.bottomText.trim())}</textPath>
    </text>
    ${centerSvg}`;
  } else if (config.shape === "oval") {
    const rx = 340;
    const ry = 195;
    const tx = rx - 44;
    const ty = ry - 34;
    const topOvalArc = `M ${cx - tx},${cy} A ${tx},${ty} 0 1,1 ${cx + tx},${cy}`;
    const botOvalArc = `M ${cx - tx},${cy} A ${tx},${ty} 0 1,0 ${cx + tx},${cy}`;
    const lines = [config.centerLine1, config.centerLine2, config.centerLine3].filter((l) =>
      l.trim()
    );
    const startY = cy - ((lines.length - 1) * 34) / 2;
    const ovalStars =
      config.borderStyle === "stars"
        ? `${svgStarPolygon(cx - tx, cy, 10, 4, color)}\n    ${svgStarPolygon(cx + tx, cy, 10, 4, color)}`
        : "";
    body = `
    <defs>
      <path id="sb-oval-top" d="${topOvalArc}" />
      <path id="sb-oval-bot" d="${botOvalArc}" />
    </defs>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${color}" stroke-width="9" />
    ${config.borderStyle !== "single" ? `<ellipse cx="${cx}" cy="${cy}" rx="${rx - 14}" ry="${ry - 14}" fill="none" stroke="${color}" stroke-width="3" />` : ""}
    <ellipse cx="${cx}" cy="${cy}" rx="${rx - 82}" ry="${ry - 64}" fill="none" stroke="${color}" stroke-width="3"${dashAttr} />
    ${ovalStars}
    <text font-family="${fontFamily}" font-weight="700" font-size="24" fill="${color}">
      <textPath href="#sb-oval-top" startOffset="50%" text-anchor="middle">${escapeXml(config.topText.trim())}</textPath>
    </text>
    <text font-family="${fontFamily}" font-weight="700" font-size="22" fill="${color}">
      <textPath href="#sb-oval-bot" startOffset="50%" text-anchor="middle">${escapeXml(config.bottomText.trim())}</textPath>
    </text>
    ${lines
      .map(
        (line, i) =>
          `<text x="${cx}" y="${startY + i * 34}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="${i === 0 ? 800 : 600}" font-size="${i === 0 ? 32 : 20}" fill="${color}">${escapeXml(line.trim())}</text>`
      )
      .join("\n    ")}`;
  } else if (config.shape === "rectangle") {
    const rw = 660;
    const rh = 340;
    const x = cx - rw / 2;
    const y = cy - rh / 2;
    const rectLines = [config.centerLine1, config.centerLine2, config.centerLine3]
      .map((l) => l.trim())
      .filter(Boolean);
    const bandMid = (y + 96 + (y + rh - 90)) / 2;
    let rectCenterSvg = "";
    if (rectLines.length === 1) {
      rectCenterSvg = `<text x="${cx}" y="${bandMid}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="800" font-size="46" fill="${color}">${escapeXml(rectLines[0])}</text>`;
    } else if (rectLines.length === 2) {
      rectCenterSvg = `<text x="${cx}" y="${bandMid - 20}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="800" font-size="42" fill="${color}">${escapeXml(rectLines[0])}</text>
    <text x="${cx}" y="${bandMid + 26}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="600" font-size="24" fill="${color}">${escapeXml(rectLines[1])}</text>`;
    } else if (rectLines.length >= 3) {
      rectCenterSvg = `<text x="${cx}" y="${bandMid - 38}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="800" font-size="34" fill="${color}">${escapeXml(rectLines[0])}</text>
    <text x="${cx}" y="${bandMid + 4}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="600" font-size="22" fill="${color}">${escapeXml(rectLines[1])}</text>
    <text x="${cx}" y="${bandMid + 38}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="700" font-size="21" fill="${color}">${escapeXml(rectLines[2])}</text>`;
    }
    body = `
    <rect x="${x}" y="${y}" width="${rw}" height="${rh}" rx="18" fill="none" stroke="${color}" stroke-width="10" />
    ${config.borderStyle !== "single" ? `<rect x="${x + 15}" y="${y + 15}" width="${rw - 30}" height="${rh - 30}" rx="12" fill="none" stroke="${color}" stroke-width="3"${dashAttr} />` : ""}
    <line x1="${x + 28}" y1="${y + 92}" x2="${x + rw - 28}" y2="${y + 92}" stroke="${color}" stroke-width="3" />
    <line x1="${x + 28}" y1="${y + rh - 86}" x2="${x + rw - 28}" y2="${y + rh - 86}" stroke="${color}" stroke-width="3" />
    <text x="${cx}" y="${y + 56}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="700" font-size="26" fill="${color}">${escapeXml(config.topText.trim())}</text>
    ${rectCenterSvg}
    <text x="${cx}" y="${y + rh - 48}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="700" font-size="22" fill="${color}">${escapeXml(config.bottomText.trim())}</text>`;
  } else if (config.shape === "hanko") {
    const outerR = 235;
    const chars = Array.from((config.centerLine1 || "佐藤").replace(/\s+/g, ""));
    const fs = Math.min(138, 340 / Math.max(chars.length, 1));
    const step = 320 / Math.max(chars.length, 1);
    const items = chars
      .map((ch, idx) => {
        const pos =
          config.hankoDirection === "horizontal"
            ? { x: cx - ((chars.length - 1) * step) / 2 + idx * step, y: cy }
            : { x: cx, y: cy - ((chars.length - 1) * step) / 2 + idx * step };
        return `<text x="${pos.x}" y="${pos.y}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="700" font-size="${fs}" fill="${color}">${escapeXml(ch)}</text>`;
      })
      .join("\n    ");
    body = `
    <circle cx="${cx}" cy="${cy}" r="${outerR}" fill="none" stroke="${color}" stroke-width="16" />
    ${config.borderStyle === "double" ? `<circle cx="${cx}" cy="${cy}" r="${outerR - 18}" fill="none" stroke="${color}" stroke-width="3.5" />` : ""}
    ${items}`;
  } else if (config.shape === "kakuin") {
    const side = 450;
    const x = cx - side / 2;
    const y = cy - side / 2;
    const chars = Array.from((config.centerLine1 || "株式会社印鑑之印").replace(/\s+/g, ""));
    const cols = 3;
    const perCol = Math.max(2, Math.ceil(chars.length / cols));
    const pad = 48;
    const colW = (side - pad * 2) / cols;
    const rowH = (side - pad * 2) / perCol;
    const fs = Math.min(colW * 0.86, rowH * 0.86);
    const items = chars
      .map((ch, idx) => {
        const colFromRight = Math.floor(idx / perCol);
        const row = idx % perCol;
        if (colFromRight >= cols) return "";
        const colX = x + side - pad - colW * (colFromRight + 0.5);
        const rowY = y + pad + rowH * (row + 0.5);
        return `<text x="${colX}" y="${rowY}" text-anchor="middle" dominant-baseline="central" font-family="${fontFamily}" font-weight="700" font-size="${fs}" fill="${color}">${escapeXml(ch)}</text>`;
      })
      .join("\n    ");
    body = `
    <rect x="${x}" y="${y}" width="${side}" height="${side}" fill="none" stroke="${color}" stroke-width="16" />
    ${config.borderStyle !== "single" ? `<rect x="${x + 20}" y="${y + 20}" width="${side - 40}" height="${side - 40}" fill="none" stroke="${color}" stroke-width="3.5"${dashAttr} />` : ""}
    ${items}`;
  } else {
    const rw = 690;
    const rh = 360;
    const x = cx - rw / 2;
    const y = cy - rh / 2;
    const rows = [
      config.centerLine1.trim(),
      config.centerLine2.trim(),
      config.centerLine3.trim(),
      config.bottomText.trim(),
    ].filter(Boolean);
    const hasLogo = Boolean(safeLogoUrl);
    const textX = hasLogo ? x + 148 : cx;
    const anchor = hasLogo ? "start" : "middle";
    const logoSvg = hasLogo
      ? `<image href="${escapeXml(safeLogoUrl || "")}" x="${x + 34}" y="${cy - 46}" width="92" height="92" preserveAspectRatio="xMidYMid meet" />`
      : "";
    body = `
    <rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="none" stroke="${color}" stroke-width="8" />
    ${config.borderStyle !== "single" ? `<rect x="${x + 12}" y="${y + 12}" width="${rw - 24}" height="${rh - 24}" fill="none" stroke="${color}" stroke-width="2.5"${dashAttr} />` : ""}
    ${logoSvg}
    <text x="${textX}" y="${y + 66}" text-anchor="${anchor}" dominant-baseline="central" font-family="${fontFamily}" font-weight="800" font-size="32" fill="${color}">${escapeXml(config.topText.trim())}</text>
    <line x1="${x + 32}" y1="${y + 102}" x2="${x + rw - 32}" y2="${y + 102}" stroke="${color}" stroke-width="2.5" />
    ${rows
      .map(
        (line, idx) =>
          `<text x="${textX}" y="${y + 144 + idx * 48}" text-anchor="${anchor}" dominant-baseline="central" font-family="${fontFamily}" font-weight="${idx === rows.length - 1 ? 700 : 500}" font-size="${idx === rows.length - 1 ? 23 : 22}" fill="${color}">${escapeXml(line)}</text>`
      )
      .join("\n    ")}`;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <g transform="rotate(${safeRotation} ${cx} ${cy})">${body}
  </g>
</svg>`;
}
