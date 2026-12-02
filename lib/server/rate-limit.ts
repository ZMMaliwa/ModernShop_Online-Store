/**
 * A small fixed-window rate limiter kept in memory. On serverless hosting each instance
 * has its own counters, so it's a speed bump rather than a hard guarantee; a shared store
 * (e.g. Redis) would be the next step at scale.
 */
const hits = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(key: string, limit: number, windowMs: number): { ok: boolean; retryAfter: number } {
  const now = Date.now()
  const entry = hits.get(key)
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs })
    return { ok: true, retryAfter: 0 }
  }
  entry.count++
  if (hits.size > 10_000) {
    for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k)
  }
  return entry.count > limit ? { ok: false, retryAfter: Math.ceil((entry.resetAt - now) / 1000) } : { ok: true, retryAfter: 0 }
}

export function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local"
}
