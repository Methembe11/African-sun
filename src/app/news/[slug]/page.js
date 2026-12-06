import SiteHeader from "@/components/SiteHeader";
import { SourceBody, SourceGallery } from "@/components/SourceContent";
import { getNewsPages, getPageImage, getAssetSrc } from "@/lib/site-content";
import { notFound } from "next/navigation";

const articles=getNewsPages();
function slugFor(page){return new URL(page.url).pathname.split("/").filter(Boolean).at(-1);}
function dateFor(page){const parts=new URL(page.url).pathname.split("/").filter(Boolean);return parts.length>=3?`${parts[0]}-${parts[1]}-${parts[2]}`:"";}
export function generateStaticParams(){return articles.map(page=>({slug:slugFor(page)}));}
export const dynamicParams=false;
export async function generateMetadata({params}){const {slug}=await params;const page=articles.find(p=>slugFor(p)===slug);return {title:page?.title||"News | African Sun Hotels",description:page?.description};}

export default async function NewsArticle({params}){
 const {slug}=await params;const page=articles.find(p=>slugFor(p)===slug);if(!page)notFound();
 const image=getAssetSrc(getPageImage(page));
 return <>
  <SiteHeader/>
  <main>
   <section className="source-hero news-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(16,31,24,.78),rgba(16,31,24,.2)),url("${image}")`}}><p className="eyebrow light">AFRICAN SUN · NEWS & STORIES</p><h1>{page.title}</h1><p>{dateFor(page)}</p></section>
   <article className="article-body section-pad"><p className="eyebrow">NEWS FROM AFRICAN SUN</p>{page.url.includes("african-sun-lists-on-the-victoria-falls-stock-exchange")&&<div className="article-video"><iframe src="https://www.youtube.com/embed/xMZ5YHd4cds" title="African Sun Limited Victoria Falls Stock Exchange VFEX Listing Launch" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>}<SourceBody page={page}/><a className="text-link" href="/news">← Back to all news</a></article>
   <SourceGallery page={page} limit={200}/>
  </main>
  <footer className="footer"><div className="footer-bottom"><span>© {new Date().getFullYear()} AFRICAN SUN HOTELS</span><a href="/news">BACK TO NEWS ↑</a></div></footer>
 </>;
}
