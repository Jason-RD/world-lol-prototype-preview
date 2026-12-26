export function sma(v, w = 12) {
  return v.map((_, i) => (i < w - 1 ? null : v.slice(i - w + 1, i + 1).reduce((a, b) => a + b, 0) / w));
}
export function ema(v, w = 12) {
  let last = v[0];
  return v.map((n) => (last = last + (2 / (w + 1)) * (n - last)));
}
export function bands(v, w = 20) {
  const mean = sma(v, w);
  return [-2, 2].map((s) =>
    mean.map((m, i) =>
      m === null
        ? null
        : m + s * Math.sqrt(v.slice(i - w + 1, i + 1).reduce((a, b) => a + (b - m) ** 2, 0) / w),
    ),
  );
}
export function macd(v) {
  const long = ema(v, 26),
    line = ema(v, 12).map((x, i) => x - long[i]);
  return [line, ema(line, 9)];
}
export function rsi(v, w = 14) {
  let g = 0,
    l = 0;
  return v.map((x, i) => {
    if (!i) return null;
    const diff = x - v[i - 1],
      up = Math.max(diff, 0),
      down = Math.max(-diff, 0);
    if (i <= w) {
      g += up / w;
      l += down / w;
    } else {
      g = (g * (w - 1) + up) / w;
      l = (l * (w - 1) + down) / w;
    }
    return i < w ? null : !l ? (g ? 100 : 50) : 100 - 100 / (1 + g / l);
  });
}
export const clock = (s) => new Date(s * 1000).toISOString().slice(11, 19);
const date = (s) =>
  new Date(s * 1000).toLocaleDateString('en-US', { day: 'numeric', month: 'short', timeZone: 'UTC' });
export const format = (x, n = 2) =>
  Number(x).toLocaleString('en-US', { minimumFractionDigits: n, maximumFractionDigits: n });
export function draw(
  canvas,
  series,
  { nav = false, line = false, indicator = 'Volume', cursor = null, window = '1D' } = {},
) {
  if (!canvas) return;
  const { clientWidth: w, clientHeight: h } = canvas;
  if (!w || !h) return;
  const dpr = windowScale(),
    ctx = canvas.getContext('2d'),
    style = getComputedStyle(canvas);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  const color = (k) => style.getPropertyValue('--' + k).trim();
  if (!color('ball')) return;
  const muted = color('muted'),
    rule = color('line'),
    ink = color('ink'),
    accent = color('ball'),
    up = color('up'),
    down = color('down'),
    surface = color('surface');
  const text = (s, x, y, c = muted, align = 'left', bold = false) => {
    ctx.fillStyle = c;
    ctx.textAlign = align;
    ctx.font = (bold ? '700 ' : '500 ') + (w < 490 ? '10' : '11') + 'px Figtree, Arial';
    ctx.fillText(s, x, y);
  };
  if (!series.length) {
    text('Waiting for observations', w / 2, h / 2, muted, 'center');
    return;
  }
  const panel = !nav && ['RSI', 'MACD', 'Funding', 'Depth', 'Volume'].includes(indicator),
    data = nav ? series : series.slice(-(w < 470 ? 39 : 68));
  const dec = nav ? (data[0][1] < 0.1 ? 5 : 4) : 2;
  const last = data.at(-1),
    prices = data.map((c) => (nav ? c[1] : c[4]));
  const overlay =
    indicator === 'MA'
      ? [sma(prices)]
      : indicator === 'EMA'
        ? [ema(prices)]
        : indicator === 'Bollinger'
          ? bands(prices)
          : [];
  const high = Math.max(
      ...(nav ? prices : data.map((d) => d[2])),
      ...overlay.flat().filter((x) => x !== null),
    ),
    low = Math.min(...(nav ? prices : data.map((d) => d[3])), ...overlay.flat().filter((x) => x !== null));
  const left = 5,
    right = w - (nav ? 56 : 68),
    top = 12,
    bottom = h - 23,
    base = bottom - (panel ? h * 0.19 : 0),
    step = (right - left) / data.length;
  const x = (i) =>
    nav
      ? left + ((data[i][0] - data[0][0]) / Math.max(1, last[0] - data[0][0])) * (right - left)
      : left + step * (i + 0.5);
  const y = (p) => top + ((high - p) / (high - low || 1)) * (base - top - 8);
  function stroke(x1, y1, x2, y2, c, l = 1, dash = []) {
    ctx.beginPath();
    ctx.lineWidth = l;
    ctx.strokeStyle = c;
    ctx.setLineDash(dash);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  const ticks = h < 225 ? 3 : 5,
    end = y(prices.at(-1));
  for (let i = 0; i < ticks; i++) {
    const px = low + ((high - low) * i) / (ticks - 1),
      yy = y(px);
    stroke(0, yy, right, yy, rule, 0.7, [3, 4]);
    if (Math.abs(end - yy) > 14) text(format(px, dec), w - 4, yy + 4, muted, 'right');
  }
  const labels = w > 520 ? 6 : 4;
  for (let i = 0; i < labels; i++) {
    const j = Math.round((i * (data.length - 1)) / labels),
      xx = x(j);
    stroke(xx, 5, xx, bottom, rule, 0.55, [3, 4]);
    text(
      nav && window !== '1D' ? date(data[j][0]) : clock(data[j][0]).slice(0, 5),
      xx,
      h - 4,
      muted,
      i ? 'center' : 'left',
    );
  }
  function path(v, c, scale, area = false) {
    let start = 0;
    while (start < v.length) {
      while (start < v.length && v[start] === null) start++;
      if (start >= v.length) break;
      let k = start;
      ctx.beginPath();
      ctx.moveTo(x(k), scale(v[k]));
      while (k + 1 < v.length && v[k + 1] !== null && (!nav || data[k + 1][0] - data[k][0] <= 3600)) {
        k++;
        ctx.lineTo(x(k), scale(v[k]));
      }
      ctx.lineWidth = area ? 2.15 : 1.4;
      ctx.strokeStyle = c;
      ctx.lineJoin = 'round';
      ctx.stroke();
      if (area) {
        ctx.lineTo(x(k), base);
        ctx.lineTo(x(start), base);
        ctx.closePath();
        const g = ctx.createLinearGradient(0, 0, 0, base);
        g.addColorStop(0, c);
        g.addColorStop(1, 'transparent'); ctx.save(); ctx.globalAlpha *= 61 / 255;
        ctx.fillStyle = g;
        ctx.fill(); ctx.restore();
      }
      start = k + 1;
    }
  }
  const c = nav || line ? accent : last[4] >= last[1] ? up : down;
  if (nav || line) {
    path(prices, c, y, true);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x(data.length - 1), end, 4, 0, Math.PI * 2);
    ctx.fill();
  } else
    data.forEach(([, o, hi, lo, close], i) => {
      const fill = close >= o ? up : down,
        xx = x(i),
        size = Math.max(2, step * 0.65);
      stroke(xx, y(hi), xx, y(lo), fill, 1.2);
      ctx.fillStyle = fill;
      ctx.fillRect(xx - size / 2, y(Math.max(o, close)), size, Math.max(1.5, Math.abs(y(o) - y(close))));
    });
  overlay.forEach((v, i) => path(v, i ? accent : '#8267DB', y));
  if (panel) {
    const values =
      indicator === 'RSI'
        ? [rsi(prices)]
        : indicator === 'MACD'
          ? macd(prices)
          : [data.map((d) => d[indicator === 'Funding' ? 6 : indicator === 'Depth' ? 5 : 7] || 0)];
    const min = Math.min(0, ...values.flat()),
      max = Math.max(indicator === 'RSI' ? 100 : 0, ...values.flat());
    const scale = (v) => bottom - ((v - min) / (max - min || 1)) * (bottom - base - 5);
    if (['RSI', 'MACD', 'Funding'].includes(indicator))
      values.forEach((v, i) => path(v, i ? accent : '#8267DB', scale));
    else
      values[0].forEach((v, i) => {
        ctx.globalAlpha = 0.42;
        ctx.fillStyle = data[i][4] >= data[i][1] ? up : down;
        ctx.fillRect(x(i) - step * 0.34, scale(v), step * 0.68, bottom - scale(v));
        ctx.globalAlpha = 1;
      });
    text(indicator, w - 3, bottom - 4, muted, 'right');
  }
  stroke(0, end, right, end, c, 1, [4, 3]);
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.roundRect(right + 1, end - 9, w - right - 1, 18, 4);
  ctx.fill();
  text(
    format(prices.at(-1), dec),
    right + (w - right) / 2,
    end + 4,
    c === accent ? 'white' : surface,
    'center',
    true,
  );
  if (cursor !== null) {
    let i = 0;
    data.forEach((_, j) => {
      if (Math.abs(x(j) - cursor) < Math.abs(x(i) - cursor)) i = j;
    });
    const v = data[i],
      label = (nav ? date(v[0]) + ' ' : '') + clock(v[0]) + ' UTC   $' + format(prices[i], dec);
    stroke(x(i), 4, x(i), bottom, ink, 1, [2, 2]);
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.roundRect(5, 4, nav ? 185 : 153, 24, 5);
    ctx.fill();
    text(label, 11, 20, surface, 'left', true);
  }
}
function windowScale() {
  return Math.min(3, globalThis.devicePixelRatio || 1);
}
