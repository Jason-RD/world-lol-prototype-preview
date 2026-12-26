'use client'
import React, { useState, useMemo, useContext, useEffect, useRef, createContext } from 'react'
type Bar = [number, number, number, number, number, number]
type Point = [number, number, number, number, number]
export type Market = {
  s: string
  name: string
  max: number
  fund: number
  last: number
  hi: number
  lo: number
  volume: number
  spike: number
  bars: Record<number, Bar[]>
  plots: Record<number, { change: number; points: Point[] }>
}
type Token = { name: string; multiple: number; side: number; assets: string[] }
export type DeskSnapshot = {
  markets: Market[]
  balance: number
  stamp: string
  logos: Record<string, string>
  icons: Record<string, number>
  tokens: Token[]
  fonts: string[]
  spots: { symbol: string; spike: number }[]
  held: string[]
  fill: { total: number; filled: number; entry: number; stop: number; target: number; leverage: number }
}
export interface PerpsDeskProps {
  snapshot: DeskSnapshot
  initialPath?: string
  geoBlockEnabled?: boolean
  restricted?: boolean
  onNavigate?: (path: string) => void
}
const Snapshot = createContext<DeskSnapshot | null>(null)
const useData = () => useContext(Snapshot)!
const HOUR = 60,
  DAY = 1440
const periods: Record<number, string> = { 1: '1m', 5: '5m', 15: '15m', 60: '1h', 240: '4h', 1440: '24h' }
const color = (n: number) => (n >= 0 ? 'gain' : 'loss')
const tone = (n: number) => (n >= 0 ? 'var(--up)' : 'var(--down)')
function Money({ n }: { n: number }) {
  const d = useData()
  return (
    <span className="reward" data-field="lol">
      <img alt="" src={d.logos.lol} width={19} height={19} />
      {num(n)} LOL
    </span>
  )
}

export const fmt = (n: number, d = 2) =>
  n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
export const usd = (n: number) => (n < 0 ? '−$' + fmt(Math.abs(n)) : '$' + fmt(n))
export const signed = (n: number) => (n > 0 ? '+' : '') + usd(n)
export const num = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 6 })
export const money = (n: number) =>
  n !== 0 && Math.abs(n) < 0.01 ? (n < 0 ? '−' : '') + '$' + fmt(Math.abs(n), 6) : usd(n)
export const px = (n: number) => fmt(n, n >= 100 ? 2 : n >= 10 ? 3 : n >= 1 ? 4 : n >= 0.1 ? 5 : 6)
export const compact = (n: number) =>
  n > 1e9 ? '$' + fmt(n / 1e9) + 'B' : n > 1e6 ? '$' + fmt(n / 1e6) + 'M' : '$' + fmt(n / 1e3) + 'K'
export const time = (t: number) => new Date(t).toISOString().slice(11, 16)
export const pct = (n: number) => (n > 0 ? '+' : '') + fmt(n) + '%'
const paths = {
  warn: 'M12 2 2 21h20L12 2zm0 7v5m0 3v.1',
  shieldAlert: 'M12 2c3 3 6 3 9 4 0 10-5 13-9 16C8 19 3 16 3 6c3-1 6-1 9-4zm0 6v4m0 3v.1',
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  star: 'm12 2 3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1Z',
  pulse: 'M2 12h5l3-9 4 18 3-9h5',
  line: 'M2 16 6 10l4 2 5-7 4 4 3-5',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',
  down: 'm6 9 6 6 6-6',
  up: 'm6 15 6-6 6 6',
  right: 'm9 6 6 6-6 6',
  close: 'M6 6l12 12M6 18 18 6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  play: 'M6 4v16l14-8z',
  pause: 'M8 5v14M16 5v14',
  step: 'M4 5v14l11-7zM19 5v14',
  bolt: 'M14 2 4 14h7l-1 8 10-13h-7z',
  wave: 'M2 13c3 0 3-8 7-8s3 14 7 14 3-8 6-8',
  plusTrend: 'M3 17l6-6 4 4 8-9M15 6h6v6',
  minusTrend: 'M3 7l6 6 4-4 8 9M15 18h6v-6',
  flip: 'M3 8h17l-4-4M21 16H4l4 4',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7.5v.1',
  wallet: 'M20 9V6H5a2 2 0 0 1 0-4h12v4M3 4v15a2 2 0 0 0 2 2h15v-6M21 10h-6a2.5 2.5 0 0 0 0 5h6z',
  sun: 'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  moon: 'M21 13a9 9 0 0 1-10-10A9 9 0 1 0 21 13Z',
  candles: 'M6 3v4m-2 0h4v8H4zm2 8v6M17 3v7m-2 0h4v8h-4zm2 8v3',
  expand: 'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',
  shrink: 'M3 8h5V3m8 0v5h5M8 21v-5H3m13 5v-5h5',
  check: 'm4 12 5 5L20 6',
  sliders: 'M4 7h9m4 0h3M4 17h3m4 0h9M17 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  shield: 'M12 2c3 3 6 3 9 4 0 10-5 13-9 16C8 19 3 16 3 6c3-1 6-1 9-4zm-4 9 3 3 5-5',
  coin: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M14.5 9c-1-2-5-2-5 0 0 3 5 2 5 5 0 2-4 3-5 0M12 6v2m0 8v2',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  bare: 'M3 17 8 8l4 5 4-9 5 12',
  box: 'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7 5l10 5',
}
export function I({ n, size = 16 }: { n: keyof typeof paths; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[n]} />
    </svg>
  )
}
export function Coin({ symbol, size = 28 }: { symbol: string; size?: number }) {
  const assets = useData()
  const icon = (assets.icons as Record<string, number>)[symbol]
  const image = icon == null ? (assets.logos as Record<string, string>)[symbol] : assets.logos.sheet
  return (
    <span
      className="coin"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        backgroundImage: image ? 'url(' + image + ')' : undefined,
        backgroundSize: icon == null ? 'cover' : '400% 400%',
        backgroundPosition:
          icon == null ? 'center' : ((icon % 4) * 100) / 3 + '% ' + (Math.floor(icon / 4) * 100) / 3 + '%',
      }}
    >
      {!image ? symbol.charAt(0) : null}
    </span>
  )
}
export function ema(a: number[], length: number) {
  const out: number[] = []
  for (const n of a) {
    const prev = out.at(-1) ?? n
    out.push(prev + (2 * (n - prev)) / (length + 1))
  }
  return out
}
export function bands(a: number[], length = 20) {
  return a.map((_, i) => {
    const slice = a.slice(Math.max(0, i - length + 1), i + 1),
      mean = slice.reduce((v, x) => v + x, 0) / slice.length
    const sigma = Math.sqrt(slice.reduce((v, x) => v + (x - mean) ** 2, 0) / slice.length)
    return [mean - 2 * sigma, mean, mean + 2 * sigma]
  })
}
export function rsi(a: number[], n = 14) {
  let gain = 0,
    loss = 0
  return a.map((x, i) => {
    if (!i) return 50
    const d = x - a[i - 1]!,
      k = Math.min(n, i)
    gain = ((k - 1) * gain + Math.max(0, d)) / k
    loss = ((k - 1) * loss + Math.max(0, -d)) / k
    return gain + loss === 0 ? 50 : (100 * gain) / (gain + loss)
  })
}
export function macd(a: number[]) {
  const fast = ema(a, 12),
    slow = ema(a, 26),
    line = fast.map((v, i) => v - slow[i]!),
    signal = ema(line, 9)
  return { line, signal, hist: line.map((v, i) => v - signal[i]!) }
}

type Go = (path: string) => void
type Pop = { close: () => void }
function Flyout({
  title,
  children,
  trigger,
  kind,
}: {
  title: string
  children: (p: Pop) => React.ReactNode
  trigger: React.ReactNode
  kind: string
}) {
  const [open, set] = useState(false),
    wrap = useRef<HTMLDivElement>(null),
    btn = useRef<HTMLButtonElement>(null)
  function close() {
    set(false)
    btn.current?.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (!open) return
    function outside(e: Event) {
      if (!wrap.current?.contains(e.target as Node)) set(false)
    }
    function esc(e: KeyboardEvent) {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', esc)
    }
  }, [open])
  return (
    <div
      className={'fly ' + kind}
      ref={wrap}
      onBlur={(e) => {
        if (e.relatedTarget && !wrap.current?.contains(e.relatedTarget)) set(false)
      }}
    >
      <button
        className="trigger"
        ref={btn}
        aria-label={title}
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {trigger}
      </button>
      {open && (
        <section className="drop" aria-label={title}>
          {children({ close })}
        </section>
      )}
    </div>
  )
}
function Picker({ m, go }: { m: Market; go: Go }) {
  const [query, search] = useState(''),
    data = useData()
  const list = data.markets
    .slice()
    .sort((a, b) => b.volume - a.volume)
    .filter((a) => (a.s + ' ' + a.name).toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <Flyout
      title="Switch market"
      kind="picker"
      trigger={
        <>
          <Coin symbol={m.s} size={36} />
          <span>
            {m.s}
            <em> / USD</em>
            <small>Perpetual</small>
          </span>
          <I n="down" />
        </>
      }
    >
      {({ close }) => (
        <>
          <label className="find">
            <I n="search" />
            <input
              autoComplete="off"
              aria-label="Search markets"
              placeholder="Search markets"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <div className="lookup" data-field="dropdown">
            <span>Market</span>
            <span>24h volume ↓</span>
            <span>24h move</span>
          </div>
          <div className="scroll">
            {list.map((a) => (
              <button
                key={a.s}
                data-symbol={a.s}
                data-field="dropdown"
                className="lookup"
                aria-pressed={a.s === m.s}
                onClick={() => {
                  close()
                  search('')
                  go('/perps/' + a.s)
                }}
              >
                <span>
                  <Coin symbol={a.s} size={23} />
                  {a.s}
                </span>
                <b>{compact(a.volume)}</b>
                <b className={color(a.plots[DAY]!.change)}>{pct(a.plots[DAY]!.change)}</b>
              </button>
            ))}
            {!list.length && <p>No matching markets</p>}
          </div>
          <small>Switching markets only changes the view.</small>
        </>
      )}
    </Flyout>
  )
}
function pathLine(values: number[], x: (i: number) => number, y: (v: number) => number) {
  return values.map((n, i) => (i ? 'L' : 'M') + x(i).toFixed(2) + ' ' + y(n).toFixed(2)).join(' ')
}
function Mini({ a, span, candles }: { a: Market; span: number; candles: boolean }) {
  const { change, points } = a.plots[span]!,
    shade = tone(change),
    id = 'wlgradient' + a.s
  const low = Math.min(...points.map((p) => (candles ? p[2] : p[3]))),
    high = Math.max(...points.map((p) => (candles ? p[1] : p[3]))),
    volume = Math.max(1, ...points.map((p) => p[4]))
  const x = (i: number) => 4 + (i * 292) / 59,
    y = (n: number) => 11 + ((high - n) / (high - low || 1)) * 63
  const path = pathLine(
      points.map((p) => p[3]),
      x,
      y,
    ),
    end = y(points.at(-1)![3])
  return (
    <svg
      className="mini"
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      data-series={a.s + '.spark'}
    >
      <defs>
        <linearGradient x1="0" y1="0" x2="0" y2="1" id={id}>
          <stop offset="0%" stopColor={shade} stopOpacity=".28" />
          <stop offset="100%" stopColor={shade} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[20, 47, 74].map((j) => (
        <path key={j} d={'M0 ' + j + 'h300'} stroke="var(--rule)" strokeDasharray="2 4" />
      ))}
      {points.map(([o, h, l, c, v], i) => (
        <g key={i} fill={tone(c - o)}>
          <rect
            x={x(i) - 1.6}
            y={99 - (19 * v) / volume}
            width="3.2"
            height={Math.max(1, (19 * v) / volume)}
            opacity=".41"
          />
          {candles && (
            <>
              <path stroke={tone(c - o)} d={`M${x(i)},${y(h)}V${y(l)}`} />
              <rect
                x={x(i) - 1.7}
                width="3.4"
                y={y(Math.max(o, c))}
                height={Math.max(1, Math.abs(y(o) - y(c)))}
              />
            </>
          )}
        </g>
      ))}
      {!candles && (
        <>
          <path d={path + 'L296 100H4Z'} fill={'url(#' + id + ')'} />
          <path
            d={path}
            stroke={shade}
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx={296} cy={end} r={7} fill={shade} opacity=".2" />
          <circle cx={296} cy={end} r={3} fill={shade} />
        </>
      )}
    </svg>
  )
}
function Seg({
  options,
  value,
  set,
  label,
}: {
  options: string[]
  value: string
  set: (v: string) => void
  label: string
}) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((n) => (
        <button aria-pressed={value === n} key={n} onClick={() => set(n)}>
          {label === 'Direction' && <I n={n === 'Long' ? 'plusTrend' : 'minusTrend'} />}
          {label === 'Preset' && <I n={n === 'Quick Scalp' ? 'bolt' : 'wave'} />}
          {n}
        </button>
      ))}
    </div>
  )
}
function Times({ values, value, set }: { values: number[]; value: number; set: (v: number) => void }) {
  return (
    <div data-field="interval" className="times" role="group" aria-label="Chart interval">
      {values.map((n) => (
        <button key={n} aria-pressed={value === n} onClick={() => set(n)}>
          {periods[n]}
        </button>
      ))}
    </div>
  )
}
type GridOptions = { sort: string; stars: string[]; only: boolean; candles: boolean; span: number }
function MarketGrid({
  go,
  state,
  update,
}: {
  go: Go
  state: GridOptions
  update: (s: GridOptions) => void
}) {
  const { sort, stars, only, candles, span } = state,
    change = (s: Partial<GridOptions>) => update({ ...state, ...s })
  const [query, search] = useState('')
  const list = useData()
    .markets.filter(
      (a) =>
        (!only || stars.includes(a.s)) &&
        (a.s + ' ' + a.name).toLowerCase().includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => (sort === 'spike' ? b.spike - a.spike : 0) || b.volume - a.volume)
  return (
    <section aria-label="Perpetual markets">
      <div className="tools">
        <div className="sorting" data-field="sort">
          <button aria-pressed={sort === 'volume'} onClick={() => change({ sort: 'volume' })}>
            24h volume <I n="down" size={14} />
          </button>
          <button aria-pressed={sort === 'spike'} onClick={() => change({ sort: 'spike' })}>
            <I n="bolt" size={15} />
            Volume spikes
          </button>
          <button aria-label="Starred markets" aria-pressed={only} onClick={() => change({ only: !only })}>
            <I n="star" />
            <span className="wide">Starred</span>
          </button>
        </div>
        <label className="find">
          <I n="search" />
          <input
            aria-label="Filter markets"
            placeholder="Find market"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <Times values={[60, 240, 1440]} value={span} set={(span) => change({ span })} />
        <div className="seg lines">
          {(['line', 'candles'] as const).map((n, i) => (
            <button
              key={n}
              aria-label={i ? 'Candlesticks' : 'Line charts'}
              aria-pressed={candles === !!i}
              onClick={() => change({ candles: !!i })}
            >
              <I n={n} />
            </button>
          ))}
        </div>
      </div>
      <div className="tiles">
        {list.map((a) => {
          const starred = stars.includes(a.s),
            delta = a.plots[span]!.change
          return (
            <article key={a.s} className="tile" data-symbol={a.s}>
              <button
                className="tilemain"
                onClick={() => go('/perps/' + a.s)}
                aria-label={'Open ' + a.name + ' chart'}
              >
                <span className="row title">
                  <Coin symbol={a.s} size={32} />
                  <strong>{a.s}</strong>
                  <span className="cap" data-field={a.s + '.max'}>
                    {a.max}×
                  </span>
                  {a.s === 'BTC' && (
                    <span className="rose tiny" title="Stop pending">
                      <I n="shieldAlert" size={15} />
                      <span>Stop pending</span>
                    </span>
                  )}
                </span>
                <span className="pair price">
                  <b data-field={a.s + '.mark'}>{px(a.last)}</b>
                  <span data-field={a.s + '.move'} className={color(delta)}>
                    {pct(delta)}
                  </span>
                </span>
                <Mini a={a} span={span} candles={candles} />
                <span className="pair floor">
                  <span data-field={a.s + '.volume'}>
                    Vol <b>{compact(a.volume)}</b>
                  </span>
                  <span
                    title="Latest hour vs previous 23-hour average"
                    data-field={a.s + '.spike'}
                    className={a.spike > 1 ? 'rose' : ''}
                  >
                    <I n="bolt" size={14} />
                    {fmt(a.spike)}×
                  </span>
                </span>
              </button>
              <button
                className="star"
                aria-pressed={starred}
                aria-label={'Star ' + a.s}
                onClick={() => change({ stars: starred ? stars.filter((v) => v !== a.s) : [...stars, a.s] })}
              >
                <I n="star" size={18} />
              </button>
            </article>
          )
        })}
      </div>
      {!list.length && (
        <div className="empty">
          <h2>{only && !stars.length ? 'Star a market to save it here' : 'No matching markets'}</h2>
          <button
            className="chip"
            onClick={() => {
              search('')
              change({ only: false })
            }}
          >
            Show all markets
          </button>
        </div>
      )}
      <p className="foot" data-field="sort">
        Price changes follow the selected interval. Volume covers 24 hours. <I n="bolt" size={14} /> compares
        the last hour with the previous 23-hour average.
      </p>
    </section>
  )
}

const allStudies = ['EMA 9', 'EMA 21', 'Bollinger 20', 'Volume', 'RSI 14', 'MACD']
type Tools = { period: number; studies: string[]; width: number; focus: boolean }
function Chart({ m, settings, set }: { m: Market; settings: Tools; set: (v: Tools) => void }) {
  const { period, studies, width, focus } = settings
  const change = (v: Partial<Tools>) => {
    set({ ...settings, ...v })
    hover(null)
  }
  const fill = useData().fill,
    isBTC = m.s === 'BTC'
  const [cursor, hover] = useState<number | null>(null)
  const on = (key: string) => studies.includes(key)
  const raw = m.bars[period]!,
    rows = raw.slice(-width),
    n = rows.length
  const { fast, slow, env, strength, osc } = useMemo(() => {
    const close = raw.map((d) => d[4])
    return {
      fast: ema(close, 9),
      slow: ema(close, 21),
      env: bands(close),
      strength: rsi(close),
      osc: macd(close),
    }
  }, [raw])
  const max = Math.max(
    ...rows.map((d) => d[2]),
    ...(isBTC ? [fill.target] : []),
    ...(on('Bollinger 20') ? env.slice(-n).map((a) => a[2]!) : []),
  )
  const min = Math.min(
    ...rows.map((d) => d[3]),
    ...(isBTC ? [fill.stop] : []),
    ...(on('Bollinger 20') ? env.slice(-n).map((a) => a[0]!) : []),
  )
  const range = max - min || min * 0.001 || 1,
    volume = Math.max(0.00001, ...rows.map((d) => d[5]))
  const x = (i: number) => ((i + 0.5) * 720) / n,
    y = (p: number) => 20 + (200 * (max - p)) / range
  const index = cursor === null ? n - 1 : Math.min(cursor, n - 1),
    [t, o, h, l, c, v] = rows[index]!,
    offset = raw.length - n + index
  const tick = (stamp: number) =>
    period >= 60 ? new Date(stamp * 60000).toISOString().slice(5, 16).replace('T', ' ') : time(stamp * 60000)
  const draw = (a: number[], stroke: string, map = y) => (
    <path
      d={pathLine(a.slice(-n), x, map)}
      stroke={stroke}
      fill="none"
      vectorEffect="non-scaling-stroke"
      strokeWidth="1.45"
      strokeLinejoin="round"
    />
  )
  const largest = Math.max(
    0.00000001,
    ...[osc.hist, osc.line, osc.signal].flatMap((a) => a.slice(-n).map(Math.abs)),
  )
  const oscy = (value: number) => 22 - (value * 20) / largest
  const tags = isBTC
    ? [
        { name: 'TP target', p: fill.target, cls: 'gain' },
        { name: 'Entry', p: fill.entry, cls: 'blue' },
        { name: 'SL pending', p: fill.stop, cls: 'rose' },
      ]
    : []
  const marks = tags.map((a) => ({ ...a, top: y(a.p) }))
  for (let i = 1; i < marks.length; i++) marks[i]!.top = Math.max(marks[i]!.top, marks[i - 1]!.top + 28)
  for (let i = marks.length - 1; i >= 0; i--)
    marks[i]!.top = Math.min(marks[i]!.top, 245 - (marks.length - 1 - i) * 28)
  const ticks = Array.from({ length: 5 }, (_, i) => max - (i * range) / 4)
  const top = (z: number) => (z * 100) / 280 + '%'
  return (
    <section className="graphs" aria-label={m.s + ' chart'}>
      <div className="charttools">
        <Times values={[1, 5, 15, 60, 240]} value={period} set={(period) => change({ period })} />
        <Flyout
          title="Indicators"
          kind="ind"
          trigger={
            <>
              <I n="sliders" />
              <span>Indicators</span>
              <b data-field="count">{studies.length}</b>
            </>
          }
        >
          {({ close }) => (
            <>
              <div className="pair">
                <b>Indicators</b>
                <button aria-label="Close indicators" onClick={close}>
                  <I n="close" />
                </button>
              </div>
              {allStudies.map((study) => (
                <button
                  key={study}
                  data-field="studies"
                  className="study"
                  aria-pressed={on(study)}
                  onClick={() =>
                    change({ studies: on(study) ? studies.filter((a) => a !== study) : [...studies, study] })
                  }
                >
                  <span>{study}</span>
                  {on(study) ? <I n="check" /> : null}
                </button>
              ))}
              <button className="reset" onClick={() => change({ studies: initialTools.studies })}>
                Restore defaults
              </button>
            </>
          )}
        </Flyout>
        <div className="zoom">
          <button
            aria-label="Zoom out"
            disabled={width >= 114}
            onClick={() => change({ width: width + 18 })}
          >
            <I n="minus" />
          </button>
          <button aria-label="Zoom in" disabled={width <= 36} onClick={() => change({ width: width - 18 })}>
            <I n="plus" />
          </button>
          <button
            aria-label={focus ? 'Exit focus' : 'Focus chart'}
            onClick={() => change({ focus: !focus })}
          >
            <I n={focus ? 'shrink' : 'expand'} />
          </button>
        </div>
      </div>
      <div className="quote" data-field="ohlc">
        {cursor !== null && <span>{tick(t)} UTC</span>}
        {['O', 'H', 'L', 'C'].map((s, i) => (
          <span key={s}>
            {s} <b className={color(c - o)}>{px([o, h, l, c][i]!)}</b>
          </span>
        ))}
        {on('Volume') && (
          <span>
            Vol <b>{num(v)}</b>
          </span>
        )}
      </div>
      <div className="studytext" data-field="studies">
        {on('EMA 9') && <span className="accent">EMA 9 · {px(fast[offset]!)}</span>}
        {on('EMA 21') && <span className="violet">EMA 21 · {px(slow[offset]!)}</span>}
        {on('Bollinger 20') && <span className="blue">BB 20</span>}
      </div>
      <div
        className="plot"
        tabIndex={0}
        role="group"
        aria-label="Inspect candles with the left and right arrows"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          hover(Math.max(0, Math.min(n - 1, Math.floor(((e.clientX - r.left) * n) / r.width))))
        }}
        onPointerLeave={() => hover(null)}
        onBlur={() => hover(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault()
            hover(Math.min(n - 1, Math.max(0, index + (e.key === 'ArrowLeft' ? -1 : 1))))
          }
          if (e.key === 'Escape') hover(null)
        }}
      >
        <svg
          className="candleplot"
          viewBox="0 0 720 280"
          preserveAspectRatio="none"
          data-series="candles"
          aria-hidden="true"
        >
          {ticks.map((p, i) => (
            <path key={i} d={'M0 ' + y(p) + 'h720'} stroke="var(--rule)" strokeWidth=".8" />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={'M' + i * 144 + ' 0V280'} stroke="var(--rule)" strokeWidth=".8" />
          ))}
          {on('Bollinger 20') && (
            <>
              {draw(
                env.map((a) => a[0]!),
                'var(--blue)',
              )}
              {draw(
                env.map((a) => a[2]!),
                'var(--blue)',
              )}
            </>
          )}
          {rows.map(([, o, h, l, c, v], i) => (
            <g key={i} fill={tone(c - o)}>
              <path
                d={`M${x(i)},${y(h)}V${y(l)}`}
                vectorEffect="non-scaling-stroke"
                stroke={tone(c - o)}
                strokeWidth="1"
              />
              <rect
                x={x(i) - 255 / n}
                y={y(Math.max(o, c))}
                width={510 / n}
                height={Math.max(1.5, Math.abs(y(o) - y(c)))}
              />
              {on('Volume') && (
                <rect
                  x={x(i) - 252 / n}
                  y={280 - (v * 40) / volume}
                  height={(v * 40) / volume}
                  width={504 / n}
                  opacity=".48"
                />
              )}
            </g>
          ))}
          {on('EMA 9') && draw(fast, 'var(--accent)')}
          {on('EMA 21') && draw(slow, 'var(--violet)')}
          {cursor !== null && (
            <path stroke="var(--ink)" strokeDasharray="4 3" d={`M${x(index)} 0V280 M0 ${y(c)}H720`} />
          )}
        </svg>
        {ticks
          .filter((p) => Math.abs(y(p) - y(m.last)) > 22)
          .map((p, i) => (
            <span key={i} data-field="scale" className="tick" style={{ top: top(y(p)) }}>
              {px(p)}
            </span>
          ))}
        {marks.map((a) => (
          <React.Fragment key={a.name}>
            <span className={'guide ' + a.cls} style={{ top: top(y(a.p)) }} />
            <span className={'tag ' + a.cls} style={{ top: top(a.top) }} title={px(a.p)}>
              {a.name}
            </span>
          </React.Fragment>
        ))}
        <span className="guide current" style={{ top: top(y(m.last)) }}>
          <b data-field="mark">{px(m.last)}</b>
        </span>
      </div>
      <div className="timeaxis" data-field="axis">
        {[0.03, 0.25, 0.48, 0.71, 0.94].map((f) => (
          <span key={f}>{tick(rows[Math.floor(n * f)]![0])}</span>
        ))}
      </div>
      {on('RSI 14') && (
        <div className="osc" data-field="rsi">
          <span className="violet">RSI 14 · {fmt(strength[offset]!)}</span>
          <svg viewBox="0 0 720 48" preserveAspectRatio="none">
            <path d="M0 14H720M0 34H720" stroke="var(--sub)" opacity=".45" strokeDasharray="4 4" />
            {draw(strength, 'var(--violet)', (v) => 48 - 0.48 * v)}
          </svg>
          <b>70</b>
          <b>30</b>
        </div>
      )}
      {on('MACD') && (
        <div className="osc" data-field="macd">
          <span>MACD · {num(osc.hist[offset]!)}</span>
          <svg viewBox="0 0 720 44" preserveAspectRatio="none">
            {osc.hist.slice(-n).map((v, i) => (
              <rect
                key={i}
                x={x(i) - 250 / n}
                y={Math.min(22, oscy(v))}
                height={Math.abs(22 - oscy(v))}
                width={500 / n}
                fill={tone(v)}
              />
            ))}
            {draw(osc.line, 'var(--blue)', oscy)}
            {draw(osc.signal, 'var(--accent)', oscy)}
          </svg>
        </div>
      )}
    </section>
  )
}
const initialTools: Tools = {
  period: 5,
  studies: ['EMA 9', 'EMA 21', 'Volume', 'RSI 14'],
  width: 72,
  focus: false,
}

type Sheet = 'fill' | 'cart' | 'cash' | null
type Open = (s: Sheet) => void
function Summary({ name, children, field }: { name: string; children: React.ReactNode; field: string }) {
  return (
    <div className="pair desc" data-field={field}>
      <span>{name}</span>
      <b>{children}</b>
    </div>
  )
}
function Warning({ open }: { open: Open }) {
  const f = useData().fill
  return (
    <button
      className="notice"
      onClick={() => open('fill')}
      aria-label="Your stop is not active yet. Review fill"
    >
      <I n="shieldAlert" size={23} />
      <span>
        <strong>Your stop is not active yet</strong>
        <span data-field="partial">
          {fmt((100 * f.filled) / f.total, 0)}% filled. No stop protects the {fmt(f.filled, 3)} BTC filled so
          far.
        </span>
      </span>
      <b>
        <span>Review fill</span>
        <I n="right" size={17} />
      </b>
    </button>
  )
}
function Position({ m, open }: { m: Market; open: Open }) {
  const f = useData().fill
  const pnl = (m.last - f.entry) * f.filled,
    liq = (f.entry * (1 - 1 / f.leverage)) / (1 - 1 / (2 * m.max))
  const levels: [string, number, string][] = [
    ['Est. liq.', liq, 'loss'],
    ['SL pending', f.stop, 'rose'],
    ['Entry', f.entry, 'blue'],
    ['Current', m.last, ''],
    ['TP target', f.target, 'gain'],
  ]
  return (
    <section className="position">
      <div className="pair">
        <div className="row">
          <strong>BTC long</strong>
          <span data-field="partial" className="cap">
            {f.leverage}× Isolated
          </span>
        </div>
        <div className="row" data-field="pnl">
          Open P&amp;L <strong className={color(pnl)}>{signed(pnl)}</strong>
        </div>
      </div>
      <div className="ladder" data-field="levels">
        {levels.map(([title, p, cls]) => (
          <span key={title} className={cls}>
            <i />
            {title}
            <b>{px(p)}</b>
          </span>
        ))}
      </div>
      <div className="pair legend">
        <small>Illustrative spacing · Targets unconfirmed</small>
        <button onClick={() => open('fill')}>
          Fill details <I n="right" size={14} />
        </button>
      </div>
    </section>
  )
}
function FillSheet() {
  const d = useData(),
    f = d.fill,
    m = d.markets.find((x) => x.s === 'BTC')!,
    base = f.entry * f.filled
  return (
    <>
      <h2>Your stop is not active yet</h2>
      <p>
        Only part of your BTC long has filled. The filled amount is exposed to price changes. The requested
        stop can’t protect it until the stop is confirmed active.
      </p>
      <div className="progress">
        <div style={{ width: (f.filled / f.total) * 100 + '%' }} />
      </div>
      <Summary name="Filled" field="partial">
        {fmt(f.filled, 3)} of {fmt(f.total, 3)} BTC · {fmt((100 * f.filled) / f.total, 0)}%
      </Summary>
      <Summary name="Still open" field="partial">
        {fmt(f.total - f.filled, 3)} BTC
      </Summary>
      <Summary name="Active stop coverage" field="partial">
        <span className="rose">0.000 BTC</span>
      </Summary>
      <Summary name="Requested stop" field="levels">
        <span className="rose">{usd(f.stop)} · Pending</span>
      </Summary>
      <Summary name="Take profit target" field="levels">
        {usd(f.target)} · Pending
      </Summary>
      <Summary name="Open P&L before fees" field="pnl">
        {signed((m.last - f.entry) * f.filled)}
      </Summary>
      <Summary name="Builder fee on this fill · 0.10%" field="fillFee">
        {money6(base * 0.001)}
      </Summary>
      <Summary name="Demo LOL on this fill" field="fillFee">
        <Money n={base * 0.1} />
      </Summary>
      <p>
        Check the stop status before relying on it. Canceling the unfilled part would leave the filled
        position open.
      </p>
    </>
  )
}
const money6 = (v: number) => '$' + num(+v.toFixed(6))
function Ticket({ m, go, period }: { m: Market; go: Go; period: (p: number) => void }) {
  const [review, show] = useState(false)
  const d = useData(),
    [preset, pick] = useState('Quick Scalp'),
    [side, choose] = useState('Long'),
    [mode, marginMode] = useState('Isolated'),
    [lev, leverage] = useState(Math.min(5, m.max)),
    [amount, input] = useState('250')
  const long = side === 'Long',
    quick = preset === 'Quick Scalp',
    cross = mode === 'Cross',
    sign = long ? 1 : -1
  const dollars = Number(amount),
    valid =
      Number.isFinite(dollars) &&
      dollars >= 0.01 &&
      dollars <= d.balance &&
      Math.abs(Math.round(dollars * 100) - dollars * 100) < 1e-7
  const sample = valid ? dollars * lev : 0,
    fee = sample / 1000,
    venue = sample * 0.00045
  const fund = sample * m.fund * sign,
    link = d.tokens.find((t) => t.side === sign && t.assets.includes(m.s))
  const tp = quick ? 0.006 : 0.04,
    sl = quick ? 0.003 : 0.02
  return (
    <aside className="panel ticket">
      <div className="pair">
        <h2>{m.s} ticket</h2>
        <span className="badge">Preview</span>
      </div>
      <Seg
        label="Preset"
        options={['Quick Scalp', 'Swing']}
        value={preset}
        set={(v) => {
          pick(v)
          period(v === 'Quick Scalp' ? 5 : 60)
        }}
      />
      <div className="sides">
        <Seg label="Direction" options={['Long', 'Short']} value={side} set={choose} />
      </div>
      <div className="pair balance">
        <span>
          Available <b data-field="cash">{usd(d.balance)}</b>
        </span>
        <Flyout
          title="Margin mode"
          kind="modes"
          trigger={
            <>
              <I n="shield" />
              {mode}
              <I n="down" size={14} />
            </>
          }
        >
          {({ close }) => (
            <>
              {['Isolated', 'Cross'].map((v) => (
                <button
                  key={v}
                  aria-pressed={v === mode}
                  onClick={() => {
                    marginMode(v)
                    close()
                  }}
                >
                  {v}
                  {v === 'Cross' ? ' · Advanced' : ''}
                </button>
              ))}
            </>
          )}
        </Flyout>
      </div>
      {cross && <small className="rose">Cross margin can put the entire shared balance at risk.</small>}
      <label className="amount">
        Margin{' '}
        <span>
          <b>$</b>
          <input
            type="number"
            inputMode="decimal"
            min=".01"
            step=".01"
            max={d.balance}
            value={amount}
            data-field="margin"
            onChange={(e) => input(e.target.value)}
            aria-label="Preview margin"
            aria-invalid={!valid}
          />
          <em>USDC</em>
        </span>
      </label>
      {!valid && <small className="loss">Use dollars and cents within your Demo balance.</small>}
      <div className="pair leverage" data-field="leverage">
        <b>Leverage</b>
        <span className="step">
          <button aria-label="Less leverage" disabled={lev === 1} onClick={() => leverage(lev - 1)}>
            <I n="minus" />
          </button>
          {lev}×
          <button aria-label="More leverage" disabled={lev >= m.max} onClick={() => leverage(lev + 1)}>
            <I n="plus" />
          </button>
        </span>
      </div>
      <input
        type="range"
        aria-label="Leverage"
        min={1}
        max={m.max}
        step={1}
        value={lev}
        onChange={(e) => leverage(Number(e.target.value))}
        style={{
          background:
            'linear-gradient(to right,var(--brand) ' + ((lev - 1) * 100) / (m.max - 1) + '%,var(--rule) 0%)',
        }}
      />
      <div className="pair scale" data-field="max">
        <span>1×</span>
        <span>{m.max}× market max</span>
      </div>
      <div className="targets" data-field="targets">
        <span>
          Take profit <em className="gain">{fmt(tp * 100, 1)}%</em>
          <b>{px(m.last * (1 + sign * tp))}</b>
        </span>
        <span>
          Stop loss <em className="loss">{fmt(sl * 100, 1)}%</em>
          <b>{px(m.last * (1 - sign * sl))}</b>
        </span>
      </div>
      <small>New trade preview only. Existing stops stay unchanged.</small>
      <div className="receipt">
        <Summary name="Position size" field="notional">
          {valid ? usd(sample) : '—'}
        </Summary>
        <Summary name="Venue fee estimate" field="venue">
          {valid ? usd(venue) : '—'}
        </Summary>
        <Summary name="Builder fee · 0.10% per fill" field="builder">
          {valid ? money6(fee) : '—'}
        </Summary>
        <Summary name="LOL on a full fill" field="lol">
          {valid ? <Money n={fee * 100} /> : '—'}
        </Summary>
      </div>
      <button className={'primary ' + (long ? 'buy' : 'sell')} onClick={() => show(true)} disabled={!valid}>
        Review {m.s} fees <I n="arrow" />
      </button>
      <p data-field="funding" className="funding">
        At this rate, {fund > 0 ? 'you’d pay' : fund < 0 ? 'you’d receive' : 'funding is'}{' '}
        {money6(Math.abs(fund))} per hour. Funding can change.
      </p>
      <button className="alt" onClick={() => go(link ? '/perp-tokens/' + link.name : '/perp-tokens')}>
        <I n="box" size={21} />
        <span>
          Prefer a token instead?<b>{link ? 'Explore Ensemble ' + link.name : 'Explore Perp Tokens'}</b>
        </span>
        <I n="right" />
      </button>
      {review && (
        <Overlay title="Fee preview" close={() => show(false)}>
          <h2>
            {m.s} {side.toLowerCase()} · Fee preview
          </h2>
          <Summary field="notional" name="Example full fill">
            {usd(sample)}
          </Summary>
          <Summary field="builder" name="Builder fee · 0.10%">
            {money6(fee)}
          </Summary>
          <Summary field="venue" name="Venue estimate · 0.045%">
            {money6(venue)}
          </Summary>
          <Summary field="combined" name="Estimated fees">
            {usd(fee + venue)}
          </Summary>
          <Summary field="lol" name="Full fill">
            <Money n={fee * 100} />
          </Summary>
          <p data-field="builder">
            Only the filled amount counts. Each dollar of builder fees earns 100 Demo LOL. The venue fee
            earns none.
          </p>
          <p>No order is sent. Funding and closing fees are separate.</p>
        </Overlay>
      )}
    </aside>
  )
}

function Pack({ open, cart = false }: { open: Open; cart?: boolean }) {
  const data = useData(),
    next = data.spots.filter((t) => !data.held.includes(t.symbol)).sort((a, b) => b.spike - a.spike)[0]
  const names = [...data.held.slice(0, 2), next?.symbol],
    cents = [5000, 2500, 2500],
    principal = cents.reduce((a, b) => a + b, 0),
    shop = Math.round((principal * 25) / 10000),
    route = 1,
    total = usd((principal + shop + route) / 100)
  if (!next || data.held.length !== 2) return null
  return (
    <section className={'pack ' + (cart ? '' : 'panel')}>
      <h2>{cart ? 'Demo cart' : 'Solana pack'}</h2>
      <p data-field="pack">
        Two coins you hold, plus {next.symbol}, the top trending Solana coin you don’t own in this snapshot.
      </p>
      {names.map((s, i) => (
        <div key={s} className="pair" data-field="pack">
          <span className="row">
            <Coin symbol={s!} size={27} />
            <b>{s}</b>
            {i === 2 && <small className="gain">#1 eligible · Auto-filled</small>}
          </span>
          <strong>{usd(cents[i]! / 100)}</strong>
        </div>
      ))}
      <Summary field="pack" name="Shop fee">
        {usd(shop / 100)}
      </Summary>
      <Summary field="pack" name="Network estimate">
        {usd(route / 100)}
      </Summary>
      {cart ? (
        <Summary field="pack" name="Cart total">
          {total}
        </Summary>
      ) : (
        <button className="primary" data-field="pack" onClick={() => open('cart')}>
          Preview cart · {total}
        </button>
      )}
    </section>
  )
}
function TokenShelf({ go, selected }: { go: Go; selected: Token | undefined }) {
  const data = useData(),
    [side, choose] = useState('Buy'),
    buy = side === 'Buy'
  return (
    <section className="shop">
      <div className="pair">
        <h1>Perp Tokens</h1>
        <span className="reward" data-field="ensemble">
          <img src={data.logos.lol} alt="" width={22} />
          2× LOL on buys · 1× on sells
        </span>
      </div>
      <p>Leveraged tokens by Ensemble. Values can move sharply. You can lose the amount you spend.</p>
      <div className="shelf">
        {data.tokens.map((t) => (
          <button
            key={t.name}
            className="w-pk"
            data-coin={'pt-' + t.name.toLowerCase()}
            onClick={() => go('/perp-tokens/' + t.name)}
            aria-pressed={selected?.name === t.name}
          >
            <span className="pair">
              <span className="discs">
                {t.assets.map((s) => (
                  <Coin key={s} size={30} symbol={s} />
                ))}
              </span>
              <I n="right" size={20} />
            </span>
            <strong>{t.name}</strong>
            <b data-field="token">
              {t.multiple}× {t.side > 0 ? 'long' : 'short'} · {t.assets.join(' / ')}
            </b>
            <span className="tokenrate" data-field="ensemble">
              0.25% shop fee each way
            </span>
          </button>
        ))}
      </div>
      <div className="panel tokenfees">
        <div className="pair">
          <h2>{selected?.name ?? 'Ensemble'} fees</h2>
          <Seg options={['Buy', 'Sell']} value={side} set={choose} label="Token direction" />
        </div>
        <Summary field="ensemble" name="Demo amount">
          $100.00
        </Summary>
        <Summary field="ensemble" name="world.lol shop fee · 0.25% each way">
          $0.25
        </Summary>
        <Summary field="ensemble" name={buy ? 'Ensemble deposit · 0.10%' : 'Ensemble withdrawal · 0.30%'}>
          {buy ? '$0.10' : '$0.30'}
        </Summary>
        {buy && (
          <Summary field="ensemble" name="Token value after deposit fee">
            $99.90
          </Summary>
        )}
        <Summary field="ensemble" name={buy ? 'Total paid' : 'Amount received'}>
          {buy ? '$100.25' : '$99.45'}
        </Summary>
        <Summary field="ensemble" name={buy ? '2× LOL on the shop fee only' : '1× LOL on the shop fee only'}>
          <Money n={buy ? 50 : 25} />
        </Summary>
        <p data-field="ensemble">
          Ensemble charges 0.10% on deposits and 0.30% on withdrawals. Network costs are excluded from this
          example.
        </p>
      </div>
    </section>
  )
}
function Overlay({
  title,
  close,
  children,
}: {
  title: string
  close: () => void
  children: React.ReactNode
}) {
  const node = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = node.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={node}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === node.current) close()
      }}
    >
      <div className="overlay">
        <div className="pair">
          <span className="badge">Demo</span>
          <button aria-label="Close" onClick={close}>
            <I n="close" size={20} />
          </button>
        </div>
        {children}
        <button className="primary" onClick={close}>
          Back to preview
        </button>
      </div>
    </dialog>
  )
}
function Unavailable({ token, go }: { token: boolean; go: Go }) {
  return (
    <section className="panel empty">
      <I n="lock" size={32} />
      <h1>{token ? 'Perp Tokens' : 'Perps'} aren’t offered here</h1>
      <p>Spot is still available.</p>
      <button className="chip" onClick={() => go('/')}>
        Back to Home
      </button>
    </section>
  )
}
function MarketHeader({ m, go }: { m: Market; go: Go }) {
  const move = m.plots[1440]!.change
  return (
    <div className="stats">
      <Picker m={m} go={go} />
      <div className="last">
        <h1 data-field="mark">{px(m.last)}</h1>
        <span data-field="move" className={color(move)}>
          {pct(move)} <em>24h</em>
        </span>
      </div>
      <div className="wide" data-field="range">
        24h high<b>{px(m.hi)}</b>
      </div>
      <div className="wide" data-field="range">
        24h low<b>{px(m.lo)}</b>
      </div>
      <div data-field="volume">
        24h volume<b>{compact(m.volume)}</b>
      </div>
      <div data-field="rate">
        Funding / hr
        <b className="accent">
          {m.fund > 0 ? '+' : ''}
          {fmt(m.fund * 100, 5)}%
        </b>
      </div>
    </div>
  )
}
export function PerpsDesk({
  snapshot,
  initialPath = '/perps',
  geoBlockEnabled = false,
  restricted = false,
  onNavigate,
}: PerpsDeskProps) {
  const [path, view] = useState(initialPath),
    [last, remember] = useState('BTC'),
    [tools, set] = useState(initialTools),
    [theme, apply] = useState('dark'),
    [sheet, open] = useState<Sheet>(null)
  const [grid, update] = useState<GridOptions>({
    sort: 'volume',
    span: HOUR,
    candles: false,
    stars: [],
    only: false,
  })
  const data = snapshot,
    markets = data.markets
  const token = path.startsWith('/perp-tokens'),
    home = path === '/',
    m = markets.find((a) => '/perps/' + a.s === path),
    desk = !!m,
    shop = home || token
  const activeToken = data.tokens.find((t) => path === '/perp-tokens/' + t.name)
  const blocked = geoBlockEnabled && restricted
  function visit(dest: string) {
    const clean = dest.replace(/\/+$/, '') || '/'
    open(null)
    view(clean)
    if (clean.startsWith('/perps/')) remember(clean.split('/')[2]!)
    if (!clean.startsWith('/perps/')) set((prev) => ({ ...prev, focus: false }))
    window.scrollTo(0, 0)
  }
  function go(dest: string) {
    visit(dest)
    onNavigate?.(dest)
  }
  useEffect(() => {
    if (!onNavigate) return
    function restore() {
      visit(
        location.hash.startsWith('#/')
          ? location.hash.slice(1)
          : location.pathname.endsWith('.html') || location.protocol === 'file:'
            ? initialPath
            : location.pathname,
      )
    }
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [initialPath, onNavigate])
  const name = home ? 'Home' : token ? 'Perp Tokens' : 'Perps'

  return (
    <Snapshot.Provider value={data}>
      <main className={'wl50 ' + theme + (tools.focus ? ' focus' : '')} aria-label={name + ' Demo'}>
        <style>{styles(data.fonts)}</style>
        <header className="top">
          <div className="wrap row">
            <button className="word" aria-label="world.lol Home" onClick={() => go('/')}>
              <img src={data.logos[theme]} alt="world.lol" />
            </button>
            <span className="badge">Demo</span>
            <nav>
              {[
                ['Home', '/'],
                ['Perps', '/perps'],
                ['Perp Tokens', '/perp-tokens'],
              ].map(([label, dest]) => (
                <button
                  key={label}
                  aria-current={label === name ? 'page' : undefined}
                  onClick={() => go(dest!)}
                >
                  {label}
                </button>
              ))}
            </nav>
            <button
              className="wallet"
              aria-label="Shared Demo balance"
              onClick={() => open('cash')}
              data-field="cash"
            >
              <I n="wallet" size={18} />
              {usd(data.balance)}
              <I n="down" size={14} />
            </button>
            <button
              aria-label="Switch theme"
              className="theme"
              onClick={() => apply(theme === 'dark' ? 'light' : 'dark')}
            >
              <I n={theme === 'dark' ? 'sun' : 'moon'} size={21} />
            </button>
          </div>
        </header>
        <div className="wrap content">
          {blocked && !home ? (
            <Unavailable token={token} go={go} />
          ) : shop ? (
            <>
              {!blocked && <TokenShelf selected={activeToken} go={go} />}
              {home && <Pack open={open} />}
            </>
          ) : (
            <>
              <div className="bar">
                <h1>Perps</h1>
                <div className="seg dual" role="group" aria-label="Perps view">
                  <button aria-pressed={!desk} onClick={() => go('/perps')}>
                    <I n="grid" />
                    Market grid
                  </button>
                  <button aria-pressed={desk} onClick={() => go('/perps/' + (m?.s ?? last))}>
                    <I n="candles" />
                    Chart desk
                  </button>
                </div>
                {m && m.s !== 'BTC' && (
                  <button className="rose pending" onClick={() => go('/perps/BTC')}>
                    <I n="shieldAlert" />
                    BTC · Stop pending
                  </button>
                )}
                <span className="date" data-field="stamp">
                  <I n="clock" size={15} />
                  Recorded<span> · {data.stamp}</span>
                </span>
              </div>
              {!m ? (
                <MarketGrid go={go} state={grid} update={update} />
              ) : (
                <div className="desk">
                  <section className="panel graphpanel">
                    <MarketHeader key={m.s} m={m} go={go} />
                    {m.s === 'BTC' && <Warning open={open} />}
                    <Chart m={m} settings={tools} set={set} key={'chart' + m.s} />
                    {m.s === 'BTC' ? (
                      <Position m={m} open={open} />
                    ) : (
                      <div className="flat">
                        No open {m.s} position in this Demo.{' '}
                        <button onClick={() => go('/perps/BTC')}>
                          Review BTC fill <I n="right" />
                        </button>
                      </div>
                    )}
                  </section>
                  <Ticket key={m.s} m={m} go={go} period={(period) => set({ ...tools, period })} />
                </div>
              )}
            </>
          )}
          <footer data-field="stamp">Demo · Recorded {data.stamp} · No real trades</footer>
        </div>
        {sheet && (
          <Overlay
            title={{ fill: 'BTC fill details', cash: 'Demo balance', cart: 'Cart preview' }[sheet]}
            close={() => open(null)}
          >
            {sheet === 'fill' ? (
              <FillSheet />
            ) : sheet === 'cart' ? (
              <Pack open={open} cart />
            ) : (
              <>
                <h2>Shared Demo balance</h2>
                <Summary field="cash" name="Available">
                  {usd(data.balance)}
                </Summary>
                <p>Spot, Perp Tokens and Perps use this same balance. Previews don’t move funds.</p>
              </>
            )}
          </Overlay>
        )}
      </main>
    </Snapshot.Provider>
  )
}
export default PerpsDesk

function styles(fonts: string[]) {
  return `@font-face{font-family:WLBody;src:url(${fonts[0]}) format("woff2");font-weight:300 900} @font-face{font-family:WLTitle;src:url(${fonts[1]}) format("woff2");font-weight:300 900} .wl50{
&, & *{box-sizing:border-box}
&{--bg:#0c0e12;--plate:#16191f;--raised:#20242d;--soft:#101318;--ink:#f8f8fb;--sub:#acb4c4;--rule:#2a2f39;--up:#38dcb0;--down:#ff707e;--blue:#84b9ff;--rose:#ffb8cb;--accent:#ffbdd2;--violet:#be9cff;--brand:#e5203f;--active:#ff4960;--tint:#351624;--alert:#391d2d;--alertedge:#76445c;--radius:17px;--display:'WLTitle',sans-serif;
background:var(--bg);color:var(--ink);color-scheme:dark;min-height:100vh;font:550 14px/1.32 'WLBody',system-ui,sans-serif;font-variant-numeric:tabular-nums;font-synthesis:none}
&.light{--bg:#fbfaf6;--soft:#fbfaf6;--plate:white;--raised:#f3f0ea;--ink:#1b1a1f;--sub:#556070;--rule:#dededc;--blue:#2256b0;--up:#05745b;--down:#c52643;--rose:#981736;--accent:#961637;--violet:#7449bb;--active:#cc1a36;--alert:#fff1f6;--alertedge:#eab4dc;color-scheme:light}
button,input{font:inherit;color:inherit;background:none;border:0;padding:0;min-width:0;border-radius:9px}
button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;font-weight:670;transition:background-color .14s,color .14s,border-color .14s}
button:disabled{cursor:default;opacity:.34}
button:focus-visible,input:focus-visible,.plot:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
a{color:inherit}
h1,h2,p,strong,b{margin:0}
h1,h2,strong{font-family:var(--display);font-weight:770;letter-spacing:-.035em;line-height:1.1}
h1{font-size:30px}h2{font-size:23px}
b{font-weight:720}
em{font-style:normal;color:var(--sub)}small,footer{color:var(--sub);font-size:13px}
svg,.coin{flex:none;display:block}
.coin{display:inline-block;border-radius:50%;background-color:#212733}
.gain{color:var(--up)}.loss{color:var(--down)}.accent{color:var(--accent)}.violet{color:var(--violet)}.rose{color:var(--rose)}.blue{color:var(--blue)}
.wrap{width:100%;max-width:1664px;margin:auto;padding:0 clamp(18px,2.25vw,40px)}
.row,.pair,.reward,.date,.times,.seg,.sorting,.charttools,.zoom,.bar,.scale,.step,.discs{display:flex;align-items:center;gap:9px}
.pair{justify-content:space-between}
.top{background:var(--plate);border-bottom:1px solid var(--rule)}
.top .wrap{height:66px;gap:16px}
.word img{width:128px;display:block}
.badge,.cap{font-size:11px;line-height:1;font-weight:780}
.badge{letter-spacing:.085em;text-transform:uppercase;padding:6px 8px;border-radius:7px;color:var(--rose);background:var(--alert);border:1px solid var(--alertedge)}
nav{display:flex;gap:25px;height:100%;margin-left:26px;align-items:stretch}
nav button{position:relative;font-size:15px;color:var(--sub)}
nav button[aria-current],nav button:hover{color:var(--ink)}
nav button[aria-current]:after{position:absolute;height:3px;background:var(--brand);bottom:0;left:0;right:0;content:'';border-radius:3px}
.wallet,.chip{margin-left:auto;background:var(--raised);padding:0 15px;gap:10px;height:38px;border:1px solid var(--rule)}
.theme{color:var(--sub);height:36px;width:36px}
.bar{min-height:79px;gap:22px}
.date{color:var(--sub);font-size:13px;margin-left:auto;gap:6px}
.seg,.find{background:var(--plate);border:1px solid var(--rule);border-radius:12px;padding:4px;gap:3px;color:var(--sub)}
.seg button,.times button,.sorting button,.charttools button,.trigger{height:33px;padding:0 13px}
.seg button[aria-pressed=true],.times button[aria-pressed=true],.sorting button[aria-pressed=true],.trigger{background:var(--raised);color:var(--ink)}
.seg button[aria-pressed=true] svg,.sorting button[aria-pressed=true] svg{color:var(--active)}
.seg button:hover,.times button:hover,.sorting button:hover,.charttools button:hover,.theme:hover,.wallet:hover,.chip:hover,.lookup:hover,.drop button:hover,.alt:hover,.star:hover{color:var(--ink);background-color:var(--raised)}
.tools{display:flex;align-items:center;border-top:1px solid var(--rule);padding:12px 0 16px;gap:17px}
.sorting,.times,.zoom{color:var(--sub);gap:4px}
.sorting button[aria-pressed=true]:nth-child(3) svg,.star[aria-pressed=true] svg{color:var(--rose);fill:var(--rose)}
.find{margin-left:auto;display:flex;align-items:center;gap:7px;padding:0 12px;height:36px;border-radius:10px}
.find input{max-width:140px;width:100%}
.find:focus-within,.amount>span:focus-within{outline:1px solid var(--blue)}
.find input:focus-visible,.amount input:focus-visible{outline:0}
input::placeholder{color:var(--sub)}
.times button{padding:0 11px}
.lines{padding:2px}
.lines button{height:30px;padding:0 10px}
.tiles{display:grid;gap:14px;grid-template-columns:repeat(4,minmax(0,1fr))}
.panel,.tile{border:1px solid var(--rule);border-radius:var(--radius);background:var(--plate);min-width:0}
.tile{position:relative;transition:border-color .15s}
.tile:has(.tilemain:hover){border-color:var(--sub)}
.tilemain{display:flex;flex-direction:column;width:100%;overflow:hidden;gap:0;padding:15px 0 0;align-items:stretch;text-align:left;justify-content:start;border-radius:inherit}
.tile .title,.price,.floor{padding:0 16px}
.title strong{font-size:19px}
.cap{font-size:12px;padding:4px 6px;border-radius:6px;color:var(--sub);background:var(--raised);white-space:nowrap}
.tiny{display:flex;align-items:center;gap:3px;font-size:12px}
.star{position:absolute;right:5px;top:7px;height:44px;width:44px;color:var(--sub)}
.price{line-height:1;margin:10px 0 3px}
.price b{font-family:var(--display);letter-spacing:-.045em;font-size:clamp(23px,1.95vw,31px);font-weight:760}
.price span{font-size:15px;font-weight:770}
.mini{width:100%;height:clamp(85px,7vw,125px)}
.floor{border-top:1px solid var(--rule);height:37px;color:var(--sub);font-weight:570;font-size:13px}
.floor b{color:var(--ink);font-weight:670;margin-left:3px}
.floor span:last-child,.foot svg{display:inline-flex;align-items:center;gap:4px;vertical-align:middle}
footer,.foot{text-align:center;padding:18px;color:var(--sub);font-size:13px}
.foot{padding-bottom:0}
.empty{text-align:center;padding:65px 20px}
.empty>*{margin:15px auto}


.desk{display:grid;grid-template-columns:minmax(0,1fr) clamp(325px,28vw,415px);gap:16px;align-items:start}
.focus .desk{grid-template-columns:minmax(0,1fr)}
.focus .plot{height:52vh}
.focus .ticket{display:none}
.graphpanel{--edge:20px}
.stats{display:flex;align-items:center;padding:15px var(--edge);justify-content:space-between;gap:12px;border-bottom:1px solid var(--rule)}
.stats>div{color:var(--sub);font-size:13px}
.stats>div>b{display:block;margin-top:4px;font-size:14px}
.stats>div>b:not(.accent){color:var(--ink)}
.last h1{font-size:26px;color:var(--ink);margin-bottom:2px}
.last span{font-weight:720}
.last em{font-weight:510}
.fly{position:relative}
.picker .trigger{background:var(--soft);border:1px solid var(--rule);height:56px;gap:10px;text-align:left;font-size:19px;font-weight:800;line-height:1.1;border-radius:13px}
.picker .trigger:hover{border-color:var(--sub)}
.trigger em{font-size:14px}
.trigger small{display:block;font-weight:540;font-size:12px;margin-top:3px}
.drop{position:absolute;top:calc(100% + 6px);left:0;z-index:12;background:var(--plate);border:1px solid var(--rule);color:var(--ink);box-shadow:0 18px 52px #0006;border-radius:15px;padding:10px}
.picker .drop{width:min(380px,calc(100vw - 46px));padding:12px}
.picker input{max-width:none}
.picker .find{background:var(--soft);height:40px}
.lookup{display:grid;width:100%;grid-template-columns:1fr 1fr .85fr;align-items:center;font-size:14px;gap:6px;height:42px;padding:0 8px;text-align:right}
.lookup span:first-child{display:flex;align-items:center;gap:8px}
.lookup[aria-pressed=true]{color:var(--blue);background:var(--raised)}
div.lookup{font-size:12px;color:var(--sub);height:34px}
.scroll{max-height:min(51vh,450px);overflow:auto;overscroll-behavior:contain}
.picker .drop small{display:block;text-align:center;padding:12px 0 1px}
.notice{margin:13px var(--edge) 0;border:1px solid var(--alertedge);border-radius:12px;width:calc(100% - 2 * var(--edge));background:var(--alert);padding:11px 14px;color:var(--rose);text-align:left;gap:12px}
.notice:hover{border-color:var(--rose)}
.notice strong{display:block;font:760 16px/1.3 'WLBody',sans-serif;letter-spacing:-.015em}
.notice>span>span{display:block;color:var(--ink);font-weight:540;font-size:13px;margin-top:2px}
.notice b{display:flex;align-items:center;gap:4px;margin-left:auto;font-size:13px;white-space:nowrap}
.graphs{padding:0 var(--edge);--scale:91px;--line:var(--up)}
.charttools{gap:16px;margin:11px 0 9px}
.charttools button{font-size:14px;padding:0 11px}
.zoom{margin-left:auto;gap:1px}
.zoom button{width:35px;padding:0}
.ind .trigger b{font-size:12px;color:var(--blue)}
.ind .drop{width:218px}
.ind .drop .pair{padding-left:11px}
.ind .study{display:flex;width:100%;justify-content:space-between;height:39px}
.ind .study[aria-pressed=true]{color:var(--blue)}
.ind .reset{font-size:12px;margin-top:5px;color:var(--sub)}
.quote,.studytext,.timeaxis,.osc,.tick,.tag,.current{font-size:12px;line-height:1.25}
.quote,.studytext{display:flex;align-items:center;flex-wrap:wrap;gap:3px 15px;color:var(--sub)}
.quote b{font-weight:680}
.studytext{margin-top:6px;font-weight:680}
.studytext:empty{display:none}
.plot{position:relative;height:clamp(242px,31vh,420px);margin:8px var(--scale) 0 0;cursor:crosshair;touch-action:pan-y;user-select:none;isolation:isolate}
.candleplot{width:100%;height:100%;display:block}
.tick,.tag,.current b{position:absolute;transform:translateY(-50%);white-space:nowrap}
.tick,.current b{left:calc(100% + 5px);width:var(--scale);text-align:center;color:var(--sub)}
.guide{border-top:1px dashed;position:absolute;left:0;right:0;opacity:.6;pointer-events:none}
.current{color:var(--line);opacity:1}
.current b{background:var(--line);color:var(--bg);padding:4px 0;border-radius:5px;top:0;font-weight:790}
.tag{border:1px solid currentColor;background:var(--soft);border-radius:5px;padding:2px 6px;left:0;font-weight:700}
.tag.rose{border-style:dashed}
.timeaxis{display:flex;justify-content:space-between;margin:7px var(--scale) 9px 0;color:var(--sub)}
.osc{border-top:1px solid var(--rule);position:relative;padding-top:6px;font-weight:690}
.osc svg{height:45px;width:calc(100% - var(--scale));display:block}
.osc b{position:absolute;font-weight:500;color:var(--sub);right:calc(var(--scale) / 2 - 8px);bottom:24px}
.osc b:last-child{bottom:6px}
.position,.flat{padding:14px var(--edge);border-top:1px solid var(--rule)}
.position strong{font-size:18px}
.ladder{display:grid;grid-template-columns:repeat(5,1fr);margin:16px 0 10px;font-size:12px;font-weight:660}
.ladder span{position:relative;text-align:center}
.ladder i{width:11px;height:11px;margin:0 auto 7px;border-radius:50%;display:block;background:currentColor;position:relative}
.ladder span:not(:last-child):before{content:'';position:absolute;left:50%;right:-50%;top:5px;border-top:2px solid var(--rule)}
.ladder .rose i,.ladder .gain i{background:var(--plate);border:2px dashed currentColor}
.ladder span:nth-child(4) i{box-shadow:0 0 0 2px var(--plate),0 0 0 3px var(--blue)}
.ladder b{display:block;color:var(--ink);margin-top:3px;font-size:14px}
.legend small,.legend button{font-size:12px}
.legend button,.flat button{color:var(--blue);gap:3px}
.flat{font-size:14px;color:var(--sub);display:flex;justify-content:space-between;gap:12px;align-items:center}


.ticket{padding:18px;display:grid;gap:11px}
.ticket .badge{color:var(--sub);border:1px solid var(--rule);background:var(--raised)}
.ticket .seg,.tokenfees .seg{background:var(--soft);border:0;gap:6px;padding:4px}
.ticket .seg button{flex:1}
.ticket .sides .seg{background:none;padding:0}
.sides button{background:var(--raised);height:40px;border:1px solid var(--rule);font-size:16px}


.sides button:first-child[aria-pressed=true]{color:var(--up);border-color:var(--up);background:color-mix(in srgb,var(--up) 12%,var(--plate))}
.sides button+button[aria-pressed=true]{color:var(--down);border-color:var(--down);background:color-mix(in srgb,var(--down) 12%,var(--plate))}
.balance{font-size:13px;color:var(--sub)}
.balance b{color:var(--ink);margin-left:2px}
.modes .drop,.ind .drop{right:0;left:auto}
.modes .drop button{width:170px;height:40px;display:flex;justify-content:start;padding-left:9px}
.modes .drop button[aria-pressed=true]{color:var(--blue)}
.amount{font-weight:680}
.amount>span{display:flex;align-items:center;gap:9px;height:45px;font-size:19px;font-weight:730;padding:0 13px;margin:6px 0 0;border:1px solid var(--rule);border-radius:10px;background:var(--soft)}
.amount b{font-size:16px;color:var(--sub)}
.amount input{width:100%}
.amount em{font-size:12px}
.step{font-size:15px;font-weight:720;gap:0;background:var(--soft);border-radius:9px}
.step button{background:var(--raised);width:30px;height:29px;margin:0 10px 0 0}
.step button+button{margin:0 0 0 10px}
input[type=range]{appearance:none;width:100%;margin:0;height:5px;accent-color:var(--brand);cursor:pointer}
input[type=range]::-webkit-slider-thumb{appearance:none;width:16px;height:16px;background:white;border:4px solid var(--brand);border-radius:50%}
.scale{color:var(--sub);font-size:12px}
.targets{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.targets>span{border-radius:10px;background:var(--soft);border:1px solid var(--rule);padding:10px;font-size:13px}
.targets b{font-size:16px;display:block;margin-top:3px}
.targets em{float:right}
.targets+small{font-size:12px;margin-top:-6px}
.receipt{border-top:1px solid var(--rule);padding-top:6px}
.desc{font-size:14px;padding:5px 0;color:var(--sub)}
.desc b{color:var(--ink);text-align:right}
.reward{color:var(--ink);gap:6px;font-weight:730}
.primary{background:var(--ink);color:var(--bg);min-height:44px;font-size:16px;width:100%;border-radius:11px;font-weight:750}
.primary:hover{filter:brightness(1.09)}
.buy{background:var(--up)}
.sell{background:var(--down)}
.funding{font-size:13px;color:var(--sub)}
.alt{display:flex;justify-content:flex-start;padding:11px 12px;gap:11px;border:1px solid var(--rule);text-align:left}
.alt span{font-size:13px;font-weight:550;color:var(--sub)}
.alt b{display:block;margin-top:3px;color:var(--ink);font-size:14px}
.alt>svg:last-child{margin-left:auto}
dialog{width:min(450px,calc(100% - 24px));padding:0;color:var(--ink);background:var(--plate);border-radius:20px;border:1px solid var(--rule);max-height:92dvh}
dialog::backdrop{background:#020409bb;backdrop-filter:blur(4px)}
.overlay{padding:20px}
.overlay>.pair:first-child button{width:38px;height:38px}
.overlay h2{margin:14px 0}
.overlay p,.shop p,.pack p{line-height:1.5;color:var(--sub);margin:10px 0 17px}
.overlay .primary,.pack .primary{margin-top:12px}
.progress{height:7px;background:var(--rule);border-radius:8px;overflow:hidden;margin:18px 0 9px}
.progress>div{background:var(--rose);height:100%}
.shop{margin-top:28px}
.shelf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}
.shop .w-pk{display:flex;flex-direction:column;text-align:left;gap:7px;align-items:stretch;border-radius:18px;padding:20px;position:relative;isolation:isolate;overflow:hidden}
.w-pk:after{content:'';position:absolute;right:-48px;top:9px;border-radius:50%;width:128px;height:128px;border:18px solid #ffffff0a;box-shadow:0 0 0 22px #ffffff07,0 0 0 45px #ffffff05;z-index:-1}
.w-pk:hover,.w-pk[aria-pressed=true]{outline:2px solid var(--ink);outline-offset:2px}
.w-pk strong{font-size:32px;margin-top:8px}
.tokenrate{margin-top:9px;font-size:13px}
.discs{gap:0;padding-left:6px}
.discs .coin{margin-left:-6px;box-shadow:0 0 0 2px #fff}
.tokenfees,.pack.panel{max-width:640px;padding:22px;margin:26px auto}
.tokenfees>.pair:first-child{margin-bottom:15px}
.pack .pair{min-height:39px}


/* Load after market.css. Stable dark palettes also work without the theme paint variables. */
.w-pk[data-coin^="pt-"] {
  --p1: #34355c; --p2: #1c1a35; --pi: #fff;
  background-color: #221f38;
  background-image: linear-gradient(135deg,var(--p1,#34355c),var(--p2,#1c1a35));
  color: var(--pi,#fff);
}
.w-pk[data-coin="pt-ivol"] { --p1:#523999; --p2:#271c52 }
.w-pk[data-coin="pt-vol"] { --p1:#7c2e64; --p2:#3e1735 }
.w-pk[data-coin="pt-bull"] { --p1:#006658; --p2:#062f33 }
.w-pk[data-coin="pt-ibull"] { --p1:#293b8a; --p2:#1c234e }
.w-pk[data-coin="pt-bear"] { --p1:#942a46; --p2:#40162d }
.w-pk[data-coin="pt-ibear"] { --p1:#225291; --p2:#182a52 }

@media(max-width:1240px){
.wide,.tiny span{display:none}
.tiles{gap:12px}
.price span{font-size:14px}
.graphpanel{--edge:15px}
.stats{gap:9px}
.ticket{padding:15px}
.desk{gap:14px}
}
@media(max-width:1000px){
.tiles{grid-template-columns:repeat(3,minmax(0,1fr))}
.desk{grid-template-columns:minmax(0,1fr)}
.stats .wide{display:block}
.ticket{max-width:650px;width:100%;margin:auto}
.bar{gap:13px}
.date span{display:none}
.tools{gap:8px}
.tools .find{max-width:160px}
nav{margin-left:8px;gap:14px}
.top .wrap{gap:10px}
.seg button,.times button,.sorting button{padding:0 9px}
}
@media(max-width:800px){
nav{margin:0;gap:11px}nav button{font-size:13px}
.stats .wide{display:none}
.tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
.tools{flex-wrap:wrap}
.sorting{width:100%}
.tools .find{margin-left:0;flex:1;margin-right:auto}
.bar h1{display:none}
.word img{width:104px}
.wallet{font-size:13px;padding:0 8px}
.shelf{grid-template-columns:1fr 1fr}
}
@media(max-width:660px){
&{--radius:14px}
.wrap{padding:0 12px}
.top .wrap{display:flex;flex-wrap:wrap;height:auto;gap:0 8px;padding-top:10px}
.word img{width:99px}
.badge{font-size:9px;padding:5px 6px}
nav{width:100%;order:9;gap:25px;height:40px;justify-content:center}
nav button{font-size:14px}
.wallet{font-size:13px;height:34px;gap:6px;margin-left:auto}
.wallet svg:last-child{display:none}
.theme{width:31px}
.bar{min-height:61px;gap:6px}
.date{font-size:12px}
.pending+.date{display:none}
.pending{font-size:11px;line-height:1.1;margin-left:auto;max-width:94px}
.dual{gap:2px}
.dual button{font-size:13px;padding:0 10px;height:32px;gap:6px}
.tools{padding:7px 0 12px;gap:8px 6px}
.sorting{gap:5px}
.sorting button{font-size:13px;height:36px;padding:0 10px}
.sorting button:last-child{margin-left:auto;width:40px}
.sorting .wide{display:none}
.times{gap:0}
.times button{font-size:13px;padding:0 10px;height:36px}
.lines{gap:0}.lines button{padding:0 9px}
.tools .find{min-width:0;font-size:12px;gap:5px;padding:0 7px}
.tiles{gap:10px}
.title .coin{width:24px!important;height:24px!important}
.tilemain{padding-top:10px}
.tile .title,.price,.floor{padding:0 10px}
.title{gap:5px}.title strong{font-size:16px}
.tiny{position:absolute;top:36px;left:10px;display:none}
.star{top:1px;right:0;width:34px;height:40px}
.star svg{width:16px}
.cap{font-size:10px;padding:3px 4px}
.price{margin-top:10px;align-items:start;flex-direction:column;gap:5px}
.price b{font-size:22px}
.price span{font-size:13px}
.mini{height:76px}
.floor{gap:2px;font-size:11px;height:32px}
.floor b{margin:0}
.floor span:last-child{gap:1px}
.floor svg{width:12px}
.foot,footer{font-size:12px;line-height:1.5;padding:16px 3px 0}
footer{padding-bottom:16px}
.graphpanel{--edge:11px}
.stats{display:grid;grid-template-columns:1fr 1fr;padding:10px var(--edge) 0;gap:8px 5px;border:none}
.stats>div[data-field]{font-size:11px;display:flex;gap:4px;justify-content:start;align-items:baseline}
.stats>div[data-field]:last-child{justify-content:end}
.stats>div[data-field] b{font-size:12px;margin:0}
.last{text-align:right}
.last h1{font-size:23px}
.picker .trigger{height:47px;gap:7px;padding:0 8px;font-size:17px}
.picker .trigger .coin{width:29px!important;height:29px!important}
.trigger small{font-size:11px}
.trigger em{font-size:13px}
.picker .drop{padding:9px;top:52px}
.lookup{font-size:13px}
.notice{align-items:start;gap:8px;padding:9px;margin-top:9px}
.notice>svg{width:20px;height:20px}
.notice strong{font-size:15px}
.notice>span>span{font-size:12px;line-height:1.32}
.notice b{align-self:center}
.notice b span{display:none}
.graphs{--scale:64px}
.charttools{gap:5px;justify-content:space-between;margin:7px 0}
.charttools .times{flex:1;justify-content:space-between}
.charttools button{padding:0 6px;font-size:12px;height:34px}
.zoom{margin-left:0}
.zoom button{width:26px}
.zoom button:nth-child(-n+2){display:none}
.ind .trigger{gap:4px;padding:0 8px}
.ind .trigger b{display:none}
.ind .trigger svg{width:14px}
.quote,.studytext{gap:4px 10px;font-size:11px;min-height:14px}
.quote span:last-child{display:none}
.plot{height:235px}
.tick,.current b,.tag,.timeaxis,.osc,.osc b{font-size:10px}
.tick,.current b{left:calc(100% + 1px);letter-spacing:-.025em}
.tag{padding:2px 4px;font-size:10px;line-height:1}
.timeaxis{margin-top:5px;margin-bottom:5px}
.timeaxis span:nth-child(even){display:none}
.osc svg{height:39px}
.position,.flat{padding:12px var(--edge)}
.position .row{gap:5px;font-size:12px}
.position strong{font-size:15px}
.ladder{margin-top:13px;font-size:10px}
.ladder b{font-size:11px;letter-spacing:-.025em}
.legend button,.legend small{font-size:10px}
.legend button{min-height:29px}
.ticket{gap:13px;padding:16px}
.ticket .seg button{height:40px}
.step button{height:37px;width:38px}
input[type=range]{margin:6px 0}
.shop .pair h1{font-size:23px}
.shop .reward{font-size:12px}
.shop .w-pk{padding:14px}
.w-pk strong{font-size:25px}
.w-pk b,.tokenrate{font-size:12px}
.shelf{gap:10px}
.tokenfees,.pack.panel{padding:14px}
.tokenfees .pair:first-child{align-items:start}
.tokenfees .desc,.pack .desc,.overlay .desc{font-size:13px}
}
@media(max-width:365px){
.wrap{padding:0 8px}
.top .wrap{gap:0 5px}
.word img{width:87px}
.tiles{gap:7px}
.floor{font-size:10px}
.floor,.tile .title,.price{padding:0 7px}
.tools .times button{padding:0 6px}
.price b{font-size:19px}
.dual button{padding:0 6px}
.charttools button{padding:0 4px}
.ind .trigger svg,.date svg{display:none}
.tick,.current b,.tag,.ladder b{font-size:9px}
.notice strong{font-size:14px}
.stats>div[data-field]{font-size:10px}
.stats>div[data-field] b{font-size:11px}
}
@media(min-width:1001px) and (max-height:940px){
.top .wrap{height:59px}.bar{min-height:65px}.tools{padding:8px 0 12px}
.tilemain{padding-top:12px}.mini{height:clamp(74px,10.5vh,95px)}.floor{height:34px}
.tiles{gap:12px}
.ticket{gap:9px;padding:16px}
.stats{padding-block:12px}.notice{margin-top:11px;padding-block:9px}
.position{padding-block:13px}.ladder{margin:13px 0 9px}
.plot{height:clamp(240px,30vh,288px)}
.charttools{margin:8px 0}
}
@media(max-width:660px){
.stats>.wide[data-field]{display:none}
.tile[data-symbol="BTC"] .tiny{display:flex;left:auto;right:12px;top:73px}
.tile[data-symbol="BTC"] .tiny span{display:inline;font-size:10px}
.tile[data-symbol="BTC"] .tiny svg{width:12px}
.focus .zoom button:nth-child(-n+2){display:inline-flex}
.focus .ind .trigger span{display:none}
.focus .ind .trigger svg{display:block}
.zoom button:last-child{min-width:28px}
.charttools .times button{min-width:25px}
}
@media(max-width:370px){.tile[data-symbol="BTC"] .tiny span{display:none}}

}`
}
