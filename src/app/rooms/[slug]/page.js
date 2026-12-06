import SiteHeader from "@/components/SiteHeader";
import { SourceBody, SourceGallery } from "@/components/SourceContent";
import { SOURCE_PAGES, getRoomSlug, getRoomPage, getHotelByRoomSlug, getPageImage, getAssetSrc } from "@/lib/site-content";
import { notFound } from "next/navigation";

const rooms=SOURCE_PAGES.filter(p=>p.url.includes("/room/?"));
export function generateStaticParams(){return rooms.map(page=>({slug:getRoomSlug(page)})).filter(x=>x.slug);}
export const dynamicParams=false;
export async function generateMetadata({params}){const {slug}=await params;const page=getRoomPage(slug);return {title:page?.title||"Room details | African Sun Hotels",description:page?.description};}

export default async function RoomPage({params}){
 const {slug}=await params;const page=getRoomPage(slug);const hotel=getHotelByRoomSlug(slug);if(!page||!hotel)notFound();
 const image=getAssetSrc(getPageImage(page));
 return <>
  <SiteHeader/>
  <main>
   <section className="hotel-detail-hero room-detail-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(13,29,22,.72),rgba(13,29,22,.12)),url("${image}")`}}>
    <p className="eyebrow light">{hotel.name.toUpperCase()} · ACCOMMODATION</p><h1>{page.title.replace(/ \| African Sun Hotels.*$/,"")}</h1><p>{hotel.place}, Zimbabwe</p><a className="button button-light" href="https://booking.profitroom.com/en/africansunhotels/locations?currency=USD" target="_blank" rel="noreferrer">Enquire or book <span className="arrow">↗</span></a>
   </section>
   <section className="hotel-original-content section-pad"><div className="section-heading"><div><p className="eyebrow">YOUR ROOM</p><h2>Comfort, considered<br/><em>in every detail.</em></h2></div><p className="section-note">Room information and facilities from the original African Sun listing.</p></div><SourceBody page={page}/></section>
   <SourceGallery page={page} limit={20}/>
   <section className="hotel-detail-actions-band"><a className="button button-dark" href={`/hotels/${hotel.slug}`}>Back to {hotel.name}</a><a className="button button-light" href="https://booking.profitroom.com/en/africansunhotels/locations?currency=USD" target="_blank" rel="noreferrer">Book a stay <span className="arrow">↗</span></a></section>
  </main>
  <footer className="footer"><div className="footer-bottom"><span>© {new Date().getFullYear()} AFRICAN SUN HOTELS</span><a href={`/hotels/${hotel.slug}`}>BACK TO HOTEL ↑</a></div></footer>
 </>;
}
