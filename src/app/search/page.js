import SiteHeader from "@/components/SiteHeader";
import { SOURCE_PAGES, getRoomSlug } from "@/lib/site-content";

export const dynamic="force-dynamic";
function hrefFor(page){
 if(page.url.includes("/hotels/"))return "/hotels/"+new URL(page.url).pathname.split("/").filter(Boolean).at(-1);
 if(page.url.includes("/room/?"))return "/rooms/"+getRoomSlug(page);
 if(/^https:\/\/africansun\.com\/20\d\d\/\d\d\/\d\d\//.test(page.url))return "/news/"+new URL(page.url).pathname.split("/").filter(Boolean).at(-1);
 const pathname=new URL(page.url).pathname;
 return pathname==="/"?"/":pathname;
}
export default async function SearchPage({searchParams}){
 const params=await searchParams;const query=String(params?.q||"").trim();const needle=query.toLowerCase();
 const results=query?SOURCE_PAGES.filter(p=>`${p.title||""} ${p.description||""} ${p.text||""}`.toLowerCase().includes(needle)).slice(0,50):[];
 return <>
  <SiteHeader/>
  <main>
   <section className="source-hero search-hero"><p className="eyebrow light">AFRICAN SUN · SEARCH</p><h1>Find what<br/><em>you're looking for.</em></h1><p>Search across hotels, accommodation, experiences, company information and news.</p></section>
   <section className="search-results section-pad"><form className="search-page-form" action="/search"><input type="search" name="q" defaultValue={query} placeholder="Search African Sun..." aria-label="Search query"/><button className="button button-dark" type="submit">Search ↗</button></form>
    {query?<><p className="eyebrow search-count">{results.length} RESULTS FOR “{query.toUpperCase()}”</p>{results.length?<div className="search-result-list">{results.map((p)=>{const href=hrefFor(p);const content=(p.text||"").replace(/\s+/g," ");const at=content.toLowerCase().indexOf(needle);const snippet=at>=0?content.slice(Math.max(0,at-90),at+220):p.description||content.slice(0,240);return <a className="search-result" href={href} key={p.url}><span className="eyebrow">{p.url.includes("/room/?")?"ROOM DETAILS":p.url.includes("/hotels/")?"HOTEL":p.url.includes("/20")?"NEWS":"AFRICAN SUN"}</span><h2>{p.title||"African Sun"}</h2><p>{snippet}</p><span className="card-link">VIEW RESULT ↗</span></a>})}</div>:<p className="search-empty">No results found. Try another hotel name, room type or keyword.</p>}</>:<p className="search-empty">Enter a keyword to search the African Sun website.</p>}
   </section>
  </main>
  <footer className="footer"><div className="footer-bottom"><span>© {new Date().getFullYear()} AFRICAN SUN HOTELS</span><a href="/">BACK TO HOME ↑</a></div></footer>
 </>;
}
