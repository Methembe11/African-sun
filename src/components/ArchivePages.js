import SiteHeader from "@/components/SiteHeader";
import { SourceBody, SourceGallery, SourceHero } from "@/components/SourceContent";
import { SOURCE_PAGES, findPage, getAssetSrc, getPageImage } from "@/lib/site-content";
import { notFound } from "next/navigation";
function parts(p){try{return new URL(p.url).pathname.split("/").filter(Boolean)}catch{return []}}
function title(p){return (p?.title||"").replace(/\s*\|\s*African Sun Hotels$/i,"")}
export function getArchiveItems(type){return SOURCE_PAGES.filter(p=>{const a=parts(p);return a.length===2&&a[0]===type})}
export function getArchiveItem(type,slug){return getArchiveItems(type).find(p=>parts(p)[1]===slug)||null}
export function archiveParams(type){return getArchiveItems(type).map(p=>({slug:parts(p)[1]}))}
export function archiveMetadata(type,slug){const p=getArchiveItem(type,slug);return {title:title(p)||"African Sun",description:p?.description||"Discover more from African Sun Hotels in Zimbabwe."}}
export function ArchiveIndex({type,title:heading,eyebrow,intro}) {
 const landing=findPage(`https://africansun.com/${type}/`),items=getArchiveItems(type);
 return <><SiteHeader/><main><SourceHero page={landing} title={heading} subtitle={eyebrow}/><section className="news-index section-pad"><div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{heading}<br/><em>from African Sun.</em></h2></div><p className="section-note">{intro}</p></div><div className="news-grid">{items.map(p=>{const slug=parts(p)[1],image=getAssetSrc(getPageImage(p));return <a href={`/${type}/${slug}`} className="news-card" key={p.url}><div className="news-card-image" style={{backgroundImage:`url("${image}")`}}/><div className="news-card-copy"><p className="eyebrow">{type==="venues"?"VENUE & EXPERIENCE":type==="directors"?"LEADERSHIP":type==="offers"?"SPECIAL OFFER":"INVESTOR DOCUMENT"}</p><h3>{title(p)}</h3><p>{p.description||(p.text||"").slice(0,180)}</p><span className="card-link">EXPLORE <span className="arrow">↗</span></span></div></a>})}</div></section></main><footer className="footer"><div className="footer-bottom"><span>© {new Date().getFullYear()} AFRICAN SUN HOTELS</span><a href="/">BACK TO HOME ↑</a></div></footer></>;
}
export function ArchiveDetail({type,slug,eyebrow}) {
 const p=getArchiveItem(type,slug);if(!p)notFound();const empty=!p.text||p.text.trim().length<40;
 return <><SiteHeader/><main><SourceHero page={p} title={title(p)} subtitle={eyebrow}/><section className="editorial-body section-pad"><p className="eyebrow">AFRICAN SUN · {eyebrow}</p>{empty?<div className="source-content"><p>{type==="invdocs"?"This investor document is listed in African Sun's official document archive. For available downloadable reports and notices, visit Investor Relations.":"For further information about this listing, please contact African Sun."}</p><p><a className="text-link" href={type==="invdocs"?"/investor-relations":"/contact-us"}>{type==="invdocs"?"View Investor Relations":"Contact African Sun"} ↗</a></p></div>:<SourceBody page={p} />}{type==="invdocs"&&empty&&<p className="document-note">The official listing does not expose a direct document attachment in its published page content.</p>}<p><a className="text-link" href={`/${type}`}>Back to {type==="invdocs"?"investor documents":type} ↗</a></p></section>{p.image_links?.length>1&&<SourceGallery page={p} limit={24}/>}</main><footer className="footer"><div className="footer-bottom"><span>© {new Date().getFullYear()} AFRICAN SUN HOTELS</span><a href="/">BACK TO HOME ↑</a></div></footer></>;
}
