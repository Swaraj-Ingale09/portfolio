/** Bounded in-memory rate limiting (per server instance). */

interface Bucket {
  hits: number[];
}

const buckets = new Map<string, Bucket>();
const MAX_KEYS = 5_000;

export interface RateLimitOptions {
  max: number;
  windowMs: number;
}

/**
 * Records a hit for `key` and returns `true` when the request is allowed.
 * Keys are bounded with opportunistic cleanup so memory cannot grow forever.
 */
export function rateLimit(key: string, options: RateLimitOptions): boolean {
  const now = Date.now();
  let bucket = buckets.get(key);

  if (!bucket) {
    if (buckets.size >= MAX_KEYS) {
      for (const [existingKey, existing] of buckets) {
        if (existing.hits.every((hit) => now - hit >= options.windowMs)) {
          buckets.delete(existingKey);
        }
      }
      if (buckets.size >= MAX_KEYS) {
        const oldest = buckets.keys().next();
        if (!oldest.done) buckets.delete(oldest.value);
      }
    }
    bucket = { hits: [] };
    buckets.set(key, bucket);
  }

  bucket.hits = bucket.hits.filter((hit) => now - hit < options.windowMs);

  if (bucket.hits.length >= options.max) return false;

  bucket.hits.push(now);
  return true;
}
