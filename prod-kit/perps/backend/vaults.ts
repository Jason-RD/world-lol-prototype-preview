import { z } from 'zod';
import { min, U, ensure } from './risk.ts';
import snapshot from '../public/ensemble.json' with { type: 'json' };
// A normalized server-side feed keeps the time of the observation distinct from fetch time.
const Report = z.strictObject({
  symbol: z.literal('VOL'),
  sizeUsd: z.number().positive().max(1e9),
  observedAtMs: z.number().int().positive(),
});
export type Report = z.infer<typeof Report>;
const frozen = BigInt(Math.round(snapshot.VOL.vaultSizeUsd * 1e6));
export function policy(report: Report | null | undefined, now: number) {
  if (report === undefined)
    return { source: 'snapshot' as const, size: frozen, observedAtMs: Date.parse(snapshot.VOL.asOfIso) };
  const valid = Report.safeParse(report);
  if (!valid.success || valid.data.observedAtMs > now || now - valid.data.observedAtMs > 60000)
    return { source: 'unavailable' as const, size: 0n, observedAtMs: 0 };
  return {
    source: 'verified' as const,
    size: min(frozen, BigInt(Math.floor(valid.data.sizeUsd * Number(U)))),
    observedAtMs: valid.data.observedAtMs,
  };
}
export function watch(url: string, onReport: (v: Report | null) => void) {
  ensure(new URL(url).protocol === 'https:', 'HTTPS_REQUIRED');
  let stopped = false;
  const refresh = async () => {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(4000),
        redirect: 'error',
        cache: 'no-store',
      });
      ensure(response.ok, 'FEED_ERROR');
      const next = Report.parse(await response.json());
      if (!stopped) onReport(next);
    } catch {
      if (!stopped) onReport(null);
    }
  };
  void refresh();
  const timer = setInterval(refresh, 15000);
  return () => {
    stopped = true;
    clearInterval(timer);
  };
}
