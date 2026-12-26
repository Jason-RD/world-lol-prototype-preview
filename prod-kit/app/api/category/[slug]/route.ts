import {category} from '../../../../server/catalog';
export async function GET(req:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const value=category(slug,new URL(req.url).searchParams.get('window')||'24h');
 return value?Response.json(value):Response.json({error:'Unknown category or timeframe'},{status:404})
}
