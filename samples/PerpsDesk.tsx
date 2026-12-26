"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  CandlestickChart,
  LayoutGrid,
  Play,
  Pause,
  StepBack,
  StepForward,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Expand,
  TriangleAlert,
  Search,
  ArrowDownWideNarrow,
  ShieldAlert,
  LineChart,
  Minus,
  Moon,
  Plus,
  ShoppingCart,
  SlidersHorizontal,
  Sun,
  Wallet,
  X,
} from "lucide-react";

export type Frame = "5m" | "15m" | "30m" | "1h" | "4h" | "1D";
export type Bar = readonly [
  utcSeconds: number,
  open: number,
  high: number,
  low: number,
  close: number,
  volumeUsd: number,
];
export interface Market {
  symbol: string;
  name: string;
  icon: string;
  price: number;
  change: number;
  decimals: number;
  maxLeverage: number;
  annualFunding: number;
  openInterest: number;
  volume: number;
  series: Record<Frame, readonly Bar[]>;
}

export interface DeskSnapshot {
  markets: readonly Market[];
  asOf: string;
  initialSymbol: string;
  initialMarginCents: number;
  demoBalanceCents: number;
  era: number;
  partialFill: { symbol: string; filled: number; requested: number };
  brand: { logo: string; night: string; lol: string; head: string; body: string };
  ensemble: readonly { symbol: string; description: string }[];
  spot: readonly { symbol: string; icon: string; spike: number; feeBps: number }[];
  packOwnedSymbols: readonly string[];
}
export type DeskRoute = "/" | "/shop" | "/perp-tokens" | "/perps" | `/perps/${string}`;
export interface PerpsDeskProps {
  snapshot: DeskSnapshot;
  /** A route supplied by the page, e.g. /perps or /perps/BTC. */
  initialPath?: DeskRoute;
  /** Controlled hosts can handle route changes. Only paths are emitted. */
  onNavigate?: (path: DeskRoute) => void;
  /** Keep disabled in this design handoff. The second prop only selects the preview state. */
  geoBlockEnabled?: boolean;
  notOffered?: boolean;
}
const F = 100,
  frames: Frame[] = ["5m", "15m", "30m", "1h", "4h", "1D"];
const round = (v: number) => Math.round(v + 1e-8);
const num = (n: number, d = 2) =>
  n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const usd = (n: number, d = 2) => "$" + num(n, d);
const money = (cents: number) => usd(cents / 100);
const sign = (n: number) => (n < 0 ? "−" : n > 0 ? "+" : "");
const reward = (n: number) => num(n / 1e6, 4).replace(/\.?0+$/, "") + " LOL";
const compact = (n: number) => (n >= 1e9 ? usd(n / 1e9) + "B" : usd(n / 1e6) + "M");
const parse = (v: string) => (/^\d{1,8}(?:\.\d{0,2})?$/.test(v) ? round(Number(v) * 100) : 0);
const stamp = (t: number, day = false) =>
  new Date(t * 1000).toLocaleString(
    "en-US",
    day
      ? { month: "short", day: "numeric", timeZone: "UTC" }
      : { hourCycle: "h23", hour: "2-digit", minute: "2-digit", timeZone: "UTC" },
  );
const number = (id: string, value: ReactNode) => <span data-field={id}>{value}</span>;
function ema(rows: readonly Bar[], period: number) {
  let x = rows[0]![4];
  return rows.map((r) => (x += ((r[4] - x) * 2) / (period + 1)));
}

function Spark({ market: m }: { market: Market }) {
  const values = m.series["30m"].slice(-48).map((x) => x[4]);
  const low = Math.min(...values),
    range = Math.max(...values) - low || 1;
  const points = values.map(
    (y, i) => [3 + (294 * i) / Math.max(1, values.length - 1), 61 - (53 * (y - low)) / range] as const,
  );
  const d = "M" + points.map((pt) => pt.join(" ")).join("L"),
    last = points.at(-1)!;
  const id = useId();
  return (
    <svg
      viewBox="0 0 300 72"
      preserveAspectRatio="none"
      data-series={"spark." + m.symbol}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity=".23" />
          <stop offset="100%" stopColor="currentColor" stopOpacity=".01" />
        </linearGradient>
      </defs>
      <path d={d + " L297 72H3Z"} fill={`url(#${id})`} />
      <path
        d={`M3 ${points[0]![1]}H297`}
        fill="none"
        stroke="currentColor"
        strokeOpacity=".25"
        strokeDasharray="3 4"
      />
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={last[0]} cy={last[1]} r="3" fill="currentColor" />
    </svg>
  );
}
// Rolling, volume-weighted typical price. Infer base quantity from each bar's USD volume.
function rollingVWAP(rows: readonly Bar[]) {
  return rows.map((r, i) => {
    let usdVolume = 0,
      base = 0;
    for (const b of rows.slice(Math.max(0, i - 19), i + 1)) {
      const typical = (b[2] + b[3] + b[4]) / 3;
      if (typical > 0) {
        usdVolume += b[5];
        base += b[5] / typical;
      }
    }
    return base ? usdVolume / base : r[4];
  });
}
function Chart({
  market: m,
  frame,
  lines,
  averages,
  weighted,
  volume,
  end,
}: {
  market: Market;
  frame: Frame;
  lines: boolean;
  averages: boolean;
  weighted: boolean;
  volume: boolean;
  end: number;
}) {
  const [point, setPoint] = useState<number | null>(null);
  const rows = m.series[frame].slice(0, end),
    last = rows.at(-1)![4],
    bars = rows.slice(-58),
    count = bars.length;
  const fast = ema(rows, 9).slice(-count),
    slow = ema(rows, 21).slice(-count);
  const vwap = weighted ? rollingVWAP(rows).slice(-count) : [];
  const hi = Math.max(...bars.map((b) => b[2]), ...vwap, ...(averages ? [...fast, ...slow] : []));
  const lo = Math.min(...bars.map((b) => b[3]), ...vwap, ...(averages ? [...fast, ...slow] : []));
  const gap = Math.max(hi - lo, 10 ** -m.decimals * 6);
  const high = hi + gap * 0.075,
    low = lo - gap * 0.075;
  const X = (i: number) => ((i + 0.5) * 900) / count,
    Y = (v: number) => 12 + (224 * (high - v)) / (high - low);
  const scale = 53 / Math.max(1, ...bars.map((b) => b[5])),
    w = (900 / count) * 0.72;
  const path = (y: number[]) => y.map((v, i) => (i ? "L" : "M") + X(i) + " " + Y(v)).join(" ");
  const selected = point === null ? count - 1 : Math.min(point, count - 1),
    r = bars[selected]!;
  const isDay = frame === "1D" || frame === "4h";
  return (
    <div className="visual">
      <div className="readout">
        {point === null ? (
          <>
            {averages && (
              <>
                <b className="ema9">
                  {number("ema.fast", "EMA 9")}{" "}
                  {number("ema.fast.value", num(fast[selected]!, m.decimals))}
                </b>
                <b className="ema21">
                  {number("ema.slow", "EMA 21")}{" "}
                  {number("ema.slow.value", num(slow[selected]!, m.decimals))}
                </b>
              </>
            )}
            {weighted && (
              <b className="vwap">
                {number("vwap.period", "VWAP 20")}{" "}
                {number("vwap.value", num(vwap[selected]!, m.decimals))}
              </b>
            )}
            {volume && (
              <span className="volumeLabel">Vol {number("bar.volume", usd(r[5] / 1e6, 1) + "M")}</span>
            )}
          </>
        ) : (
          <>
            {number("hover.time", stamp(r[0], isDay))}
            {(["O", "H", "L", "C"] as const).map((k, i) => (
              <span key={k}>
                {k} {number("hover." + k, num(r[i + 1]!, m.decimals))}
              </span>
            ))}
          </>
        )}
        <span className="utc">UTC</span>
      </div>
      <div
        className="plot"
        role="img"
        aria-label={m.name + " " + frame + " recorded prices and volume"}
        data-series="ohlcv"
        tabIndex={0}
        onPointerMove={(e) => {
          const a = e.currentTarget.getBoundingClientRect();
          setPoint(
            Math.max(0, Math.min(count - 1, Math.floor((count * (e.clientX - a.left)) / a.width))),
          );
        }}
        onPointerLeave={() => setPoint(null)}
        onBlur={() => setPoint(null)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setPoint(null);
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            setPoint(Math.max(0, Math.min(count - 1, selected + (e.key === "ArrowRight" ? 1 : -1))));
          }
        }}
      >
        <svg viewBox="0 0 900 315" preserveAspectRatio="none" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} stroke="var(--grid)" strokeWidth="1">
              <path d={`M0 ${12 + 44.8 * i}H900`} />
              <path d={`M${30 + 166 * i} 0V315`} strokeDasharray="4 5" />
            </g>
          ))}
          {bars.map(([t, o, h, l, c, v], i) => (
            <g key={t} fill={c >= o ? "var(--up)" : "var(--down)"}>
              {volume && (
                <rect
                  x={X(i) - w / 2}
                  y={314 - v * scale}
                  width={w}
                  height={Math.max(1, v * scale)}
                  opacity=".35"
                  rx=".6"
                />
              )}
              {!lines && (
                <>
                  <path
                    d={`M${X(i)} ${Y(h)}V${Y(l)}`}
                    stroke={c >= o ? "var(--up)" : "var(--down)"}
                    strokeWidth="1.4"
                    vectorEffect="non-scaling-stroke"
                  />
                  <rect
                    x={X(i) - w / 2}
                    width={w}
                    y={Math.min(Y(o), Y(c))}
                    height={Math.max(1.6, Math.abs(Y(c) - Y(o)))}
                    rx="1.1"
                  />
                </>
              )}
            </g>
          ))}
          {lines && (
            <path
              d={path(bars.map((b) => b[4]))}
              stroke="var(--up)"
              fill="none"
              strokeWidth="2.4"
              vectorEffect="non-scaling-stroke"
            />
          )}
          {weighted && (
            <path
              data-series="overlay.vwap"
              d={path(vwap)}
              fill="none"
              stroke="var(--blue)"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
          )}
          {averages &&
            [fast, slow].map((a, i) => (
              <path
                data-series={i ? "overlay.slow" : "overlay.fast"}
                key={i}
                d={path(a)}
                fill="none"
                stroke={i ? "var(--orange)" : "var(--violet)"}
                strokeLinejoin="round"
                strokeWidth="1.55"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          <path d={`M0 ${Y(last)}H900`} stroke="var(--green)" strokeDasharray="5 4" strokeWidth="1.2" />
          {point !== null && (
            <path
              d={`M${X(selected)} 0V315 M0 ${Y(r[4])}H900`}
              stroke="var(--muted)"
              strokeDasharray="4 4"
            />
          )}
        </svg>
        <i
          className={"cursorDot" + (point === null ? "" : " inspecting")}
          style={{ top: Y(r[4]) / 3.15 + "%", left: X(selected) / 9 + "%" }}
        />
        {[0, 1, 2, 3, 4, 5].map((i) =>
          Math.abs(12 + 44.8 * i - Y(last)) < 25 ? null : (
            <span className="tick" key={i} style={{ top: (12 + 44.8 * i) / 3.15 + "%" }}>
              {number(
                "scale." + i,
                num(high - ((high - low) * i) / 5, m.symbol === "BTC" ? 0 : m.decimals),
              )}
            </span>
          ),
        )}
        <span className="tick priceTag" style={{ top: Y(last) / 3.15 + "%" }}>
          {number("chart.mark", num(last, m.decimals))}
        </span>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = Math.floor(((30 + 166 * i) * count) / 900);
          return (
            <span key={i} className="time" style={{ left: X(x) / 9 + "%" }}>
              {number("time." + i, stamp(bars[x]![0], isDay))}
            </span>
          );
        })}
      </div>
    </div>
  );
}

type Panel = "replay" | "markets" | "chart" | "risk" | "balance" | "fees" | "pack" | "stop" | "token";
function Sheet({
  title,
  close,
  children,
  wide,
  anchor,
}: {
  anchor: HTMLButtonElement | null;
  title: string;
  close: () => void;
  children: ReactNode;
  wide: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    function place() {
      d.style.removeProperty("inset");
      d.style.removeProperty("margin");
      if (!anchor) return;
      const box = anchor.getBoundingClientRect();
      if (box.bottom < 0 || box.bottom + d.offsetHeight + 24 > window.innerHeight) return;
      const x = Math.min(Math.max(box.left, 9), window.innerWidth - d.offsetWidth - 9);
      d.style.inset = `${box.bottom + 8}px auto auto ${x}px`;
      d.style.margin = "0";
    }
    place();
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("resize", place);
      d.close();
    };
  }, [anchor]);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={wide ? "wide" : anchor ? "dropdown" : ""}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="sheet">
        <header>
          <h2>{title}</h2>
          <button type="button" aria-label="Close dialog" onClick={close}>
            <X size={20} />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

/** A purely visual desk. Inputs only change the preview on this screen. */
export default function PerpsDesk({
  snapshot: s,
  initialPath = "/perps",
  onNavigate,
  geoBlockEnabled = false,
  notOffered = false,
}: PerpsDeskProps) {
  const [route, go] = useState<DeskRoute>(initialPath);
  const [prior, remember] = useState(s.initialSymbol);
  const current = route.startsWith("/perps/") ? route.slice(7) : prior;
  const m = s.markets.find((x) => x.symbol === current) ?? s.markets[0]!;
  const sym = m.symbol,
    grid = route === "/perps",
    advanced = route.startsWith("/perps/");
  const home = route === "/",
    tokens = route === "/perp-tokens",
    spot = route === "/shop";
  const blocked = geoBlockEnabled && notOffered;
  const marketAnchor = useRef<HTMLButtonElement>(null);
  const [panel, open] = useState<Panel | null>(null);
  const [night, dark] = useState(false),
    [indicators, configure] = useState(false);
  const [search, query] = useState(""),
    [rank, sortBy] = useState<"volume" | "openInterest" | "change">("volume");
  const [token, seeToken] = useState(s.ensemble[0]!.symbol);
  const [withdraw, showWithdrawal] = useState(false);
  const [side, direction] = useState<1 | -1>(1),
    [chosenLev, leverage] = useState(5);
  const lev = Math.min(m.maxLeverage, chosenLev);
  const [frame, chooseFrame] = useState<Frame>("30m"),
    [lines, line] = useState(false),
    [avg, average] = useState(true);
  const [weighted, setWeighted] = useState(false),
    [volume, setVolume] = useState(true);
  const [playing, play] = useState(false),
    [offset, seek] = useState(0);
  const [amount, setAmount] = useState(String(s.initialMarginCents / 100)),
    [cross, setCross] = useState(false);
  const sorted = [...s.markets].sort((a, b) => b.volume - a.volume || a.symbol.localeCompare(b.symbol));
  const lastStep = Math.min(24, Math.max(0, m.series[frame].length - 58));
  const end = m.series[frame].length - (panel === "replay" ? lastStep - offset : 0);
  const replayBar = m.series[frame][end - 1]!;
  useEffect(() => {
    if (!playing || panel !== "replay" || blocked) return;
    if (offset >= lastStep) {
      play(false);
      return;
    }
    const timer = setTimeout(() => seek((n) => Math.min(lastStep, n + 1)), 620);
    return () => clearTimeout(timer);
  }, [playing, panel, offset, lastStep, blocked]);
  const beginReplay = () => {
    seek(0);
    play(false);
    configure(false);
    open("replay");
  };

  const close = () => {
    open(null);
    play(false);
  };
  const navigate = (path: DeskRoute) => {
    if (path.startsWith("/perps/")) remember(path.slice(7));
    leverage(5);
    setCross(false);
    direction(1);
    setAmount(String(s.initialMarginCents / 100));
    configure(false);
    query("");
    close();
    go(path);
    onNavigate?.(path);
  };
  const setMarket = (symbol: string) => navigate(`/perps/${symbol}`);
  useEffect(() => {
    if (blocked && panel !== "pack" && panel !== "balance") {
      open(null);
      play(false);
    }
  }, [blocked, panel]);
  const filtered = sorted
    .filter((x) => (x.symbol + " " + x.name).toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => b[rank] - a[rank] || a.symbol.localeCompare(b.symbol));
  const amountCents = parse(amount),
    exposure = (amountCents * lev) / 100;
  const eligibleFee = (exposure * F) / 100000;
  const rate = 100 / 2 ** (s.era - 1);
  const priceText = usd(m.price, m.decimals);
  const pct = (v: number) => sign(v) + num(Math.abs(v)) + "%";
  const demoCash = money(s.demoBalanceCents);
  const coin = (k: string) => s.spot.find((x) => x.symbol === k && !s.packOwnedSymbols.includes(k));
  const third = s.spot
    .filter(
      (x) => !["SOL", "JUP"].includes(x.symbol) && !s.packOwnedSymbols.includes(x.symbol) && x.spike > 1,
    )
    .sort((a, b) => b.spike - a.spike || a.symbol.localeCompare(b.symbol))[0];
  const picks = [coin("SOL"), coin("JUP"), third].filter((c): c is DeskSnapshot["spot"][number] => !!c);
  const pack = picks.map((x, i) => {
    const cents = i === 0 ? 5000 : 2500;
    return { ...x, cents, fee: round((cents * x.feeBps) / 10000) };
  });
  const packFee = pack.reduce((n, x) => n + x.fee, 0),
    packTotal = pack.reduce((n, x) => n + x.cents, packFee);
  const active = s.partialFill,
    progress = (100 * active.filled) / active.requested;
  const mark = (label: string, value: ReactNode) => (
    <div className="pair">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
  const showToken = (symbol: string) => {
    seeToken(symbol);
    showWithdrawal(false);
    open("token");
  };
  const titles: Record<Panel, string> = {
    markets: "Choose a market",
    replay: sym + "-PERP · Replay",
    chart: sym + "-PERP",
    risk: "Margin mode",
    fees: "Perps fees and LOL",
    balance: "Shared demo balance",
    pack: "Cart preview",
    stop: "Stop status",
    token: token + " · Fee breakdown",
  };
  const mode = frames.indexOf(frame) < 3 ? "Day" : "Swing";
  const replayButton = (
    <button className="replayBtn" onClick={beginReplay} aria-label="Replay candles">
      <Play size={14} fill="currentColor" />
      Replay
    </button>
  );
  const indicatorButton = (
    <button className="indicatorBtn" aria-expanded={indicators} onClick={() => configure(!indicators)}>
      <ChartNoAxesCombined size={16} />
      Indicators
    </button>
  );
  const studies = (
    <div className="studies row" role="group" aria-label="Indicators">
      <button aria-pressed={avg} onClick={() => average(!avg)}>
        {avg && <Check size={14} />}
        {number("study.ema", "EMA 9 / 21")}
      </button>
      <button aria-pressed={weighted} onClick={() => setWeighted(!weighted)}>
        {weighted && <Check size={14} />}
        {number("study.vwap", "VWAP 20")}
      </button>
      <button aria-pressed={volume} onClick={() => setVolume(!volume)}>
        {volume && <Check size={14} />}Volume
      </button>
      <button aria-label="Hide indicators menu" onClick={() => configure(false)}>
        <X size={15} />
      </button>
    </div>
  );
  const chart = (
    <>
      <div className="tools row">
        <div className="seg mode">
          {["Day", "Swing"].map((k) => (
            <button
              key={k}
              aria-pressed={mode === k}
              onClick={() => chooseFrame(k === "Day" ? "30m" : "4h")}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="frames row">
          {frames.map((k) => (
            <button key={k} aria-pressed={frame === k} onClick={() => chooseFrame(k)}>
              {number("frame." + k, k)}
            </button>
          ))}
        </div>
        <div className="icons row">
          {panel !== "chart" && replayButton}
          {indicatorButton}
          <button aria-label="Switch chart type" title="Switch chart type" onClick={() => line(!lines)}>
            {lines ? <CandlestickChart size={18} /> : <LineChart size={18} />}
          </button>
          {panel !== "chart" && (
            <button aria-label="Expand chart" title="Expand chart" onClick={() => open("chart")}>
              <Expand size={17} />
            </button>
          )}
        </div>
      </div>
      {indicators && studies}
      <Chart
        key={m.symbol + frame}
        market={m}
        frame={frame}
        averages={avg}
        lines={lines}
        weighted={weighted}
        volume={volume}
        end={m.series[frame].length}
      />
    </>
  );
  const partial = (
    <section className="partial card" aria-label="Partly filled example">
      <div className="row fillLine">
        <strong>{active.symbol}-PERP</strong>
        <small>Partly filled</small>
        <b>{number("stop.percent", num(progress, 0) + "%")}</b>
      </div>
      <div className="track">
        <i style={{ width: progress + "%" }} />
      </div>
      <div className="row warning">
        <TriangleAlert size={21} />
        <div>
          <strong>Your stop is not active yet</strong>
          <p>
            The {number("stop.filled", num(active.filled, 3) + " " + active.symbol)} already filled has
            no stop protection.
          </p>
        </div>
        <button className="subtle" onClick={() => open("stop")}>
          Details <ChevronRight size={15} />
        </button>
      </div>
    </section>
  );
  const feeNote = (
    <section className="card feeNote">
      <h2>Fees and LOL</h2>
      {mark("world.lol · buy or sell", number("tokens.shop", "0.25%"))}
      {mark("Ensemble · deposit", number("tokens.deposit", "0.10%"))}
      {mark("Ensemble · withdrawal", number("tokens.withdrawal", "0.30%"))}
      <p>
        Earn {number("tokens.boost", "2× LOL")} on the world.lol fee only. Ensemble fees earn no LOL.
      </p>
    </section>
  );
  const packCard = (
    <article className="card packCard">
      <h2>Solana pack</h2>
      {pack.length === 3 ? (
        <>
          <p>The last slot goes to the highest trending Solana coin you don’t already own.</p>
          {pack.map((x, i) => (
            <div key={x.symbol} className="pair packLine">
              <span>
                <img src={x.icon} alt="" width={29} />
                <strong>{x.symbol}</strong>
                {i === 2 && <small>Trending</small>}
              </span>
              {number("pack.allocation." + i, money(x.cents))}
            </div>
          ))}
          {mark("Shop fees", number("pack.costs", money(packFee)))}
          <button className="cta" onClick={() => open("pack")}>
            Preview cart · {number("pack.total", money(packTotal))} <ArrowRight size={16} />
          </button>
        </>
      ) : (
        <p>No eligible pack in this example.</p>
      )}
    </article>
  );
  return (
    <main className={"wlPerps" + (night ? " night" : "")}>
      <style>
        {`@font-face{font-family:WLBody;font-weight:100 900;src:url("${s.brand.body}") format("woff2")}@font-face{font-family:WLHead;font-weight:200 800;src:url("${s.brand.head}") format("woff2")}` +
          styles}
      </style>

      <div className="top">
        <div className="wrap row">
          <button className="logo" onClick={() => navigate("/")} aria-label="world.lol home">
            <img src={night ? s.brand.night : s.brand.logo} width={132} height={30} alt="world.lol" />
          </button>
          <nav className="row">
            <button aria-current={home ? "page" : undefined} onClick={() => navigate("/")}>
              Home
            </button>
            <button aria-current={spot ? "page" : undefined} onClick={() => navigate("/shop")}>
              Shop
            </button>
            <button
              aria-current={grid || advanced ? "page" : undefined}
              onClick={() => navigate("/perps")}
            >
              Perps
            </button>
            <button aria-current={tokens ? "page" : undefined} onClick={() => navigate("/perp-tokens")}>
              Perp Tokens <span className="boost">{number("token.multiplier", "2× LOL")}</span>
            </button>
          </nav>
          <div className="utilities row">
            <span className="demo">
              <i />
              Demo
            </span>
            <button className="theme" aria-label="Switch theme" onClick={() => dark(!night)}>
              {night ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button className="wallet row" onClick={() => open("balance")}>
              <Wallet size={17} />
              {number("balance", demoCash)}
              <ChevronDown size={15} />
            </button>
            <button aria-label="Cart preview" className="cart" onClick={() => open("pack")}>
              <ShoppingCart size={20} />
            </button>
          </div>
        </div>
      </div>
      <div className="wrap">
        {(grid || advanced) && !blocked && (
          <div className="viewBar row">
            <h1>Perps</h1>
            <div className="viewToggle seg" role="group" aria-label="Perps view">
              <button aria-pressed={grid} onClick={() => navigate("/perps")}>
                <LayoutGrid size={16} />
                Market grid
              </button>
              <button aria-pressed={advanced} onClick={() => setMarket(sym)}>
                <CandlestickChart size={17} />
                Advanced chart
              </button>
            </div>
            {grid ? (
              <div className="gridControls row">
                <label className="row find">
                  <Search size={17} />
                  <input
                    aria-label="Find market"
                    type="search"
                    placeholder="Find market"
                    value={search}
                    onChange={(e) => query(e.target.value)}
                  />
                </label>
                <label className="row ranking">
                  <ArrowDownWideNarrow size={17} />
                  <span>
                    {rank === "volume"
                      ? number("grid.period", "24h volume")
                      : rank === "openInterest"
                        ? "Open interest"
                        : number("grid.gain", "24h change")}
                  </span>
                  <ChevronDown size={15} />
                  <select
                    aria-label="Sort markets"
                    value={rank}
                    onChange={(e) => sortBy(e.target.value as typeof rank)}
                  >
                    <option data-field="sort.volume" value="volume">
                      24h volume
                    </option>
                    <option value="openInterest">Open interest</option>
                    <option data-field="sort.change" value="change">
                      24h change
                    </option>
                  </select>
                </label>
              </div>
            ) : (
              <div className="advancedTools row">
                {replayButton}
                {indicatorButton}
              </div>
            )}
          </div>
        )}
        <section className="tiles" aria-label="Perpetual markets" hidden={!grid || blocked}>
          {filtered.map((x) => (
            <button
              type="button"
              className="card tile"
              key={x.symbol}
              data-market={x.symbol}
              onClick={() => setMarket(x.symbol)}
            >
              <span className="row tileName">
                <img alt="" src={x.icon} width={37} height={37} />
                <span>
                  {x.symbol}
                  <small>{x.name}</small>
                </span>
                <b>{number("grid." + x.symbol + ".max", x.maxLeverage + "×")} max</b>
              </span>
              <span className="tileQuote">
                {number("grid." + x.symbol + ".price", usd(x.price, x.decimals))}
              </span>
              <span className={"movement row " + (x.change < 0 ? "red" : "green")}>
                {x.change < 0 ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
                {number("grid." + x.symbol + ".change", pct(x.change))}
                <small>{number("grid." + x.symbol + ".period", "24h")}</small>
              </span>
              <span className={"mini " + (x.change >= 0 ? "green" : "red")}>
                <Spark market={x} />
              </span>
              <span className="statsLine row">
                <span>
                  <small>Volume</small>
                  {number("grid." + x.symbol + ".volume", compact(x.volume))}
                </span>
                <span>
                  <small>Open interest</small>
                  {number("grid." + x.symbol + ".oi", compact(x.openInterest))}
                </span>
              </span>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="card empty">
              No matching markets. <button onClick={() => query("")}>Clear search</button>
            </div>
          )}
        </section>
        <div className="layout" hidden={!advanced || blocked}>
          <section className="card graph">
            <header className="row pairHeader">
              <button
                ref={marketAnchor}
                aria-expanded={panel === "markets"}
                aria-haspopup="dialog"
                className="row selector"
                onClick={() => open("markets")}
                aria-label="Select perpetual market"
              >
                <img alt="" width={42} height={42} src={m.icon} />
                <span>
                  <span className="pairName">
                    {sym}-PERP <ChevronDown size={18} strokeWidth={2.6} />
                  </span>
                  <small>{m.name} perpetual</small>
                </span>
              </button>
              <div className="mainQuote">
                <b>{number("market.price", priceText)}</b>
                <small className={m.change >= 0 ? "green" : "red"}>
                  {number("market.change", sign(m.change) + num(Math.abs(m.change)) + "%")}{" "}
                  <span>{number("market.period", "24h")}</span>
                </small>
              </div>
              <div className="stats row">
                <div>
                  <small>{number("market.window", "24h")} volume</small>
                  {number("market.volume", compact(m.volume))}
                </div>
                <div>
                  <small>Open interest</small>
                  {number("market.oi", compact(m.openInterest))}
                </div>
                <div>
                  <small>Funding / {number("market.interval", "1h")}</small>
                  <span className={m.annualFunding >= 0 ? "green" : "red"}>
                    {number(
                      "market.funding",
                      sign(m.annualFunding) + num(Math.abs(m.annualFunding) / 87.6, 5) + "%",
                    )}
                  </span>
                </div>
              </div>
            </header>
            {chart}
          </section>

          <aside className="card ticket" aria-label="Position preview">
            <div className="row between title">
              <h2>{sym} preview</h2>
              <button className="risk row" onClick={() => open("risk")}>
                <SlidersHorizontal size={14} />
                {cross ? "Cross" : "Isolated"}
                <ChevronDown size={14} />
              </button>
            </div>
            <div className="seg sides">
              {([1, -1] as const).map((d) => (
                <button
                  key={d}
                  aria-pressed={side === d}
                  className={d === 1 ? "long" : "short"}
                  onClick={() => direction(d)}
                >
                  {d === 1 ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                  {d === 1 ? "Long" : "Short"}
                </button>
              ))}
            </div>
            {mark("Shared demo balance", number("ticket.available", demoCash))}
            <label className="amount">
              Margin
              <input
                data-field="ticket.margin"
                inputMode="decimal"
                autoComplete="off"
                aria-label="Margin in USDC"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              <b>USDC</b>
            </label>
            <div className="presets row">
              {[25, 100, 250].map((n) => (
                <button
                  key={n}
                  onClick={() => setAmount(String(n))}
                  aria-pressed={n * 100 === amountCents}
                >
                  {number("ticket.preset." + n, usd(n, 0))}
                </button>
              ))}
            </div>{" "}
            <div className="row between lev">
              <b>Leverage</b>
              <div className="step row">
                <button
                  disabled={lev === 1}
                  aria-label="Decrease leverage"
                  onClick={() => leverage(lev - 1)}
                >
                  <Minus size={14} />
                </button>
                {number("ticket.leverage", lev + "×")}
                <button
                  disabled={lev === m.maxLeverage}
                  aria-label="Increase leverage"
                  onClick={() => leverage(lev + 1)}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
            <input
              className="range"
              title="Leverage"
              type="range"
              data-field="ticket.range"
              min={1}
              max={m.maxLeverage}
              value={lev}
              aria-label="Leverage"
              aria-valuetext={lev + " times"}
              style={{
                background: `linear-gradient(to right,var(--ink) ${(100 * (lev - 1)) / (m.maxLeverage - 1)}%,var(--rule) 0%)`,
              }}
              onChange={(e) => leverage(+e.target.value)}
            />
            <div className="between row rangeLabels">
              {[
                1,
                Math.round(m.maxLeverage / 4),
                Math.round(m.maxLeverage / 2),
                Math.round(m.maxLeverage * 0.75),
                m.maxLeverage,
              ].map((v, i) => (
                <button key={v} aria-pressed={lev === v} onClick={() => leverage(v)}>
                  {number("ticket.tick." + i, v + "×")}
                </button>
              ))}
            </div>
            <div className="summary">
              {mark("Position size", number("ticket.exposure", usd(exposure)))}
              {mark("Builder fee per fill", number("fees.rate", "0.10%"))}
              {mark("world.lol fee", number("fees.builder", usd(eligibleFee, 4)))}
              <div className="pair rebate">
                <span>
                  <img alt="" src={s.brand.lol} width={18} height={18} />
                  LOL on fill
                </span>
                <strong>{number("ticket.reward", num(eligibleFee * rate, 2) + " LOL")}</strong>
              </div>
            </div>
            <button className="cta" onClick={() => open("fees")}>
              <CircleHelp size={17} />
              How fees work
            </button>
            <small className="disclaimer">
              {cross
                ? "Cross margin can put the full shared balance at risk."
                : "Isolated margin limits the collateral to this position."}
            </small>
          </aside>
          {sym === active.symbol ? (
            partial
          ) : (
            <article className="card other">
              <strong>{sym} perpetual</strong>
              <p>Recorded candles · The preview is for practice only.</p>
            </article>
          )}
        </div>
        <div hidden={!(home || tokens) || (tokens && blocked)} className="tokensPage">
          <div className="sectionHeading row between">
            <h1>{home ? "Perp Tokens" : "Ensemble Perp Tokens"}</h1>
            <span className="boost">{number("home.multiplier", "2× LOL")}</span>
          </div>
          <p>Daily leveraged exposure through Ensemble. You can lose the full amount.</p>
          <div className="shelf">
            {s.ensemble.map((t) => (
              <button
                className={"tokenCard " + (t.description.includes("short") ? "bearish" : "bullish")}
                key={t.symbol}
                onClick={() => (blocked ? navigate("/perp-tokens") : showToken(t.symbol))}
              >
                <span className="row between">
                  <b>{t.symbol}</b>
                  {t.description.includes("short") ? (
                    <ArrowDownRight size={24} />
                  ) : (
                    <ArrowUpRight size={24} />
                  )}
                </span>
                {number("tokens." + t.symbol + ".exposure", t.description)}
                <span className="row between">
                  View fees <ChevronRight size={16} />
                </span>
              </button>
            ))}
          </div>
          <div className="bottomCards">
            {feeNote}
            {home && packCard}
          </div>
        </div>
        {spot && (
          <div className="shopPage">
            <h1>Spot shop</h1>
            {packCard}
          </div>
        )}
        {(["Perps", "Perp Tokens"] as const).map((product) => (
          <section
            className="card closed"
            key={product}
            hidden={!blocked || (product === "Perps" ? !(advanced || grid) : !tokens)}
          >
            <ShieldAlert size={36} />
            <h1>{product} not offered in your region</h1>
            <p>You can still browse spot coins and preview a Solana pack.</p>
            <button className="cta" onClick={() => navigate("/shop")}>
              Explore spot coins <ArrowRight size={16} />
            </button>
          </section>
        ))}
        <footer className="row between">
          {(grid || advanced) && !blocked ? (
            <span>
              <Clock3 size={14} /> Recorded ·{" "}
              {number("asOf", s.asOf.slice(0, 10) + " · " + s.asOf.slice(11, 16) + " UTC")}
            </span>
          ) : (
            <span>world.lol</span>
          )}
          <span>Demo only · No orders are sent</span>
        </footer>
      </div>
      {panel && (!blocked || panel === "balance" || panel === "pack") && (
        <Sheet
          key={panel}
          anchor={panel === "markets" ? marketAnchor.current : null}
          wide={panel === "chart" || panel === "replay"}
          close={close}
          title={titles[panel]}
        >
          {panel === "chart" && chart}
          {panel === "replay" && (
            <>
              <div className="replayInfo row between">
                <span>
                  {number("replay.frame", frame)} ·{" "}
                  {number(
                    "replay.time",
                    new Date(replayBar[0] * 1000).toISOString().slice(0, 16).replace("T", " ") + " UTC",
                  )}
                </span>
                <b>{number("replay.close", usd(replayBar[4], m.decimals))}</b>
              </div>
              <Chart
                market={m}
                frame={frame}
                averages={avg}
                lines={lines}
                weighted={weighted}
                volume={volume}
                end={end}
              />
              <div className="playback row">
                <button
                  aria-label="Previous candle"
                  disabled={!offset}
                  onClick={() => {
                    play(false);
                    seek(offset - 1);
                  }}
                >
                  <StepBack size={18} />
                </button>
                <button
                  className="play"
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={() => {
                    if (offset === lastStep) seek(0);
                    play(!playing);
                  }}
                >
                  {playing ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
                </button>
                <button
                  aria-label="Next candle"
                  disabled={offset === lastStep}
                  onClick={() => {
                    play(false);
                    seek(offset + 1);
                  }}
                >
                  <StepForward size={18} />
                </button>
                <input
                  aria-label="Replay progress"
                  type="range"
                  min={0}
                  max={lastStep}
                  step={1}
                  data-field="replay.slider"
                  value={offset}
                  onChange={(e) => {
                    play(false);
                    seek(Number(e.target.value));
                  }}
                />
                {number("replay.step", offset + " / " + lastStep)}
              </div>
              <small className="replayNote">
                Recorded candles only. The preview stays at the snapshot price.
              </small>
            </>
          )}
          {panel === "markets" && (
            <>
              <div className="marketCols">
                <span>Market</span>
                <span>Mark</span>
                <span>{number("picker.window", "24h")} volume ↓</span>
              </div>
              {sorted.map((x) => (
                <button
                  key={x.symbol}
                  className="option marketRow"
                  data-market={x.symbol}
                  aria-pressed={x.symbol === sym}
                  onClick={() => setMarket(x.symbol)}
                >
                  <span className="row">
                    <img src={x.icon} width="26" alt="" />
                    <span>
                      {x.symbol}
                      <small>{x.name}</small>
                    </span>
                  </span>
                  <b>{number("picker." + x.symbol + ".price", usd(x.price, x.decimals))}</b>
                  <b>{number("picker." + x.symbol + ".volume", compact(x.volume))}</b>
                </button>
              ))}
            </>
          )}

          {panel === "risk" && (
            <>
              <button
                className="option"
                onClick={() => {
                  setCross(false);
                  close();
                }}
              >
                Isolated {!cross && <Check size={16} />}
              </button>
              <p>Use only the margin assigned to this position.</p>
              <button
                className="option"
                onClick={() => {
                  setCross(true);
                  close();
                }}
              >
                Cross · Advanced {cross && <Check size={16} />}
              </button>
              <p>Your full available balance can be at risk.</p>
            </>
          )}
          {panel === "balance" && (
            <>
              {mark("Shared demo balance", number("balance.detail", demoCash))}
              <p>Spot, Perp Tokens and Perps share this balance. Previews don’t change it.</p>
            </>
          )}
          {panel === "fees" && (
            <>
              <p>
                Each fill has its own builder fee. The preview shows the world.lol portion only. Venue
                fees and funding are separate.
              </p>
              {mark("Example position", number("ticket.exposure", usd(exposure)))}
              {mark("Builder fee", number("fees.rate", "0.10%"))}
              {mark("world.lol fee", number("fees.builder", usd(eligibleFee, 4)))}
              <p>
                Only collected world.lol fees earn LOL. The demo uses{" "}
                {number("fees.rateLOL", num(rate, 0))} LOL per dollar of fees.
              </p>
            </>
          )}
          {panel === "stop" && (
            <>
              <div className="warning">
                <TriangleAlert size={22} />
                <h2>Your stop is not active yet</h2>
                <p>The filled portion has no active stop. Check the stop status before relying on it.</p>
              </div>
              {mark(
                "Requested",
                number("stop.requested", num(active.requested, 3) + " " + active.symbol),
              )}
              {mark("Filled", number("stop.filled", num(active.filled, 3) + " " + active.symbol))}
              {mark(
                "Still open",
                number("stop.remaining", num(active.requested - active.filled, 3) + " " + active.symbol),
              )}
              <button className="cta" onClick={close}>
                Back to chart
              </button>
            </>
          )}
          {panel === "pack" &&
            (pack.length === 3 ? (
              <>
                {pack.map((x, i) => mark(x.symbol, number("pack.allocation." + i, money(x.cents))))}
                {mark("Shop fees", number("pack.costs", money(packFee)))}
                {mark("Cart total", number("cart.total", money(packTotal)))}
                {mark("Shared demo balance", number("cart.balance", demoCash))}
                <button className="cta" onClick={close}>
                  Close preview · {number("cart.button", money(packTotal))}
                </button>
              </>
            ) : (
              <p>No eligible pack in this example.</p>
            ))}
          {panel === "token" && (
            <>
              <div className="seg sides">
                <button aria-pressed={!withdraw} onClick={() => showWithdrawal(false)}>
                  Buy
                </button>
                <button aria-pressed={withdraw} onClick={() => showWithdrawal(true)}>
                  Sell
                </button>
              </div>
              <p>
                Illustrative fees on {number("token.example", "$100.00")} of {token}.
              </p>
              {mark("world.lol · shop fee", number("token.shop", "0.25% · $0.25"))}
              {mark(
                withdraw ? "Ensemble · withdrawal" : "Ensemble · deposit",
                withdraw
                  ? number("token.withdraw", "0.30% · $0.30")
                  : number("token.deposit", "0.10% · $0.10"),
              )}
              {mark(
                "Combined fees",
                withdraw ? number("token.sellTotal", "$0.55") : number("token.buyTotal", "$0.35"),
              )}
              {mark("Demo rebate", number("token.reward", num(0.25 * rate * 2, 2) + " LOL"))}
              <p>Only the world.lol shop fee earns {number("token.boost", "2× LOL")}.</p>
            </>
          )}
        </Sheet>
      )}
    </main>
  );
}

const styles = `
body:has(>.wlPerps),body:has(#__next>.wlPerps){margin:0}
.wlPerps{--bg:#f6f5f1;--ink:#1b1a1f;--paper:#fff;--sub:#f6f5f2;--muted:#696872;--rule:#e5e3de;--grid:#ebeae8;--accent:#cc1a36;--pale:#fff0f2;--green:#007859;--up:#009e76;--down:#e3445b;--red:#c62742;--mint:#e5f7ef;--violet:#7854d8;--orange:#ac6209;--top:#fff;--shadow:0 2px 5px #271c0d06;
font:500 14px/1.35 WLBody,system-ui,sans-serif;letter-spacing:-.012em;font-variant-numeric:tabular-nums;background:var(--bg);color:var(--ink);min-height:100svh;padding-bottom:7px;
&.night{--bg:#111115;--paper:#1b1b20;--top:#19191d;--ink:#faf9f5;--rule:#38383f;--sub:#28282f;--muted:#b3b3be;--green:#42d5ab;--mint:#16392e;--up:#39cda2;--red:#ff7787;--down:#ff6377;--grid:#323137;--accent:#ff7386;--pale:#41242b;--violet:#b7a1ff;--orange:#f2ad45;color-scheme:dark}
&, & * {box-sizing:border-box}
& h1,& h2,& p{margin:0}
& h1,& h2,& .mainQuote b,& .pairName{font:750 24px/1.15 WLHead,WLBody,sans-serif;letter-spacing:-.047em}
& b,& strong{font-weight:720}
& small{display:block;color:var(--muted);font-size:13px;font-weight:520}
& img{display:block}
& button,& input{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;padding:0;min-width:0}
& button{cursor:pointer;font-weight:680;transition:background-color .12s,color .12s,box-shadow .12s;text-align:center;display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:8px;white-space:nowrap}
& button:hover:not(:disabled){background-color:var(--sub)}
& button:disabled{cursor:not-allowed;opacity:.47}
& :is(input,button,[tabindex]):focus-visible{outline:3px solid #678bfc;outline-offset:2px}
& svg{flex-shrink:0}
& .wrap{max-width:1432px;padding:0 clamp(18px,3.2vw,48px);margin:auto}
& .row,& .pair{display:flex;align-items:center}
& .between,& .pair{justify-content:space-between}
& .green{color:var(--green)}
& .red{color:var(--red)}
& .top{background:var(--top);border-bottom:1px solid var(--rule)}
& .top>.wrap{height:72px;gap:42px}
& .logo{flex:none}
& .logo:hover{background:none!important}
& nav{gap:26px;align-self:stretch}
& nav button{font-size:15px;height:100%;position:relative;border-radius:0;gap:8px}
& nav button:hover{background:none!important;color:var(--accent)}
& nav [aria-current]{color:var(--accent)}
& nav [aria-current]:after,& .tabs button[aria-pressed=true]:after,& .ordertype button[aria-pressed=true]:after{content:"";height:3px;border-radius:4px 4px 0 0;position:absolute;bottom:-1px;left:0;right:0;background:var(--accent)}
& .boost,& .demo{display:inline-flex;align-items:center;gap:6px;padding:4px 7px;font-weight:780;font-size:11px;background:var(--pale);color:var(--accent);border-radius:6px}
& .demo{font-size:13px;border-radius:30px;padding:6px 11px;background:var(--sub);color:var(--ink)}
& .demo i{width:7px;height:7px;border-radius:50%;background:#e39b24}
& .utilities{margin-left:auto;gap:14px}
& .utilities button{min-height:38px;min-width:34px}
& .utilities .wallet{color:var(--paper);background:var(--ink);gap:9px;padding:0 14px;border-radius:22px;font-size:14px}
& .utilities .wallet:hover{background:var(--accent);color:var(--paper)}
& .cart{position:relative}
& .cart b{position:absolute;right:-3px;top:-2px;background:var(--accent);color:var(--paper);font-size:11px;min-width:16px;border-radius:15px}
& .strip{display:grid;grid-template-columns:repeat(4,1fr);padding:14px 0;gap:10px}
& .strip button{gap:10px;padding:9px 14px;border:1px solid transparent;border-radius:12px;font-weight:590;justify-content:start;background:transparent}
& .strip button:hover,& .strip button[aria-pressed=true]{border-color:var(--rule);background:var(--paper);box-shadow:var(--shadow)}
& .strip img{border-radius:50%}
& .strip b{font-size:15px;font-weight:790}
& .strip strong{font-size:13px}
& .strip svg{margin-left:auto;color:var(--up);width:clamp(44px,5vw,78px)}
& .strip .red+svg{color:var(--down)}
& .layout{display:grid;grid-template-columns:minmax(0,1fr) clamp(358px,29vw,414px);gap:18px;align-items:start;grid-template-rows:auto 1fr}
& .card{background:var(--paper);border:1px solid var(--rule);border-radius:19px;box-shadow:var(--shadow);min-width:0}
& .graph{overflow:hidden;grid-area:1/1}
& .pairHeader{gap:25px;padding:22px 22px 20px;border-bottom:1px solid var(--rule)}
& .selector img{border-radius:50%}
& .selector{gap:12px;text-align:left}
& .selector .pairName{display:flex;align-items:center;gap:5px;font-size:23px}
& .selector small,& .mainQuote small{margin-top:4px}
& .mainQuote{border-left:1px solid var(--rule);padding-left:25px}
& .mainQuote b{font-size:25px;font-weight:730}
& .mainQuote small{font-size:14px;font-weight:720;line-height:1.2}
& .mainQuote small>span:last-child{color:var(--muted);margin-left:4px;font-weight:560;font-size:12px}
& .stats{margin-left:auto;gap:clamp(18px,2.6vw,43px);font-weight:710;font-size:15px}
& .stats small,& .pos small{margin-bottom:4px;color:var(--muted);font-size:12px}
& .tools{gap:20px;padding:15px 22px 12px}
& .seg{display:flex;padding:3px;background:var(--sub);border:1px solid var(--rule);border-radius:11px;gap:3px}
& .seg button{font-size:13px;color:var(--muted);height:29px;padding:0 15px}
& .seg button[aria-pressed=true]{background:var(--paper);color:var(--ink);box-shadow:0 1px 4px #17171e1a}
& .frames{gap:4px}
& .frames button,& .icons button{font-size:13px;border-radius:8px;height:32px;padding:0 10px;color:var(--muted)}
& .frames button[aria-pressed=true]{color:var(--paper);background:var(--ink)}
& .icons{margin-left:auto;gap:4px}
& .icons button{padding:0;width:32px;color:var(--ink)}
& .icons button[aria-pressed=true]{background:var(--sub)}
& .visual{padding:0 20px 39px 23px;user-select:none}
& .readout{min-height:23px;display:flex;align-items:center;gap:18px;font-size:12px;color:var(--muted);margin-bottom:9px}
& .readout b{display:inline-flex;align-items:center;gap:5px;font-weight:650}
& .ema9{color:var(--violet)}
& .ema21{color:var(--orange)}
& .readout b:before{content:"";width:14px;height:2px;border-radius:2px;background:currentColor}
& .utc{margin-left:auto}
& .plot{position:relative;margin-right:78px;height:clamp(290px,37.2vh,445px);cursor:crosshair}
& .plot svg{width:100%;height:100%;overflow:visible}
& .tick,& .time{position:absolute;pointer-events:none;color:var(--muted);font-size:12px;font-weight:560;line-height:1.2}
& .tick{transform:translateY(-50%);right:-78px;min-width:72px;text-align:right;padding-right:4px}
& .priceTag{font-weight:750;background:#00835f;color:white;min-width:77px;padding:5px 6px;text-align:center;border-radius:5px}
& .time{bottom:-23px;transform:translateX(-50%)}
& .ticket{grid-area:1/2/3/3;padding:21px 22px 17px}
& .title h1{font-size:23px}
& .risk{padding:7px 10px;background:var(--sub);font-size:13px;border:1px solid var(--rule)}
& .sides{margin:17px 0 12px;gap:6px;border:0;padding:4px;border-radius:13px}
& .sides button{flex:1;font-size:16px;height:41px;border-radius:10px;font-weight:760}
& .sides .long{color:var(--green)}
& .sides .short{color:var(--red)}
& .sides .long[aria-pressed=true]{background:var(--mint);box-shadow:inset 0 0 0 1.5px var(--green)}
& .sides .short[aria-pressed=true]{background:var(--pale);box-shadow:inset 0 0 0 1.5px var(--red)}
& .ordertype{gap:20px;border-bottom:1px solid var(--rule);margin-bottom:15px}
& .ordertype button,& .tabs button{position:relative;height:40px;color:var(--muted);border-radius:0}
& .tabs button:hover,& .ordertype button:hover{color:var(--ink);background:none!important}
& .ordertype button[aria-pressed=true],& .tabs button[aria-pressed=true]{color:var(--ink);font-weight:780}
& .ordertype button[aria-pressed=true]:after{background:var(--ink);height:2px}
& .ordertype .free{margin-left:auto;gap:4px;font-size:12px;font-weight:550}
& .free span{color:var(--ink);font-weight:730}
& .amount{display:flex;align-items:center;gap:9px;border:1px solid var(--rule);border-radius:11px;background:var(--sub);padding:0 15px;font-size:14px;font-weight:660;min-height:56px;margin-bottom:9px}
& .amount input{flex:1;font-size:23px;font-weight:750;line-height:1.3;text-align:right;outline:none;letter-spacing:-.03em}
& .amount:focus-within{outline:2px solid var(--ink)}
& .amount b{font-size:13px;color:var(--muted)}
& .presets{gap:7px}
& .presets button,& .subtle{border:1px solid var(--rule);border-radius:9px;flex:1;height:34px;font-size:13px;font-weight:670}
& .presets button[aria-pressed=true]{background:var(--ink);color:var(--paper);border-color:var(--ink)}
& .lev{margin:18px 0 10px}
& .step{gap:7px;font-weight:780;font-size:15px}
& .step>span{min-width:32px;text-align:center}
& .step button{border:1px solid var(--rule);width:28px;height:27px}
& .range{display:block;appearance:none;border-radius:7px;height:5px;cursor:pointer;width:calc(100% - 8px);margin:15px 4px 7px;accent-color:var(--ink);border-block:8px solid transparent;background-clip:content-box!important;box-sizing:content-box}
& .range::-webkit-slider-thumb{appearance:none;width:17px;height:17px;background:var(--paper);border:4px solid var(--ink);border-radius:100%;box-shadow:0 1px 4px #0002}
& .rangeLabels{margin-top:-7px}
& .rangeLabels button{height:27px;color:var(--muted);font-size:12px}
& .rangeLabels button[aria-pressed=true]{color:var(--ink);font-weight:800}
& .summary{border-top:1px solid var(--rule);margin:13px 0 16px;padding-top:10px}
& .pair{gap:8px;width:100%;font-weight:560;min-height:31px;border-radius:0;font-size:14px}
& .pair>span{color:var(--muted);display:flex;align-items:center;gap:6px}
& .pair strong{font-weight:720}
& .pair.rebate{border-radius:9px;background:var(--sub);padding:0 10px;min-height:41px;margin-top:8px}
& .pair.rebate>span{color:var(--ink);font-weight:680}
& .cta{width:100%;background:var(--ink);color:var(--paper);border-radius:12px;min-height:50px;gap:10px;font-size:16px;font-weight:740}
& .cta.buy{background:#007959;color:white}
& .cta.sell{background:#c31c39;color:white}
& .cta:hover:not(:disabled){filter:brightness(1.12);background-color:#43434a}
& .disclaimer{font-size:12px;text-align:center;margin-top:11px}
& .activity{grid-area:2/1;padding:0 21px 4px}
& .tabs{gap:24px;border-bottom:1px solid var(--rule)}
& .tabs button{height:51px;font-size:14px}
& .tabs b{display:inline-grid;place-items:center;background:var(--sub);font-size:12px;min-width:20px;height:20px;border-radius:6px}
& .tabs button:last-child{margin-left:auto;padding:5px}
& .pos{display:grid;align-items:center;grid-template-columns:1.32fr repeat(4,1fr) 70px;gap:14px;padding:17px 0;font-weight:690}
& .pos+.pos{border-top:1px solid var(--rule)}
& .posName{text-align:left;gap:9px;justify-content:flex-start}
& .posName small{color:var(--green);margin:2px 0 0;font-weight:700}
& .posName small.red{color:var(--red)}
& .posName img{border-radius:50%}
& .activity p{margin:25px 0;color:var(--muted)}
& .activity>.pair{min-height:56px}
& .activity .subtle{flex:none;padding:0 14px}
& footer{margin:15px 4px 0;font-size:12px;color:var(--muted)}
& footer>span{display:flex;align-items:center;gap:6px}
& dialog{background:var(--paper);color:var(--ink);border-radius:21px;width:min(450px,94vw);padding:0;border:1px solid var(--rule);box-shadow:0 18px 90px #08081829;max-height:90svh}
& dialog::backdrop{background:#18172070;backdrop-filter:blur(3px)}
& dialog.wide{width:min(1200px,97vw)}
& .wide .plot{height:54vh}
& .sheet{padding:23px}
& .sheet header{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
& .sheet header button{width:34px;height:34px;background:var(--sub)}
& .sheet .option{display:flex;align-items:center;gap:11px;width:100%;padding:13px 0;min-height:55px;border-top:1px solid var(--rule);text-align:left;border-radius:0;justify-content:flex-start}
& .option strong{margin-left:auto}
& .option svg:last-child{margin-left:auto}
& .sheet .option small{white-space:normal}
& .sheet p,& .ticket p{margin:12px 0;line-height:1.5}
& .sheet .cta{margin:15px 0}
& .toast{position:fixed;top:14px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--paper);z-index:10;max-width:94vw;min-width:min(320px,90vw);border-radius:14px;display:flex;align-items:center;justify-content:center;gap:9px;padding:16px 22px;box-shadow:0 8px 25px #0002;font-weight:700}


@media(min-width:941px){
 & .ticket{align-self:stretch;display:flex;flex-direction:column}
 & .summary{flex-grow:1;display:flex;flex-direction:column;justify-content:space-evenly}
 & .ticket .presets button{height:38px}
 & .ticket .sides{margin-top:20px}
 & .ticket .lev{margin-top:22px}
 & .ticket .step button{width:32px;height:31px}
 & .ticket .rangeLabels button{height:32px}
}
@media(max-width:1210px){
 & .wrap{padding:0 22px}
 & .pairHeader{gap:15px}
 & .mainQuote{padding-left:15px}
 & .stats{gap:16px}
 & .strip button{gap:7px;padding:9px 7px}
 & .strip svg{width:41px}
 & .tools{gap:10px}
 & .frames button{padding:0 7px}
 & .pos{gap:6px}
}
@media(max-width:1080px){
 & .top>.wrap{gap:23px}
 & nav{gap:16px}
 & .strip svg,& .stats>div:nth-child(2){display:none}
 & .strip button{justify-content:center}
 & .stats>div{font-size:13px}
 & .selector .pairName,& .mainQuote b{font-size:20px}
 & .pos{grid-template-columns:1.4fr repeat(3,1fr) 62px}
 & .pos>div:nth-child(2){display:none}
 & .icons button{width:25px}
 & .tools{padding:12px}
 & .seg.mode button{padding:0 8px}
 & .graph .pairHeader{padding:19px 14px}
}
@media(max-width:940px){
 & .layout{display:flex;flex-direction:column;align-items:stretch;gap:14px}
 & .top>.wrap{flex-wrap:wrap;gap:0;height:auto;padding-top:10px}
 & nav{order:3;width:100%;justify-content:space-around;height:49px}
 & .strip button{font-size:12px;gap:5px}
 & .ticket{padding:18px}
 & .stats>div:nth-child(2){display:block}
 & .presets button{height:40px}
 & .pos{grid-template-columns:1.32fr repeat(4,1fr) 70px}
 & .pos>div:nth-child(2){display:block}
 & .tools{padding:13px 18px}
 & .ordertype .free{font-size:14px}
 & .pair{min-height:37px}
 & .rangeLabels button{height:36px}
}
@media(max-width:760px){
 & .wrap{padding:0 12px}
 & .strip{display:none}
 & .layout{margin-top:12px}
 & .stats{display:none}
 & .pairHeader{justify-content:space-between}
 & .mainQuote{text-align:right;border:0;padding:0}
 & .selector{text-align:left}
 & .pos{grid-template-columns:repeat(4,1fr);gap:13px 5px;font-size:13px;padding:14px 0}
 & .posName{grid-area:1/1/2/4}
 & .pos button:last-child{grid-area:1/4}
 & .activity{padding:0 14px}
 & .tabs{gap:18px}
 & .tabs button{font-size:13px}
 & .pos small{font-size:11px}
 & footer{font-size:11px;flex-wrap:wrap;gap:10px}
 & .sheet{padding:15px}
 & .sheet .pair,& .activity>.pair{font-size:13px}
 & .wide .sheet{padding:12px 3px}
 & .wide header{padding:0 12px}
}
@media(max-width:600px){
 & .logo img{width:103px;height:25px}
 & .utilities{gap:7px}
 & .utilities .wallet{min-height:34px;padding:0 11px;font-size:13px;gap:6px}
 & .wallet svg:last-child{display:none}
 & .utilities button{min-width:29px}
 & .utilities .demo{font-size:11px;padding:4px 6px;gap:4px}
 & .demo i{width:6px;height:6px}
 & nav{height:44px;gap:7px;justify-content:space-between}
 & nav button{font-size:13px;gap:4px}
 & .boost{font-size:10px;padding:3px 5px}
 & .card{border-radius:16px}
 & .selector{gap:8px}
 & .selector img{width:32px;height:32px}
 & .graph .pairHeader{padding:14px}
 & .selector .pairName{font-size:18px;gap:3px}
 & .selector small,& .mainQuote small{font-size:12px;margin-top:2px}
 & .mainQuote b{font-size:21px}
 & .tools{gap:6px;padding:8px 10px 5px;justify-content:space-between}
 & .mode.seg{padding:2px;gap:1px;border-radius:9px}
 & .mode.seg button{font-size:12px;padding:0 7px;height:29px}
 & .frames{gap:0}
 & .frames button{font-size:12px;height:30px;padding:0 6px}
 & .icons{gap:2px;margin-left:0}
 & .icons button{width:25px}
 & .icons button:first-child{display:none}
 & .visual{padding:0 11px 30px 14px}
 & .readout{gap:10px;font-size:10px;margin:0 0 4px}
 & .readout b:before{width:8px}
 & .readout b{gap:3px}
 & .volumeLabel{display:none}
 & .plot{height:clamp(142px,24vh,220px);margin-right:55px}
 & .tick,& .time{font-size:10px}
 & .tick{right:-57px;padding-right:0;min-width:54px}
 & .priceTag{right:-60px;padding:4px;min-width:59px}
 & .time{bottom:-19px}
 & .ticket{padding:14px}
 & .title h1{font-size:21px}
 & .risk{font-size:12px}
 & .sides{margin:10px 0 4px}
 & .sides button{height:39px;font-size:15px}
 & .ordertype{margin-bottom:12px}
 & .ordertype .free{font-size:12px}
 & .amount{min-height:49px}
 & .lev{margin-top:14px}
 & .disclaimer{font-size:11px}
 & .sheet .cta{font-size:15px}
}
@media(max-width:380px){
 & .theme,& .icons button:nth-child(2),& .boost{display:none}
 & .logo img{width:96px}
 & .frames button{padding:0 5px}
 & .ordertype{gap:11px}
 & .ordertype .free{font-size:11px}
 & .readout{gap:5px}
 & .tabs{gap:10px}
}
}

.wlPerps{
 --blue:#0c6ab4;
 &.night{--blue:#62beff}
 & [hidden]{display:none!important}
 & .switchRow{min-height:74px;gap:16px;justify-content:flex-start}
 & .switchRow .strip{flex:1;gap:5px;padding:0;min-width:0}
 & .strip button{font-size:13px;gap:8px;padding:9px 9px}
 & .strip b{font-size:14px}
 & .strip svg{max-width:50px}
 & .viewToggle{background:var(--paper);border:1px solid var(--rule);border-radius:13px;box-shadow:var(--shadow);padding:4px;flex-shrink:0}
 & .viewToggle button{height:36px;padding:0 11px;font-size:13px;gap:7px;color:var(--muted)}
 & .viewToggle button[aria-pressed=true]{background:var(--ink);color:var(--paper);box-shadow:none}
 & .phoneTools{display:none}
 & .replayBtn,& .indicatorBtn{width:auto!important;font-size:13px;gap:6px;height:32px;padding:0 9px;border:1px solid var(--rule)}
 & .replayBtn{color:var(--accent);border-color:transparent;background:var(--pale)}
 & .indicatorBtn[aria-expanded=true]{background:var(--sub)}
 & .studies{margin:0 22px 10px;gap:6px;border:1px solid var(--rule);border-radius:11px;padding:5px}
 & .studies button{min-height:32px;gap:5px;font-size:13px;padding:0 12px;color:var(--muted)}
 & .studies button:last-child{margin-left:auto}
 & .studies button[aria-pressed=true]{background:var(--sub);color:var(--ink)}
 & .vwap{color:var(--blue)}
 & .cursorDot{border:1.5px solid var(--paper);background:var(--green);position:absolute;width:9px;height:9px;border-radius:50%;transform:translate(-50%,-50%);pointer-events:none;box-shadow:0 0 0 4px color-mix(in srgb,var(--up) 14%,transparent)}
 & .inspecting{background:var(--ink);width:12px;height:12px;box-shadow:0 0 0 6px color-mix(in srgb,var(--ink) 16%,transparent)}
 & .closed{max-width:494px;margin:12vh auto;padding:28px}
 & .closed p{margin:16px 0 25px;line-height:1.6;color:var(--muted);font-size:15px}
 & .sortHint{margin-left:auto;font-weight:670}
 & .tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
 & .tile{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px 24px;padding:24px 26px 19px;text-align:left;white-space:normal;transition:transform .15s,box-shadow .15s}
 & .tile:hover:not(:disabled){background:var(--paper);box-shadow:0 4px 22px #0904080d;border-color:color-mix(in srgb,var(--ink) 22%,var(--rule));transform:translateY(-2px)}
 & .tileName{gap:12px;font:760 21px/1.25 WLHead,system-ui;letter-spacing:-.035em}
 & .tile img,& .marketRow img{border-radius:50%}
 & .tileName small{font:550 14px/1.3 WLBody;letter-spacing:0;margin-top:2px}
 & .tileName svg{display:none}
 & .tileQuote{font:735 27px/1.1 WLHead;letter-spacing:-.045em;text-align:right;display:flex;flex-direction:column;gap:4px}
 & .tileQuote b{font:750 14px/1.3 WLBody;letter-spacing:0}
 & .mini{grid-column:span 2;display:block;background:repeating-linear-gradient(transparent 0 31px,var(--grid) 31px 32px);margin:8px 0}
 & .mini svg{display:block;width:100%;height:clamp(105px,15.8vh,220px)}
 & .tileInfo{display:flex;justify-content:space-between;align-items:center;font-weight:730;font-size:15px;border-top:1px solid var(--rule);padding-top:15px}
 & .marketCols,& .sheet .option.marketRow{display:grid;grid-template-columns:1.12fr 1fr 1fr;align-items:center;gap:7px}
 & .marketCols{color:var(--muted);font-size:13px;padding:4px 0 10px}
 & .marketRow .row{gap:9px}
 & .marketRow>b,& .marketCols>span:not(:first-child){text-align:right}
 & .marketRow[aria-pressed=true] .row{color:var(--accent)}
 & .replayInfo{padding:0 22px 14px;color:var(--muted)}
 & .replayInfo b{font:745 21px WLHead;color:var(--ink)}
 & .playback{gap:12px;margin:8px 22px}
 & .playback button{width:40px;height:40px;border-radius:50%;border:1px solid var(--rule);flex-shrink:0}
 & .playback .play{background:var(--ink);color:var(--paper)}
 & .playback input{flex:1;min-width:40px;accent-color:var(--accent);cursor:pointer}
 & .playback>span{min-width:52px;text-align:right}
 & .replayNote{margin:12px 22px 0;text-align:center}
 @media(prefers-reduced-motion:reduce){& *{transition:none!important;animation:none!important}}
 @media(max-width:1330px){
  & .strip svg{display:none}
  & .strip button{justify-content:center}
  & .tools{gap:12px}
  & .icons{gap:3px}
  & .icons button{padding:0 5px}
 }
 @media(max-width:1190px){
  & .strip button{font-size:12px;gap:6px;padding:11px 5px}
  & .strip strong{font-size:12px}
  & .viewToggle button{padding:0 8px}
  & .switchRow{gap:8px}
  & .tools{gap:8px;padding-inline:12px}
  & .mode.seg button{padding:0 9px}
  & .icons button{font-size:12px;padding:0 5px;gap:4px}
  & .frames button{padding:0 6px}
 }
 @media(max-width:1100px){
  & .graph .icons .indicatorBtn,& .graph .icons .replayBtn{display:none}
  & .phoneTools{display:flex;gap:7px;margin-left:auto}
  & .switchRow .strip{display:none}
  & .tile{gap:10px 14px;padding:20px}
  & .tileInfo{font-size:14px}
 }
 @media(max-width:760px){
  & .switchRow{min-height:60px}
  & .layout{margin-top:0}
  & .tools{gap:6px;padding-inline:10px}
  & .viewToggle{padding:3px;border-radius:11px}
  & .viewToggle button{font-size:12px;gap:5px;height:32px}
  & .phoneTools{gap:4px}
  & .phoneTools button{font-size:12px;padding:0 6px;gap:4px;height:34px}
  & .phoneTools svg{width:14px}
  & .icons button:first-child{display:inline-flex}
  & .wide .indicatorBtn{display:inline-flex;font-size:0;gap:0;width:24px!important;border:0}
  & .mode.seg button{padding:0 7px}
  & .studies{margin:3px 8px 6px;padding:4px;gap:2px}
  & .studies button{font-size:11px;padding-inline:6px;gap:3px}
  & .studies button svg{width:13px}
  & .tiles{gap:10px}
  & .tile{grid-template-columns:1fr;gap:6px;padding:15px 13px}
  & .tileName{font-size:16px;gap:7px}
  & .tileName img{width:28px;height:28px}
  & .tileName small{font-size:11px}
  & .tileName svg{display:block;margin-left:auto;color:var(--muted);width:14px}
  & .tileQuote{text-align:left;gap:3px;font-size:22px;margin-top:7px}
  & .tileQuote b{font-size:13px}
  & .mini{grid-column:span 1;margin:0 0 5px}
  & .mini svg{height:clamp(50px,10vh,100px)}
  & .tileInfo{font-size:12px;padding-top:10px}
  & .tileInfo:last-child{border-top:0;padding-top:0}
  & .tileInfo small{font-size:11px}
  & .marketCols,& .sheet .option.marketRow{font-size:12px}
  & .marketRow .row{gap:6px}
  & .sheet .option small{font-size:11px}
  & .replayInfo{padding-inline:14px;font-size:12px}
  & .replayInfo b{font-size:17px}
  & .playback{margin:8px 12px;gap:6px;font-size:12px}
  & .playback button{width:35px;height:35px}
  & .replayNote{font-size:12px}
  & .wide .plot{height:clamp(170px,44vh,420px)}
 }
 @media(max-width:600px){
  & .icons button{padding:0}
  & .readout{gap:7px;flex-wrap:wrap}
  & .wide .frames button{padding:0 5px}
  & .wide .mode.seg button{padding:0 4px}
 }
 @media(max-width:389px){
  & .viewToggle button{padding:0 6px;gap:4px}
  & .phoneTools button{padding-inline:5px}
  & .replayBtn svg{display:none}
  & .tile{padding:12px 9px}
 }
 @media(max-width:355px){
  & .viewToggle button svg,& .phoneTools svg,& .tileName svg{display:none}
  & .tileQuote{font-size:19px}
  & .mode.seg button{padding:0 4px}
  & .frames button{padding:0 3px}
  & .tools{padding-inline:6px;gap:2px}
  & .mainQuote b{font-size:18px}
  & .selector .pairName{font-size:16px}
  & .sheet .marketRow img{width:20px}
  & .phoneTools button{font-size:11px}
 }
}
.wlPerps{
 & .icons button.indicatorBtn,& .icons button.replayBtn{padding:0 10px}
 & .icons button.replayBtn{color:var(--accent)}
 & .icons button.replayBtn:hover{background-color:var(--pale);filter:brightness(.97)}
 & .dropdown{border-radius:16px;box-shadow:0 15px 60px #18131a24}
 & .dropdown::backdrop{backdrop-filter:none;background:#10091722}
 & .dropdown h2{font-size:20px}
 & .dropdown .sheet{padding:15px 18px 6px}
 & .sheet .marketRow{min-height:64px}
 @media(max-width:1200px){
  & .icons button.indicatorBtn,& .icons button.replayBtn{padding-inline:6px}
 }
 @media(max-width:760px){
  & .wide .icons button.indicatorBtn{padding:0}
 }
}
.wlPerps{
 & .viewBar{gap:24px;min-height:92px}
 & .viewBar h1,& .sectionHeading h1,& .shopPage h1{font-size:36px;letter-spacing:-.055em}
 & .gridControls,& .advancedTools{margin-left:auto;gap:10px}
 & .viewToggle button{padding:0 14px;font-size:14px}
 & .find,& .ranking{position:relative;background:var(--paper);border:1px solid var(--rule);border-radius:12px;min-height:45px;gap:9px;padding:0 14px;font-size:14px;cursor:pointer}
 & .ranking{font-weight:670}
 & .find{color:var(--muted)}
 & .find input{outline:none;font-size:14px;width:162px;color:var(--ink)}
 & .find input::placeholder{color:var(--muted)}
 & .ranking select{position:absolute;opacity:0;inset:0;width:100%;height:100%;cursor:pointer}
 & .find:focus-within,& .ranking:focus-within{outline:2px solid var(--ink)}
 & .tiles{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
 & .tile{display:flex;flex-direction:column;align-items:stretch;justify-content:start;gap:0;padding:19px 20px 16px}
 & .tileName{font:745 19px/1.15 WLHead;gap:11px}
 & .tileName small{margin-top:3px;font:550 13px/1.1 WLBody;color:var(--muted)}
 & .tileName>b{margin-left:auto;align-self:center;letter-spacing:0;font:660 12px WLBody;color:var(--muted);background:var(--sub);border-radius:7px;padding:5px 8px}
 & .tileQuote{text-align:left;font:760 31px/1.15 WLHead;letter-spacing:-.042em;margin-top:19px}
 & .movement{gap:4px;font-size:15px;font-weight:750;margin-top:4px}
 & .movement small{font-size:12px;margin-left:3px;font-weight:560}
 & .mini{margin:12px -5px 13px;background:transparent}
 & .mini svg{height:clamp(72px,9.7vh,130px)}
 & .statsLine{justify-content:space-between;border-top:1px solid var(--rule);padding-top:12px;font-size:14px;font-weight:715}
 & .statsLine small{font-size:12px;line-height:1.2;margin-bottom:4px}
 & .statsLine>span:last-child{text-align:right}
 & .empty{padding:34px;grid-column:1/-1}
 & .empty button{color:var(--accent)}
 & .advancedTools{display:none}
 & .partial,& .other{padding:17px 21px;grid-area:2/1}
 & .other p{color:var(--muted);margin-top:6px}
 & .fillLine{gap:12px}
 & .fillLine>b{margin-left:auto}
 & .track{height:5px;border-radius:5px;background:var(--rule);margin:9px 0 13px}
 & .track i{background:#ca7d09;height:100%;display:block;border-radius:inherit}
 & .warning{background:#fff5dd;color:#6c4108;padding:13px 15px;border-radius:11px;gap:12px}
 & .warning p{margin:3px 0 0;line-height:1.35;font-size:13px}
 & .warning h2{margin:7px 0}
 & .warning .subtle{margin-left:auto;flex:none;padding:0 9px;gap:4px;border-color:#ac7b31}
 & .warning button.subtle:hover{background:#d59b2022}
 & .sheet .warning{margin-bottom:10px}
 &.night .warning{background:#392c18;color:#ffd891}
 & .title h2{font-size:23px}
 & .ticket>.pair{margin:2px 0 10px}
 & .presets button{flex:1}
 & .ticket .summary{margin-top:18px}
 & .ticket .summary .pair{min-height:32px}
 & .ticket .summary .rebate{min-height:41px}
 & .sectionHeading,& .shopPage h1{margin:32px 0 10px}
 & .tokensPage>p,& .packCard p,& .feeNote p{color:var(--muted);margin:10px 0 18px;font-size:15px}
 & .sectionHeading .boost{font-size:14px;padding:7px 12px}
 & .shelf{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}
 & .tokenCard{position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;text-align:left;gap:12px;color:white;border-radius:17px;white-space:normal;padding:21px 22px;font-size:15px;min-height:174px;background-color:#451629;background-image:linear-gradient(125deg,#301326 0%,#5c1836 65%,#83233c 100%)}
 & .tokenCard.bullish{background-color:#083b36;background-image:linear-gradient(125deg,#062e32,#094846 65%,#006151)}
 & .tokenCard:after{content:"";position:absolute;z-index:-1;width:160px;height:160px;border-radius:50%;top:-80px;right:-56px;border:1px solid #ffffff44;box-shadow:0 0 0 15px #ffffff0c,0 0 0 31px #ffffff0c,0 0 0 48px #ffffff0c}
 & .tokenCard:hover:not(:disabled){filter:brightness(1.12)}
 & .tokenCard b{font:780 27px/1 WLHead;letter-spacing:-.035em}
 & .tokenCard>span:last-child{font-size:13px;margin-top:auto;padding-top:11px;border-top:1px solid #ffffff44}
 & .bottomCards{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:18px}
 & .packCard,& .feeNote{padding:25px;max-width:670px;width:100%}
 & .packCard>.pair,& .feeNote>.pair{margin-block:5px}
 & .feeNote h2{margin-bottom:15px}
 & .packLine strong{color:var(--ink)}
 & .packLine img{border-radius:50%}
 & .packLine small{color:var(--green)}
 & .packCard .cta{margin-top:13px}
 & .closed h1{margin-top:12px}
 & footer{margin-top:17px;padding-bottom:9px}
 @media(max-width:1160px){
  & .tile{padding:15px 14px 14px}
  & .tileName{gap:8px;font-size:17px}
  & .tileName small{font-size:12px}
  & .tileName>b{font-size:11px;padding:4px 6px}
  & .tileQuote{font-size:26px}
  & .find input{width:105px}
  & .viewBar{gap:13px}
  & .viewToggle button{font-size:13px;padding:0 9px}
 }
 @media(max-width:1100px){& .advancedTools{display:flex}}
 @media(max-width:940px){
  & .tiles{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
  & .viewBar{flex-wrap:wrap;min-height:0;padding:15px 0}
  & .viewBar h1{font-size:29px}
  & .viewToggle button{padding:0 8px;font-size:12px}
  & .gridControls{gap:6px}
  & .find,& .ranking{font-size:13px;min-height:40px;padding-inline:10px}
  & .partial{order:1}
  & .ticket{order:2}
  & .other{order:3}
  & .shelf{grid-template-columns:repeat(2,1fr)}
 }
 @media(max-width:760px){
  & .viewBar{gap:12px;justify-content:space-between}
  & .viewBar h1{font-size:28px}
  & .gridControls{width:100%;gap:8px}
  & .find{flex:1;min-width:0}
  & .find input{width:100%;flex:1}
  & .ranking{gap:6px}
  & .tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  & .tile{padding:14px 12px 12px}
  & .tileName img{width:29px;height:29px}
  & .tileName{gap:6px;font-size:16px;letter-spacing:-.035em}
  & .tileName small{font-size:11px}
  & .tileName>b{font-size:10px;padding:4px 5px}
  & .tileQuote{font-size:23px;margin-top:14px}
  & .movement{font-size:13px;gap:2px;margin-top:2px}
  & .movement small{font-size:11px}
  & .mini{margin:7px -3px 8px}
  & .mini svg{height:clamp(43px,6.4vh,69px)}
  & .statsLine{font-size:12px;padding-top:9px}
  & .statsLine small{font-size:10px;margin-bottom:3px}
  & .advancedTools{width:100%;justify-content:flex-end}
  & .partial{padding:12px}
  & .warning.row{display:grid;grid-template-columns:20px 1fr;gap:6px 9px;padding:11px}
  & .warning .subtle{grid-column:2;margin:0;justify-self:start;padding:0;height:25px;border:none}
  & .shelf{gap:10px}
  & .tokenCard{padding:15px 13px;min-height:155px;font-size:13px}
  & .tokenCard b{font-size:22px}
  & .bottomCards{grid-template-columns:1fr}
  & .feeNote,& .packCard{padding:18px}
  & .sectionHeading h1,& .shopPage h1{font-size:27px}
  & .sectionHeading{margin-top:22px}
  & .title h2{font-size:21px}
  & .sectionHeading .boost{font-size:12px}
 }
 @media(max-width:370px){
  & .viewToggle button{padding:0 6px;gap:3px}
  & .viewToggle svg{display:none}
  & .tile{padding:12px 9px}
  & .tileName{font-size:14px}
  & .tileName small{font-size:10px}
  & .tileName img{height:24px;width:24px}
  & .tileQuote{font-size:20px}
  & .statsLine{font-size:11px}
 }
}
`;
