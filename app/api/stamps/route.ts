import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getD1, getMemoryStore, type FallbackStamp } from "@/lib/d1";
import { deleteStampAsset, putStampAsset } from "@/lib/r2";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const db = await getD1();
  if (db) {
    const res = await db
      .prepare(
        "SELECT id, user_id, title, shape, preset_slug, config_json, r2_key, created_at, updated_at FROM saved_stamps WHERE user_id = ? ORDER BY created_at DESC LIMIT 60"
      )
      .bind(user.id)
      .all<FallbackStamp>();
    return NextResponse.json({ stamps: res.results || [] });
  }

  const stamps = Array.from(getMemoryStore().stamps.values())
    .filter((s) => s.user_id === user.id)
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
  return NextResponse.json({ stamps });
}

export async function POST(request: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Sign in to save stamps to your library." }, { status: 401 });
    }

    const body = (await request.json()) as {
      title?: string;
      shape?: string;
      presetSlug?: string;
      config?: Record<string, unknown>;
      pngDataUrl?: string;
    };

    const id = `stm_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
    const now = new Date().toISOString();
    const title = (body.title || "Untitled Stamp").trim().slice(0, 120);
    const shape = (body.shape || "circle").slice(0, 32);
    const configJson = JSON.stringify(body.config || {});
    let r2Key: string | null = null;

    if (body.pngDataUrl && body.pngDataUrl.startsWith("data:image/png;base64,")) {
      const b64 = body.pngDataUrl.slice("data:image/png;base64,".length);
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      r2Key = `stamps/${user.id}/${id}.png`;
      await putStampAsset(r2Key, bytes, "image/png");
    }

    const record: FallbackStamp = {
      id,
      user_id: user.id,
      title,
      shape,
      preset_slug: body.presetSlug || null,
      config_json: configJson,
      r2_key: r2Key,
      created_at: now,
      updated_at: now,
    };

    const db = await getD1();
    if (db) {
      await db
        .prepare(
          "INSERT INTO saved_stamps (id, user_id, title, shape, preset_slug, config_json, r2_key, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(
          record.id,
          record.user_id,
          record.title,
          record.shape,
          record.preset_slug,
          record.config_json,
          record.r2_key,
          record.created_at,
          record.updated_at
        )
        .run();
    } else {
      getMemoryStore().stamps.set(record.id, record);
    }

    return NextResponse.json(
      {
        stamp: record,
        assetUrl: r2Key ? `/api/storage/${r2Key}` : null,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Unable to save stamp." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  const url = new URL(request.url);
  const id = url.searchParams.get("id") || "";
  if (!id) {
    return NextResponse.json({ error: "Missing stamp id." }, { status: 400 });
  }

  const db = await getD1();
  if (db) {
    const existing = await db
      .prepare("SELECT id, r2_key FROM saved_stamps WHERE id = ? AND user_id = ?")
      .bind(id, user.id)
      .first<{ id: string; r2_key: string | null }>();
    if (!existing) {
      return NextResponse.json({ error: "Stamp not found." }, { status: 404 });
    }
    await db.prepare("DELETE FROM saved_stamps WHERE id = ? AND user_id = ?").bind(id, user.id).run();
    if (existing.r2_key) await deleteStampAsset(existing.r2_key);
    return NextResponse.json({ ok: true });
  }

  const mem = getMemoryStore();
  const existing = mem.stamps.get(id);
  if (!existing || existing.user_id !== user.id) {
    return NextResponse.json({ error: "Stamp not found." }, { status: 404 });
  }
  mem.stamps.delete(id);
  if (existing.r2_key) await deleteStampAsset(existing.r2_key);
  return NextResponse.json({ ok: true });
}
