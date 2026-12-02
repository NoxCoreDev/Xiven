/** Tiny in-memory rate limiter (per process). Enough to stop casual form spam. */
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, max = 5, windowMs = 60 * 60 * 1000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter(t => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of Array.from(hits)) if (v.every(t => now - t >= windowMs)) hits.delete(k);
  }
  return false;
}

export function clientKey(req: { ip?: string; headers: Record<string, unknown> }): string {
  const fwd = req.headers["x-forwarded-for"];
  const first = typeof fwd === "string" ? fwd.split(",")[0]?.trim() : undefined;
  return first || req.ip || "unknown";
}
