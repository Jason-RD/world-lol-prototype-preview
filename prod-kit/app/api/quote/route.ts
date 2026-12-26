import {quoteService} from '../../../server/quote-service.ts';
import {timingSafeEqual} from 'node:crypto';
export const runtime='nodejs';
const reply=(status:number,value:unknown)=>Response.json(value,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(req:Request){
 const token=process.env.WORLD_QUOTE_SERVICE_TOKEN,assets=process.env.WORLD_REVIEWED_ASSETS;
 if(!token||!assets)return reply(503,{payable:false,error:'Quote service not configured'});
 const presented=Buffer.from(req.headers.get('authorization')||''),expected=Buffer.from('Bearer '+token);
 if(expected.length!==presented.length||!timingSafeEqual(presented,expected))return reply(401,{payable:false});
 if(!req.headers.get('content-type')?.startsWith('application/json'))return reply(415,{payable:false});
 try{
  const body=await req.text();if(body.length>32768)return reply(413,{payable:false});
  const result=await quoteService(JSON.parse(body),{assets:JSON.parse(assets),maxBps:Number(process.env.WORLD_MAX_SLIPPAGE_BPS??0),
   keys:{Relay:process.env.RELAY_API_KEY,'LI.FI':process.env.LIFI_API_KEY,Jupiter:process.env.JUPITER_API_KEY,'1inch':process.env.ONEINCH_API_KEY}});
  return reply(result.complete?200:502,result)
 }catch{return reply(400,{error:'Invalid request',payable:false})}
}
