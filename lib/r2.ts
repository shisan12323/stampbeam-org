import { getCfEnv, getMemoryStore, type R2BucketLike } from "@/lib/d1";

export async function getR2(): Promise<R2BucketLike | null> {
  const env = await getCfEnv();
  return env.R2_BUCKET ?? null;
}

export async function putStampAsset(
  key: string,
  bytes: Uint8Array,
  contentType = "image/png"
): Promise<{ stored: "r2" | "memory"; key: string }> {
  const bucket = await getR2();
  if (bucket) {
    await bucket.put(key, bytes, {
      httpMetadata: {
        contentType,
        cacheControl: "public, max-age=31536000, immutable",
      },
    });
    return { stored: "r2", key };
  }
  const mem = getMemoryStore();
  mem.r2.set(key, { data: bytes, contentType });
  return { stored: "memory", key };
}

export async function getStampAsset(
  key: string
): Promise<{ data: Uint8Array; contentType: string } | null> {
  const bucket = await getR2();
  if (bucket) {
    const obj = await bucket.get(key);
    if (!obj) return null;
    const buf = await obj.arrayBuffer();
    return {
      data: new Uint8Array(buf),
      contentType: obj.httpMetadata?.contentType || "application/octet-stream",
    };
  }
  const mem = getMemoryStore();
  return mem.r2.get(key) ?? null;
}

export async function deleteStampAsset(key: string): Promise<void> {
  const bucket = await getR2();
  if (bucket) {
    await bucket.delete(key);
    return;
  }
  getMemoryStore().r2.delete(key);
}
