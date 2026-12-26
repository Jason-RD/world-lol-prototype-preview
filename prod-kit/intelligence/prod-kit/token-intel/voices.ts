import type { Post, Intel } from './model.ts';
const banned =
  /[\p{Sc}%٪‰↑↗]|\b(?:a\s*[.\-]?\s*p\s*[.\-]?\s*[ry]|yield\w*|gains?|gained|gaining|profit\w*|returns?|roi|pnl|price\w*|outperform\w*|multibagger|guarantee\w*|moonshot|double[ds]?|tripled?|surge[ds]?|rall(?:y|ied)|jumped|soar\w*|pump(?:ed|ing)|appreciat\w*|earning\w*|percent\w*|per\s+cent|basis points?|bps|(?:USD|EUR|USDT|USDC)\s+[0-9]+|dollars|euros|cents|winning|win\s+big|worth|ath|all.time.high)\b|\d[.,\d]*\s*[x×]|\b(?:up|down|rose|fell|hit|trading|priced? at|trades? (?:at|for)|now at|quoted at|target|reached|costs?|sits at|valued at|at)\s+(?:by |over |about |nearly )?[+\-]?[\d.]+(?:\.\d+)?(?![\d\w])|\d+[.,\d]*\s*(?:USD|EUR|USDT|USDC|dollars?|euros?|cents?)\b|[+\-]\s*\d+(?:[.,]\d+)?\s*(?:pct|points)|\b(?:buy|sell)\s+(?:now|today|this)\b/iu;
const norm = (s: string) =>
  s
    .normalize('NFKC')
    .replace(/[\p{Cf}\p{Mn}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
export const clean = (value: string) => !!value?.trim() && !banned.test(norm(value));
export function checked(value: string) {
  if (!clean(value)) throw Error('D55 copy rejected');
  return value;
}
const spam =
  /give\s*away|airdrop|send (?:your |me )?(?:wallet|address)|seed phrase|private key|claim (?:your|free)|guaranteed|dm me|connect (?:your )?wallet|presale|join (?:our |my )?(?:telegram|discord)/i;
export const mtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'America/Denver',
  });
export function excerpt(text: string) {
  const full = text.replace(/https?:\/\/\S+/g, '').trim();
  if (clean(full)) return full;
  const lead = full.split(/\n\s*\n/)[0].trim();
  return clean(lead) && lead.length >= 28 && /[.!?👀]$/u.test(lead) ? lead + ' …' : '';
}
export function curate(posts: Post[]) {
  const seen = new Set<string>(),
    authors = new Map<string, number>();
  return posts
    .filter(
      (p) =>
        /^\d+$/.test(p.postId) &&
        /^@[A-Za-z0-9_]{1,15}$/.test(p.authorHandle) &&
        Number.isFinite(Date.parse(p.createdAtUtc)) &&
        p.source === 'x_api_live' &&
        !spam.test(norm(p.text)),
    )
    .map((p) => ({
      postId: p.postId,
      authorHandle: p.authorHandle,
      authorDisplayName: p.authorDisplayName,
      authorFollowers: p.authorFollowers,
      createdAtUtc: p.createdAtUtc,
      text: excerpt(p.text),
      likes: p.likes,
      reposts: p.reposts,
      url: 'https://x.com/' + p.authorHandle.slice(1) + '/status/' + p.postId,
      source: p.source,
    }))
    .filter((p) => clean(p.text) && clean(p.authorDisplayName))
    .sort((a, b) => b.likes + 2 * b.reposts - a.likes - 2 * a.reposts)
    .filter((p) => {
      if (seen.has(p.postId) || seen.has(norm(p.text)) || (authors.get(p.authorHandle) || 0) >= 2)
        return false;
      seen.add(p.postId);
      seen.add(norm(p.text));
      authors.set(p.authorHandle, (authors.get(p.authorHandle) || 0) + 1);
      return true;
    })
    .slice(0, 5);
}
// Only fixed topics can enter the summary. No insertion of raw network strings.
const topics: [RegExp, string][] = [
  [/court|vote|governance/i, 'governance decisions'],
  [/partner|collaborat|MOU\b/i, 'new partnerships'],
  [/etfs?|tokeniz/i, 'tokenized assets'],
  [/quantum/i, 'network security'],
  [/regulat|\bSEC\b/i, 'market rules'],
  [/wallet|tracking/i, 'wallet tools'],
  [/burn|buyback/i, 'token supply'],
  [/advis[oe]r/i, 'team changes'],
  [/fake|scam/i, 'impersonation warnings'],
  [/launch|rollout|integration/i, 'product releases'],
  [/revenue|transactions/i, 'network activity'],
];
export function summarize(posts: Post[]) {
  if (!posts.length) return;
  const found = topics
    .filter(([pattern]) => posts.some((p) => pattern.test(p.text)))
    .map((t) => t[1])
    .slice(0, 3);
  const line = found.length
    ? 'The selected posts discuss ' + new Intl.ListFormat('en').format(found) + '.'
    : 'The selected posts contain community commentary.';
  return { method: 'rule-based topic extraction', whatXIsSaying: [checked(line)] };
}
type XResult = {
  data?: {
    id: string;
    text: string;
    created_at: string;
    author_id: string;
    public_metrics: { like_count: number; retweet_count: number };
  }[];
  includes?: {
    users?: {
      id: string;
      username: string;
      name: string;
      public_metrics: { followers_count: number };
    }[];
  };
  errors?: unknown[];
};
export function topVoices(t: Intel, raw: XResult, trusted: string[]) {
  if (raw.errors?.length && !raw.data?.length) throw Error('X response incomplete');
  const allowed = new Set(trusted.map((s) => s.replace(/^@/, '').toLowerCase()));
  const result: Post[] = [];
  for (const p of raw.data || []) {
    const u = raw.includes?.users?.find((x) => x.id === p.author_id);
    if (!u || !allowed.has(u.username.toLowerCase()) || typeof p.text !== 'string') continue;
    const body = norm(p.text).toLowerCase(),
      cash = body.match(/\$[a-z0-9]+/g)?.includes('$' + t.symbol.toLowerCase()),
      name = body.includes(t.name.toLowerCase());
    const hard = [
      'WIF',
      'iVOL',
      'U',
      'O',
      'HOME',
      'GEN',
      'MEME',
      'LINK',
      'SKY',
      'AI',
      'PUMP',
    ].includes(t.symbol);
    if ((hard && !(cash && name)) || (!hard && !cash && !name)) continue;
    result.push({
      postId: p.id,
      authorHandle: '@' + u.username,
      authorDisplayName: u.name,
      authorFollowers: u.public_metrics.followers_count,
      text: p.text.replace(/\$([a-z][a-z0-9]*)\b/gi, '$1'),
      likes: p.public_metrics.like_count,
      reposts: p.public_metrics.retweet_count,
      createdAtUtc: p.created_at,
      url: '',
      source: 'x_api_live',
    });
  }
  return curate(result);
}
export async function fetchVoices(t: Intel, bearer: string, trusted: string[], request = fetch) {
  const url = new URL('https://api.x.com/2/tweets/search/recent');
  const name = t.name.replace(/[^a-z0-9 .-]/gi, ''),
    sym = t.symbol.replace(/[^a-z0-9]/gi, '');
  url.search = new URLSearchParams({
    query: '($' + sym + ' OR "' + name + '") -is:retweet lang:en',
    expansions: 'author_id',
    'user.fields': 'public_metrics,username,name',
    'tweet.fields': 'created_at,public_metrics',
    max_results: '50',
  }).toString();
  const r = await request(url, {
    headers: { Authorization: 'Bearer ' + bearer },
    redirect: 'error',
    signal: AbortSignal.timeout(10000),
  });
  if (!r.ok) throw Error('X HTTP ' + r.status);
  return topVoices(t, (await r.json()) as XResult, trusted);
}
