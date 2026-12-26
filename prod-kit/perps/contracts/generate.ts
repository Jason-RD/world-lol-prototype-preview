import * as S from './schema.ts';
import { z } from 'zod';
import { writeFileSync } from 'node:fs';
const schema = (zod: z.ZodType, input = false) => {
  const { $schema, ...shape } = z.toJSONSchema(zod, {
    io: input ? 'input' : 'output',
  });
  return shape;
};
const paths: Record<string, any> = {};
function route(method: string, path: string, out: z.ZodType, input?: z.ZodType, code = 200) {
  const parameters = path.includes('{id}')
    ? [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }]
    : path.endsWith('candles')
      ? [
          {
            name: 'seconds',
            in: 'query',
            schema: { type: 'integer', enum: [5, 15, 30, 60] },
          },
        ]
      : [];
  if (method !== 'get')
    parameters.push({
      name: 'X-WL-Demo',
      in: 'header',
      required: true,
      schema: { type: 'string' },
    } as any);
  const op = {
    security: ['/paper/session', '/vol-capacity'].includes(path) ? [] : [{ paperCookie: [] }],
    parameters,
    requestBody: input
      ? {
          required: true,
          content: { 'application/json': { schema: schema(input, true) } },
        }
      : undefined,
    responses: {
      [code]: {
        description: 'Paper book',
        content: { 'application/json': { schema: schema(out) } },
      },
      default: {
        description: 'Rejected',
        content: { 'application/json': { schema: schema(S.ErrorBody) } },
      },
    },
  };
  const key = '/v1' + path;
  paths[key] = { ...paths[key], [method]: op };
}
route('post', '/paper/session', S.Frame, S.Session);
route('post', '/paper/refill', S.Frame, z.strictObject({}));
route('get', '/account', S.Frame);
route('get', '/vol-capacity', S.Frame.shape.vol.extend({ heldUsd: z.number().nonnegative() }));
route('get', '/status', S.Status);
route('get', '/account/history', S.Frame.shape.account.pick({ fills: true, funding: true, awards: true }));
route('get', '/candles', S.Candles);
route('get', '/leaderboard', S.Frame.shape.boards);
route('put', '/account/settings', S.Settings, S.Settings);
route('post', '/orders', S.OrderResult, S.Order, 202);
route('get', '/orders/{id}', S.OrderResult);
route('delete', '/orders/{id}', S.OrderResult);
route('post', '/perp-tokens', S.OrderResult, S.TokenOrder);
writeFileSync(
  'contracts/openapi.json',
  JSON.stringify(
    {
      openapi: '3.1.0',
      info: {
        title: 'world.lol paper perps',
        version: '1.0.0',
        description: 'Same-origin only. Send X-WL-Demo with value 1 on every write.',
      },
      paths,
      components: {
        securitySchemes: {
          paperCookie: { type: 'apiKey', in: 'cookie', name: 'wl_perps' },
        },
      },
    },
    null,
    2,
  ),
);
writeFileSync('contracts/ws.snapshot.json', JSON.stringify(z.toJSONSchema(S.Frame), null, 2));
