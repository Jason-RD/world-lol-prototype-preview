import {notFound} from 'next/navigation';
import {Storefront} from '../../../components/Storefront';
import {categories} from '../../../server/catalog';
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;if(!categories.has(slug))notFound();
 return <Storefront entry={{page:'c',slug}}/>
}
