import { ArchiveDetail,archiveMetadata } from "@/components/ArchivePages";
import { SOURCE_PAGES } from "@/lib/site-content";
export function generateStaticParams(){return SOURCE_PAGES.filter(p=>{try{const a=new URL(p.url).pathname.split("/").filter(Boolean);return a.length===2&&a[0]==="invdocs"}catch{return false}}).map(p=>({slug:new URL(p.url).pathname.split("/").filter(Boolean)[1]}))}
export const dynamicParams=false;
export async function generateMetadata({params}){const {slug}=await params;return archiveMetadata("invdocs",slug)}
export default async function InvestorDocumentPage({params}){const {slug}=await params;return <ArchiveDetail type="invdocs" slug={slug} eyebrow="INVESTOR DOCUMENT"/>}
