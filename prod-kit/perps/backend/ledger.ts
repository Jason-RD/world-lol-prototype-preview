import { ensure } from './risk.ts';
export type Line = [string, bigint];
export type Journal = { id: string; at: number; kind: string; unit: 'USD' | 'LOL'; lines: Line[] };
export function journal(id: string, at: number, kind: string, unit: Journal['unit'], lines: Line[]): Journal {
  ensure(lines.length >= 2 && lines.reduce((s, l) => s + l[1], 0n) === 0n, 'UNBALANCED');
  return { id, at, kind, unit, lines };
}
export function replay(entries: Journal[]) {
  const balances = new Map<string, bigint>(),
    seen = new Set<string>();
  for (const j of entries) {
    ensure(!seen.has(j.id), 'DUPLICATE_JOURNAL');
    seen.add(j.id);
    journal(j.id, j.at, j.kind, j.unit, j.lines);
    for (const [code, n] of j.lines) {
      const key = j.unit + ':' + code;
      balances.set(key, (balances.get(key) ?? 0n) + n);
    }
  }
  return balances;
}
export const encode = (v: unknown) =>
  JSON.stringify(v, (_, x) => (typeof x === 'bigint' ? { microInteger: x.toString() } : x));
export const decode = (s: string) =>
  JSON.parse(s, (_, v) =>
    v && typeof v === 'object' && Object.keys(v).length === 1 && typeof v.microInteger === 'string'
      ? BigInt(v.microInteger)
      : v,
  );
