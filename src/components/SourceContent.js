import { findPage, getAssetSrc, getPageImage } from "@/lib/site-content";

const chrome = new Set(["Skip to content","Home","HOME","Our Hotels","The Victoria Falls Hotel","Elephant Hills Resort","Hwange Safari Lodge","Troutbeck Resort","Holiday Inn Harare","Holiday Inn Mutare","Holiday Inn Bulawayo","About Us","CSR","Investor Relations","News","Offers","Contact Us","CONTACT US","Search","Adults","Children","Book Now","Accommodation","Amenities","Dining","Conferencing","Activities","Gallery","Contact","Read more","Experience. Explore. Enjoy.","Loading custom font now","Loading custom font","|"]);

function slugify(text){return text.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}

function parseBlocks(text) {
  const raw=(text||"").split(/\n{2,}/).map(x=>x.trim()).filter(Boolean);
  const seen=new Set();
  return raw.map((block)=>{
    const lines=block.split("\n").map(x=>x.trim()).filter(Boolean).filter(x=>!chrome.has(x));
    if(!lines.length)return null;
    const joined=lines.join(" ");
    if(seen.has(joined))return null;
    seen.add(joined);
    if(lines.length===1 && /^#{1,4}\s/.test(lines[0])){
      const level=(lines[0].match(/^#+/)||["##"])[0].length;
      return {type:"heading",level,text:lines[0].replace(/^#+\s*/,"")};
    }
    if(lines.every(x=>/^[-*]\s/.test(x))){
      return {type:"list",items:lines.map(x=>x.replace(/^[-*]\s*/,""))};
    }
    if(lines.every(x=>/^\d+\.\s/.test(x))){
      return {type:"list",items:lines.map(x=>x.replace(/^\d+\.\s*/,""))};
    }
    if(lines.length===1 && /^\*\*.+\*\*$/.test(lines[0]))return {type:"subhead",text:lines[0].replace(/^\*\*|\*\*$/g,"")};
    return {type:"paragraph",text:joined.replace(/\*\*/g,"").replace(/\*/g,"")};
  }).filter(Boolean);
}

export function SourceBody({page}) {
  const blocks=parseBlocks(page?.text||"");
  return <div className="source-content">
    {blocks.map((b,i)=>{
      if(b.type==="heading") {
        if(b.level<=2)return <h2 id={slugify(b.text)} key={i}>{b.text}</h2>;
        return <h3 id={slugify(b.text)} key={i}>{b.text}</h3>;
      }
      if(b.type==="subhead")return <h3 id={slugify(b.text)} key={i}>{b.text}</h3>;
      if(b.type==="list")return <ul key={i}>{b.items.map((item,j)=><li key={j}>{item}</li>)}</ul>;
      return <p key={i}>{b.text}</p>;
    })}
  </div>;
}

export function SourceGallery({page,limit=200}) {
  const images=(page?.image_links||[])
    .filter(url=>url.includes("africansun.com/wp-content/uploads/")&&!/logo|favicon|icon|pixel|thumb/i.test(url.split("/").pop()||""))
    .filter((url,i,all)=>all.indexOf(url)===i)
    .slice(0,limit);
  if(!images.length)return null;
  return <section className="source-gallery section-pad" id="gallery">
    <div className="section-heading"><div><p className="eyebrow">A CLOSER LOOK</p><h2>Moments from <em>the experience.</em></h2></div><p className="section-note">Original photography from African Sun's published collection.</p></div>
    <div className="source-gallery-grid">{images.map((url,i)=><a href={getAssetSrc(url)} target="_blank" rel="noreferrer" className="source-gallery-item" key={url}><img src={getAssetSrc(url)} alt={`African Sun property photograph ${i+1}`} loading="lazy"/><span>0{i+1}</span></a>)}</div>
  </section>;
}

export function SourceHero({page,title,subtitle}) {
  const fallback=findPage("https://africansun.com/");
  const image=getAssetSrc(getPageImage(page)||getPageImage(fallback));
  return <section className="source-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(16,31,24,.78),rgba(16,31,24,.2)),url("${image}")`}}>
    <p className="eyebrow light">{subtitle||"AFRICAN SUN · ZIMBABWE"}</p>
    <h1>{title||page?.title||"African Sun"}</h1>
    {page?.description&&<p>{page.description}</p>}
  </section>;
}
