/**
 * Lightweight in-memory rate limiting and duplicate detection.
 *
 * Suitable for a single server instance / demo deployments. For multi-instance
 * production deployments, replace with a shared store (e.g. Upstash Redis).
 */

type Bucket = { timestamps: number[] };

const rateBuckets = new Map<string, Bucket>();
const seenSubmissions = new Map<string, number>();

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

const DUPLICATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

export function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter(
    (t) => now - t < RATE_WINDOW_MS
  );

  if (bucket.timestamps.length >= RATE_LIMIT) {
    rateBuckets.set(key, bucket);
    return false;
  }

  bucket.timestamps.push(now);
  rateBuckets.set(key, bucket);
  return true;
}

export function checkDuplicate(payload: string): boolean {
  const now = Date.now();
  const previous = seenSubmissions.get(payload);
  if (previous !== undefined && now - previous < DUPLICATE_WINDOW_MS) {
    return false;
  }

  seenSubmissions.set(payload, now);

  // Opportunistic cleanup so the map cannot grow unbounded.
  if (seenSubmissions.size > 1000) {
    for (const [hash, time] of seenSubmissions) {
      if (now - time >= DUPLICATE_WINDOW_MS) seenSubmissions.delete(hash);
    }
  }

  return true;
}

export function getClientKey(ip: string, scope: string): string {
  return `${scope}:${ip}`;
}
