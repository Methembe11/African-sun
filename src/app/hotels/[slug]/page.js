import SiteHeader from "@/components/SiteHeader";
import ContactForm from "@/components/ContactForm";
import { SourceBody, SourceGallery, SourceHero } from "@/components/SourceContent";
import { HOTEL_DEFINITIONS, getHotel, getPageImage, getAssetSrc, getRoomSlug } from "@/lib/site-content";
import { notFound } from "next/navigation";

export function generateStaticParams(){return HOTEL_DEFINITIONS.map(h=>({slug:h.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}){const {slug}=await params;const hotel=getHotel(slug);return {title:hotel?`${hotel.name} | African Sun Hotels`:"African Sun Hotels",description:hotel?.page.description};}

export default async function HotelPage({params}){
 const {slug}=await params;const hotel=getHotel(slug);if(!hotel)notFound();
 const hero=getAssetSrc(getPageImage(hotel.page));
 return <>
  <SiteHeader/>
  <main className="hotel-source-page">
   <section className="hotel-detail-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(13,29,22,.72),rgba(13,29,22,.12)),url("${hero}")`}}>
    <p className="eyebrow light">{hotel.brand.toUpperCase()} · {hotel.place.toUpperCase()}, ZIMBABWE</p>
    <h1>{hotel.name}</h1><p>{hotel.page.description}</p>
    <a className="button button-light" href="https://booking.profitroom.com/en/africansunhotels/locations?currency=USD" target="_blank" rel="noreferrer">Book your stay <span className="arrow">↗</span></a>
   </section>
   <nav className="hotel-anchor-nav" aria-label="Hotel information"><a href="#accommodation">Accommodation</a><a href="#amenities">Amenities</a><a href="#restaurants-bars">Dining</a><a href="#conferencing-weddings">Conferencing</a><a href="#activities-other-services">Activities</a><a href="#gallery">Gallery</a><a href="#contact-us">Contact</a><a className="hotel-anchor-book" href="https://booking.profitroom.com/en/africansunhotels/locations?currency=USD" target="_blank" rel="noreferrer">Book Now ↗</a></nav>
   <section className="hotel-source-intro section-pad"><p className="eyebrow">DISCOVER {hotel.name.toUpperCase()}</p><h2>{hotel.page.description}</h2><p>Explore accommodation, amenities, dining, events, activities and guest information for this African Sun destination.</p></section>
   {hotel.rooms.length>0&&<section className="room-collection section-pad"><div className="section-heading"><div><p className="eyebrow">ACCOMMODATION</p><h2>Rooms & <em>suites.</em></h2></div><p className="section-note">Explore the room categories and accommodation details published by the hotel.</p></div><div className="room-grid">{hotel.rooms.map((room)=>{const id=getRoomSlug(room);const image=getAssetSrc(getPageImage(room));return <a href={`/rooms/${id}`} className="room-card" key={id}><div className="room-card-image" style={{backgroundImage:`url("${image}")`}}/><div className="room-card-copy"><p className="eyebrow">{hotel.name}</p><h3>{room.title.replace(/ at .*$/,"").replace(/ \| African Sun Hotels.*$/,"")}</h3><span className="card-link">VIEW ROOM DETAILS <span className="arrow">↗</span></span></div></a>})}</div></section>}
   <section className="hotel-original-content section-pad"><div className="section-heading"><div><p className="eyebrow">THE HOTEL</p><h2>Everything you need<br/><em>to know.</em></h2></div><p className="section-note">The information below is retained from the original African Sun hotel listing.</p></div><SourceBody page={hotel.page}/></section>
   <section className="section-pad hotel-enquiry-wrap"><ContactForm hotelName={hotel.name}/></section>
   <SourceGallery page={hotel.page} limit={200}/>
   <section className="hotel-detail-note"><p className="eyebrow light">MAKE YOUR NEXT MEMORY</p><h2>We look forward<br/><em>to welcoming you.</em></h2><a className="button button-light" href="https://booking.profitroom.com/en/africansunhotels/locations?currency=USD" target="_blank" rel="noreferrer">Book a stay <span className="arrow">↗</span></a></section>
  </main>
  <footer className="footer"><div className="footer-main"><div className="footer-brand"><img src="https://ik.imagekit.io/mkhize/African%20Sun%20Assets/original/0001-Logo-no-tagline.png" alt="African Sun Hotels"/><p>Feel special. Every stay.<br/>Every time.</p></div><div className="footer-column"><span>OUR HOTELS</span>{HOTEL_DEFINITIONS.map(h=><a href={`/hotels/${h.slug}`} key={h.slug}>{h.name}</a>)}</div><div className="footer-column"><span>ABOUT</span><a href="/about-us">About Us</a><a href="/csr">CSR</a><a href="/investor-relations">Investor Relations</a></div><div className="footer-column"><span>CONNECT</span><a href="/contact-us">Contact Us</a><a href="/offers">Offers</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} AFRICAN SUN HOTELS</span><a href="/#our-hotels">BACK TO OUR HOTELS ↑</a></div></footer>
 </>;
}
