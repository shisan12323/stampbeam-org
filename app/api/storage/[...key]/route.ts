import { NextResponse } from "next/server";
import { getStampAsset } from "@/lib/r2";

export async function GET(
  _request: Request,
  context: { params: Promise<{ key: string[] }> }
) {
  const { key } = await context.params;
  const joinedKey = (key || []).join("/");
  if (!joinedKey || joinedKey.includes("..")) {
    return NextResponse.json({ error: "Invalid storage key." }, { status: 400 });
  }

  const asset = await getStampAsset(joinedKey);
  if (!asset) {
    return NextResponse.json({ error: "Asset not found." }, { status: 404 });
  }

  return new NextResponse(Buffer.from(asset.data), {
    status: 200,
    headers: {
      "Content-Type": asset.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
