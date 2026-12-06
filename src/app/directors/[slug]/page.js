import { ArchiveDetail,archiveMetadata } from "@/components/ArchivePages";
import { SOURCE_PAGES } from "@/lib/site-content";
export function generateStaticParams(){return SOURCE_PAGES.filter(p=>{try{const a=new URL(p.url).pathname.split("/").filter(Boolean);return a.length===2&&a[0]==="directors"}catch{return false}}).map(p=>({slug:new URL(p.url).pathname.split("/").filter(Boolean)[1]}))}
export const dynamicParams=false;
export async function generateMetadata({params}){const {slug}=await params;return archiveMetadata("directors",slug)}
export default async function DirectorPage({params}){const {slug}=await params;return <ArchiveDetail type="directors" slug={slug} eyebrow="LEADERSHIP"/>}
