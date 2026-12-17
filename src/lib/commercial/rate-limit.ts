interface RateLimitBucket {
    count: number;
    resetAt: number;
}

const DEFAULT_WINDOW_MS = 10 * 60 * 1000; // 10 minutos
const DEFAULT_MAX_REQUESTS = 5;

export interface RateLimitResult {
    allowed: boolean;
    remaining: number;
    retryAfterSeconds: number;
}

export function createRateLimiter(
    maxRequests = DEFAULT_MAX_REQUESTS,
    windowMs = DEFAULT_WINDOW_MS
) {
    const buckets = new Map<string, RateLimitBucket>();

    function cleanup(now: number) {
        if (buckets.size < 500) return;
        for (const [key, bucket] of buckets.entries()) {
            if (bucket.resetAt <= now) {
                buckets.delete(key);
            }
        }
    }

    return {
        check(key: string, now = Date.now()): RateLimitResult {
            cleanup(now);
            const normalizedKey = key.trim() || "anonymous";
            const current = buckets.get(normalizedKey);

            if (!current || current.resetAt <= now) {
                buckets.set(normalizedKey, { count: 1, resetAt: now + windowMs });
                return {
                    allowed: true,
                    remaining: Math.max(0, maxRequests - 1),
                    retryAfterSeconds: Math.ceil(windowMs / 1000),
                };
            }

            if (current.count >= maxRequests) {
                return {
                    allowed: false,
                    remaining: 0,
                    retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
                };
            }

            current.count += 1;
            return {
                allowed: true,
                remaining: Math.max(0, maxRequests - current.count),
                retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
            };
        },
        reset() {
            buckets.clear();
        },
    };
}

export const commercialInquiryRateLimiter = createRateLimiter();
