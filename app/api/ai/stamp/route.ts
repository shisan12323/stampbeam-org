import { NextResponse } from "next/server";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";

interface StampAiRequest {
  prompt?: string;
  locale?: string;
  imageHint?: {
    aspectRatio?: number;
    dominantHex?: string;
    fileName?: string;
  };
}

interface StampAiResult {
  shape: "circle" | "oval" | "rectangle" | "hanko" | "kakuin" | "tax-corporate";
  topText: string;
  bottomText: string;
  centerText: string;
  subText: string;
  inkColor: string;
  borderStyle: "double" | "single" | "stars" | "dashed";
  fontStyle: "serif" | "sans" | "mincho" | "gothic" | "mono";
  distress: number;
  hankoDirection: "vertical" | "horizontal";
  designNotes: string[];
  source: "ai" | "smart-local";
}

function deterministicParseStamp(prompt: string, imageHint?: StampAiRequest["imageHint"]): StampAiResult {
  const raw = prompt.trim();
  const lower = raw.toLowerCase();

  let shape: StampAiResult["shape"] = "circle";
  if (/kakuin|角印|square/.test(lower)) shape = "kakuin";
  else if (/hanko|inkan|丸印|認印|実印|銀行印/.test(lower)) shape = "hanko";
  else if (/oval|楕円|ovale/.test(lower)) shape = "oval";
  else if (/date|paid|approved|received|confidential|rect|長方形|日付/.test(lower)) shape = "rectangle";
  else if (/ust-id|siret|rcs|gmbh|sarl|tax|firmenstempel|tampon|cnpj|cif/.test(lower)) shape = "tax-corporate";
  else if (imageHint?.aspectRatio && imageHint.aspectRatio > 1.35) shape = "rectangle";

  let inkColor = imageHint?.dominantHex || "#c42b23";
  if (/blue|cobalt|navy|青|bleu|blau/.test(lower)) inkColor = "#1d4ed8";
  else if (/black|sumi|黒|noir|schwarz/.test(lower)) inkColor = "#1b1a18";
  else if (/green|forest|緑|vert|grün/.test(lower)) inkColor = "#15803d";
  else if (/purple|violet|紫/.test(lower)) inkColor = "#6d28d9";
  else if (/red|vermilion|cinnabar|朱|赤|rouge|rot/.test(lower)) inkColor = "#c42b23";

  const distress = /distress|vintage|grunge|old|aged|做旧|アンティーク|worn/.test(lower) ? 38 : 12;
  const hankoDirection: "vertical" | "horizontal" = /horizontal|横書き/.test(lower) ? "horizontal" : "vertical";

  let fontStyle: StampAiResult["fontStyle"] = "serif";
  if (shape === "hanko" || shape === "kakuin" || /mincho|古印|明朝/.test(lower)) fontStyle = "mincho";
  else if (/gothic|ゴシック/.test(lower)) fontStyle = "gothic";
  else if (/mono|date|dater/.test(lower)) fontStyle = "mono";
  else if (/sans|modern|clean/.test(lower)) fontStyle = "sans";

  let borderStyle: StampAiResult["borderStyle"] = "double";
  if (/star|notary|公証/.test(lower)) borderStyle = "stars";
  else if (/dash|破線/.test(lower)) borderStyle = "dashed";
  else if (shape === "hanko" || shape === "kakuin" || /single|simple/.test(lower)) borderStyle = "single";

  // Extract tax IDs / quotes / company names
  const vatMatch = raw.match(/(DE\s?\d{9}|FR[A-Z0-9]{2}\s?\d{9}|SIRET[:\s]*[\d\s]{9,18}|T\d{13}|CNPJ[:\s]*[\d./-]{14,18})/i);
  const quoted = raw.match(/[「"“]([^」"”]{2,40})[」"”]/);

  let topText = "OFFICIAL CORPORATE SEAL";
  let bottomText = "ESTABLISHED 2026";
  let centerText = quoted ? quoted[1] : "STAMPBEAM";
  let subText = vatMatch ? vatMatch[0].trim() : "AUTHORIZED";

  if (shape === "kakuin") {
    const jpMatch = raw.match(/[\u3040-\u30ff\u4e00-\u9faf]{2,12}/);
    centerText = jpMatch ? jpMatch[0] : "株式会社山田商事之印";
    topText = centerText;
    bottomText = "";
    subText = "";
  } else if (shape === "hanko") {
    const jpMatch = raw.match(/[\u3040-\u30ff\u4e00-\u9faf]{1,6}/);
    centerText = jpMatch ? jpMatch[0] : "山田";
    topText = centerText;
    bottomText = "";
    subText = "";
  } else if (shape === "tax-corporate") {
    const corpMatch = raw.match(/([A-Za-zÄÖÜäöüßÉÈÊÀÇ0-9&.\-\s]{3,36}(?:GmbH|AG|UG|SARL|SAS|EURL|LLC|Inc\.?|Ltd\.?))/i);
    topText = corpMatch ? corpMatch[1].trim() : "MUSTERMANN GMBH";
    centerText = vatMatch ? vatMatch[0].trim() : "USt-IdNr: DE298441203";
    bottomText = /paris|france|siret|sarl/i.test(lower) ? "75008 PARIS · FRANCE" : "BERLIN · GERMANY";
    subText = /paris|france|siret|sarl/i.test(lower) ? "RCS PARIS" : "HRB 204812 B";
  } else if (shape === "rectangle") {
    if (/paid|支払済/.test(lower)) {
      centerText = "PAID";
      subText = new Date().toISOString().slice(0, 10);
      topText = "ACCOUNTS RECEIVABLE";
      bottomText = "VERIFIED";
    } else if (/approved|承認/.test(lower)) {
      centerText = "APPROVED";
      subText = new Date().toISOString().slice(0, 10);
      topText = "QUALITY CONTROL";
      bottomText = "AUTHORIZED";
    } else {
      centerText = quoted ? quoted[1] : raw.slice(0, 24).toUpperCase() || "CERTIFIED";
      subText = new Date().toISOString().slice(0, 10);
      topText = "OFFICIAL RECORD";
      bottomText = "FILE COPY";
    }
  } else {
    const corpMatch = raw.match(/([A-Za-z0-9&.\-\s]{3,34}(?:LLC|Inc\.?|Ltd\.?|Corp\.?|GmbH|SARL|Notary))/i);
    if (corpMatch) {
      topText = corpMatch[1].trim().toUpperCase();
      centerText = /notary/i.test(lower) ? "NOTARY PUBLIC" : "CORPORATE SEAL";
      bottomText = "STATE CERTIFIED · 2026";
      subText = vatMatch ? vatMatch[0].trim() : "OFFICIAL";
    } else if (quoted) {
      topText = quoted[1].toUpperCase();
      centerText = "OFFICIAL";
      bottomText = "CERTIFIED SEAL";
    }
  }

  return {
    shape,
    topText,
    bottomText,
    centerText,
    subText,
    inkColor,
    borderStyle,
    fontStyle,
    distress,
    hankoDirection,
    designNotes: [
      `Selected ${shape} geometry with ${fontStyle} typography for crisp 300–600 DPI legibility.`,
      distress > 20
        ? "Applied subtle procedural ink-texture noise for realistic rubber-pad impression."
        : "Kept ink edges clean and sharp for PDF and vector contract signing.",
      "Switch to Classic Manual Mode anytime to fine-tune curvature, kerning, or upload a custom emblem.",
    ],
    source: "smart-local",
  };
}

export async function POST(request: Request) {
  try {
    const burst = await checkApiRateLimit(request, { scope: "ai_stamp_min", limit: 6, windowSec: 60 });
    if (!burst.allowed) {
      return rateLimitErrorResponse(burst, "Too many AI design requests. Please wait a moment and try again.");
    }
    const daily = await checkApiRateLimit(request, { scope: "ai_stamp_day", limit: 20, windowSec: 86400 });
    if (!daily.allowed) {
      return rateLimitErrorResponse(daily, "Daily AI design limit reached for this network. Classic Manual Mode remains unlimited.");
    }

    const body = (await request.json().catch(() => ({}))) as StampAiRequest;
    const prompt = (body.prompt || "").trim().slice(0, 800);
    if (!prompt && !body.imageHint) {
      return NextResponse.json({ error: "Please describe the stamp you want to create." }, { status: 400 });
    }

    const fallback = deterministicParseStamp(prompt || "Corporate round seal", body.imageHint);
    const grsKey = (process.env.GRSAI_API_KEY || "").trim();
    if (!grsKey) {
      return NextResponse.json(fallback);
    }

    const base = (process.env.GRSAI_BASE_URL || "https://grsaiapi.com").trim().replace(/\/$/, "");
    const systemPrompt = `You are a precision stamp & corporate seal designer. Given a user description (and optional image hint), output ONLY valid JSON (no markdown fences) with these exact keys:
{
  "shape": "circle" | "oval" | "rectangle" | "hanko" | "kakuin" | "tax-corporate",
  "topText": string (max 42 chars),
  "bottomText": string (max 42 chars),
  "centerText": string (max 24 chars),
  "subText": string (max 30 chars),
  "inkColor": hex string like "#c42b23" | "#1d4ed8" | "#1b1a18" | "#15803d" | "#6d28d9",
  "borderStyle": "double" | "single" | "stars" | "dashed",
  "fontStyle": "serif" | "sans" | "mincho" | "gothic" | "mono",
  "distress": number between 0 and 60,
  "hankoDirection": "vertical" | "horizontal",
  "designNotes": [2 or 3 short practical tips about typography, spacing, or print compliance]
}`;

    const userPrompt = `User request: ${prompt || "Recreate stamp from uploaded image"}
Locale: ${body.locale || "en"}
Image hint: ${body.imageHint ? JSON.stringify(body.imageHint) : "none"}`;

    for (const model of ["gemini-2.5-flash", "gemini-3.5-flash", "gpt-5.6-sol"]) {
      try {
        const res = await fetch(`${base}/v1/chat/completions`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${grsKey}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt },
            ],
            max_tokens: 550,
            temperature: 0.2,
          }),
          signal: AbortSignal.timeout(14_000),
        });
        if (!res.ok) continue;
        const data = (await res.json().catch(() => ({}))) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const content = data?.choices?.[0]?.message?.content?.trim();
        if (!content) continue;
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (!jsonMatch) continue;
        const parsed = JSON.parse(jsonMatch[0]) as Partial<StampAiResult>;

        const validShapes = new Set(["circle", "oval", "rectangle", "hanko", "kakuin", "tax-corporate"]);
        const validBorders = new Set(["double", "single", "stars", "dashed"]);
        const validFonts = new Set(["serif", "sans", "mincho", "gothic", "mono"]);

        return NextResponse.json({
          shape: validShapes.has(parsed.shape || "") ? parsed.shape! : fallback.shape,
          topText: typeof parsed.topText === "string" ? parsed.topText.slice(0, 48) : fallback.topText,
          bottomText: typeof parsed.bottomText === "string" ? parsed.bottomText.slice(0, 48) : fallback.bottomText,
          centerText: typeof parsed.centerText === "string" ? parsed.centerText.slice(0, 32) : fallback.centerText,
          subText: typeof parsed.subText === "string" ? parsed.subText.slice(0, 36) : fallback.subText,
          inkColor: typeof parsed.inkColor === "string" && /^#[0-9a-f]{6}$/i.test(parsed.inkColor) ? parsed.inkColor : fallback.inkColor,
          borderStyle: validBorders.has(parsed.borderStyle || "") ? parsed.borderStyle! : fallback.borderStyle,
          fontStyle: validFonts.has(parsed.fontStyle || "") ? parsed.fontStyle! : fallback.fontStyle,
          distress: typeof parsed.distress === "number" ? Math.max(0, Math.min(80, Math.round(parsed.distress))) : fallback.distress,
          hankoDirection: parsed.hankoDirection === "horizontal" ? "horizontal" : "vertical",
          designNotes: Array.isArray(parsed.designNotes) && parsed.designNotes.length > 0
            ? parsed.designNotes.slice(0, 3).map((x) => String(x))
            : fallback.designNotes,
          source: "ai",
        } satisfies StampAiResult);
      } catch {
        continue;
      }
    }

    return NextResponse.json(fallback);
  } catch {
    return NextResponse.json({ error: "Unable to process stamp request." }, { status: 500 });
  }
}
