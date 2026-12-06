/**
 * A best-effort limit for the brief endpoint. Serverless instances each keep
 * their own map, so this slows repeated spam rather than replacing a real
 * firewall; the honeypot and validation still do the main work.
 */
const hits = new Map<string, number[]>();

export function rateLimited(key: string, limit = 5, windowMs = 10 * 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);

  if (hits.size > 2000) {
    for (const [entry, times] of hits) {
      if (times.every((time) => now - time > windowMs)) hits.delete(entry);
    }
  }

  return false;
}
