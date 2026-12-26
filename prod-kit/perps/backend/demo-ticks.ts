import type { Tick } from './market.ts';
export function demo(at: number): Tick {
  const t = at / 1000;
  const px = Number(
    (
      94285 +
      Math.sin(t / 128) * 209 +
      Math.sin(t / 47) * 91 +
      Math.cos(t / 12) * 28 +
      Math.sin(t / 5) * 14 +
      Math.sin(t * 2.6) * 6
    ).toFixed(2),
  );
  const levels = (s: number) =>
    Array.from({ length: 8 }, (_, i) => [
      +(px + s * (i * 2 + 0.5)).toFixed(2),
      +(1.1 + Math.sin(i * 17 + (s * t) / 3)).toFixed(4),
    ]);
  const mid = BigInt(Math.round(px * 1e6));
  return {
    volume: 0.1 + Math.abs(Math.sin(t / 8)) * 0.8 + Math.abs(Math.cos(t * 4)) * 0.6,
    at,
    mid,
    mark: mid + BigInt(Math.trunc(5e6 * Math.sin(t / 6))),
    rate: BigInt(Math.round(86 * Math.sin(t / 92))),
    bids: levels(-1),
    asks: levels(1),
    source: 'Demo',
  };
}
