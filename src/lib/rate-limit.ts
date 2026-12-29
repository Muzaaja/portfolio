import "server-only";

interface Bucket {
  count: number;
  resetAt: number;
}

const store = new Map<string, Bucket>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterMs?: number;
}

/**
 * Distributed Upstash Redis REST rate limiter when UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN are configured, with automatic fallback to an
 * in-memory fixed-window limiter for local dev and single-instance deployments.
 */
export async function checkRateLimit(
  key: string,
  maxRequests = 3,
  windowMs = 10 * 60 * 1000,
): Promise<RateLimitResult> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (upstashUrl && upstashToken) {
    try {
      const windowSec = Math.max(1, Math.ceil(windowMs / 1000));
      const redisKey = `rl:${key}`;
      const res = await fetch(`${upstashUrl.replace(/\/$/, "")}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", redisKey],
          ["EXPIRE", redisKey, windowSec, "NX"],
          ["PTTL", redisKey],
        ]),
        cache: "no-store",
      });

      if (res.ok) {
        const data = (await res.json()) as Array<{ result?: number }>;
        const count = Number(data[0]?.result ?? 1);
        const pttl = Number(data[2]?.result ?? windowMs);
        if (count > maxRequests) {
          return {
            allowed: false,
            remaining: 0,
            retryAfterMs: pttl > 0 ? pttl : windowMs,
          };
        }
        return {
          allowed: true,
          remaining: Math.max(0, maxRequests - count),
        };
      }
    } catch (err) {
      console.error("[rate-limit] Upstash fallback to in-memory:", err);
    }
  }

  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1 };
  }

  if (entry.count >= maxRequests) {
    return { allowed: false, remaining: 0, retryAfterMs: entry.resetAt - now };
  }

  entry.count += 1;
  return { allowed: true, remaining: maxRequests - entry.count };
}
