import { createApp } from './server.ts';
const env = process.env,
  port = Number(env.PORT || 4312);
if (env.LIVE_MODE && env.LIVE_MODE !== 'false') throw Error('LIVE_DISABLED');
if (env.NODE_ENV === 'production' && (!env.DATABASE_URL || !env.PUBLIC_ORIGIN?.startsWith('https://')))
  throw Error('Production Demo requires Postgres and HTTPS PUBLIC_ORIGIN');
const app = await createApp({
  store: env.WL_STORE,
  volUrl: env.VOL_METRICS_URL,
  requireVol: env.NODE_ENV === 'production',
  hl: env.FEED === 'hyperliquid',
  url: env.DATABASE_URL,
  origin: env.PUBLIC_ORIGIN,
});
app.server.listen(port, env.HOST || '127.0.0.1', () =>
  console.log('world.lol Demo · http://127.0.0.1:' + port + '/perps/'),
);
for (const signal of ['SIGTERM', 'SIGINT']) process.once(signal, () => void app.stop());
