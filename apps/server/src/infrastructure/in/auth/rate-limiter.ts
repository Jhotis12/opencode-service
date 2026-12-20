/**
 * In-memory sliding-window limiter. The platform runs as a single container;
 * move this to a shared store before scaling horizontally.
 * shortcut: single-instance counters, upgrade to Redis when replicas > 1.
 */
export class RateLimiter {
  private readonly hits = new Map<string, number[]>();

  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
    private readonly maxKeys = 10_000,
  ) {}

  allow(key: string, now = Date.now()): boolean {
    const windowStart = now - this.windowMs;
    if (!this.hits.has(key) && this.hits.size >= this.maxKeys) {
      for (const [candidate, stamps] of this.hits) {
        if (!stamps.some((stamp) => stamp > windowStart)) this.hits.delete(candidate);
      }
      if (this.hits.size >= this.maxKeys) {
        const oldest = this.hits.keys().next().value;
        if (oldest !== undefined) this.hits.delete(oldest);
      }
    }
    const recent = (this.hits.get(key) ?? []).filter((stamp) => stamp > windowStart);
    if (recent.length >= this.limit) {
      this.hits.set(key, recent);
      return false;
    }
    recent.push(now);
    this.hits.set(key, recent);
    return true;
  }

  reset(): void {
    this.hits.clear();
  }
}
