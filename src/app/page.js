import SiteHeader from "@/components/SiteHeader";
import FrostedHotelLookbook from "@/components/FrostedHotelLookbook";
import MotionEnhancer from "@/components/MotionEnhancer";
import HeroBookingBar from "@/components/HeroBookingBar";
import { HOTEL_DEFINITIONS, findPage, getHotel, getPageImage, getAssetSrc } from "@/lib/site-content";

const home=findPage("https://africansun.com/");
const offerPage=findPage("https://africansun.com/offers/");
const reviews=[
 {quote:"We were spoilt with kindness…the staff went out of their way to look after us — even cooking a birthday cake for me at very short notice. The property was very comfortable and clean, and our room looked out into the waterholes that the animals came to in the evening and mornings.",name:"A guest of African Sun",source:"Guest feedback · Hwange Safari Lodge"}
];
const offers=[
 {kicker:"LIMITED-TIME ESCAPE",title:"Black Friday: Your 3rd Night Is On Us",text:"Book three nights and pay for just two at Elephant Hills Resort, Hwange Safari Lodge and Troutbeck Resort. Book by 4 December 2026. Stay until 31 March 2027.",href:"/offers"},
 {kicker:"FESTIVE SEASON",title:"Stay 4 nights for the price of 3",text:"Stay a little longer and enjoy the festive season, the Elephant Hills way.",href:"/offers"},
 {kicker:"SAVE WHEN YOU BOOK",title:"Pay it all now and enjoy up to 15% discount",text:"Lock in your stay and save with an upfront payment offer.",href:"/offers"},
 {kicker:"FOR ZIMBABWEANS",title:"Exclusive Zimbo Rate",text:"Discover a special rate created to make it easier to explore Zimbabwe at its best.",href:"/offers"}
];

function Arrow(){return <svg className="arrow-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9"/></svg>;} function ArrowDown(){return <svg className="arrow-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v13m-6-6 6 6 6-6"/></svg>;} function ArrowUp(){return <svg className="arrow-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17V4m-6 6 6-6 6 6"/></svg>;}

export default function Home(){
 const featured=getHotel("elephant-hills-resort");
 const heroImage=getAssetSrc(getPageImage(featured?.page)||getPageImage(home));
 const hotelCards=HOTEL_DEFINITIONS.map(def=>{const hotel=getHotel(def.slug);return {name:def.name,place:def.place,brand:def.brand,href:`/hotels/${def.slug}`,image:getAssetSrc(getPageImage(hotel?.page,0))};});
 return <>
  <SiteHeader/>
  <MotionEnhancer/>
  <main>
   <section className="hero original-hero" id="home" style={{backgroundImage:`linear-gradient(90deg,rgba(13,27,22,.64),rgba(13,27,22,.12)),url("${heroImage}")`}}>
    <div className="hero-topline"><span>AFRICAN SUN HOTELS</span><span>FEEL SPECIAL. EVERY STAY. EVERY TIME.</span></div>
    <div className="hero-content"><p className="eyebrow light">EXPERIENCE · EXPLORE · ENJOY</p><h1>Feel special.<br/><em>Every stay.</em></h1><p className="hero-copy">Discover a collection of hotels in Zimbabwe's most remarkable destinations — from the majesty of Victoria Falls to the wild heart of Hwange and the quiet beauty of Nyanga.</p><a className="button button-light" href="#our-hotels">Explore our hotels <Arrow/></a></div>
    <HeroBookingBar/>
    <div className="hero-bottom"><span>AFRICAN SUN · ZIMBABWE</span><a href="#welcome">DISCOVER MORE <span><ArrowDown/></span></a><span>HOSPITALITY, ROOTED IN AFRICA</span></div>
   </section>

   <section className="intro section-pad" id="welcome">
    <div className="intro-index"><span>01 / WELCOME</span><span className="vertical-line"/></div>
    <div className="intro-main"><p className="eyebrow">A WARM WELCOME FROM AFRICAN SUN</p><h2>Experience. Explore.<br/><em>Enjoy.</em></h2>
     <div className="intro-bottom"><p className="body-large">At African Sun, we believe that travel is life-enhancing and powerful. Exploring new places, connecting with family, friends and work colleagues and learning about different cultures can create lasting bonds and extraordinary memories.</p><a className="text-link" href="/about-us">Discover African Sun <Arrow/></a></div>
     <p className="intro-extra">Whether you are travelling as part of a group, with someone special or as a single traveller, unforgettable experiences await our special guests under the African Sun. The cornerstone of the African Sun family is built on core values that include authenticity, professionalism and an unwavering commitment to customer service. Our select hotels specialise in leisure and adventure travel, business travel and conferencing to provide each and every visitor a memorable stay. With unique hotels in every major tourist destination throughout Zimbabwe, African Sun is a favourite in the industry and is well-positioned to make that dream tour of Zimbabwe a reality.</p>
    </div>
    <div className="intro-photo"><div className="intro-photo-image" style={{backgroundImage:`url("${getAssetSrc(getPageImage(getHotel("the-victoria-falls-hotel")?.page,1))}")`}}/><span>THE BEAUTY OF ZIMBABWE. THE WARMTH OF OUR HOSPITALITY.</span></div>
   </section>

   <FrostedHotelLookbook cards={hotelCards}/> 
   <section className="destination-band source-destination">
    <div className="destination-image" style={{backgroundImage:`url("${getAssetSrc(getPageImage(getHotel("hwange-safari-lodge")?.page,2))}")`}}/><div className="destination-overlay"/>
    <div className="destination-content"><p className="eyebrow light">03 / DISCOVER ZIMBABWE</p><h2>One country.<br/>Many ways to<br/><em>feel special.</em></h2><p>From the roar of Victoria Falls to the open plains of Hwange and the mountain air of Nyanga, discover a country rich in contrast and possibility.</p><a className="button button-light" href="/about-us">Discover our story <Arrow/></a></div><span className="destination-caption">ZIMBABWE · SOUTHERN AFRICA</span>
   </section>

   <section className="offers-list section-pad" id="offers">
    <div className="section-heading"><div><p className="eyebrow">04 / OFFERS & PROMOTIONS</p><h2>Make more of<br/><em>your time away.</em></h2></div><p className="section-note">Explore our specially curated deals designed to make your stay in Zimbabwe extraordinary.</p></div>
    <div className="offer-grid">{offers.map((offer,i)=><article className="offer-card" key={offer.title}><p className="eyebrow">{offer.kicker}</p><span className="offer-number">0{i+1}</span><h3>{offer.title}</h3><p>{offer.text}</p><a className="text-link" href={offer.href}>Explore offer <Arrow/></a></article>)}</div>
    <div className="center-link"><a className="button button-dark" href="/offers">View all offers <Arrow/></a></div>
   </section>

   <section className="experiences section-pad">
    <div className="section-heading"><div><p className="eyebrow">05 / EXPERIENCES</p><h2>More than a stay.<br/><em>A way to discover.</em></h2></div><p className="section-note">Whether your journey is shaped by adventure, relaxation, business or celebration, find an experience that feels like yours.</p></div>
    <div className="experience-grid">
     {[["Safari & wildlife","Hwange Safari Lodge",getHotel("hwange-safari-lodge")],["Golf & leisure","Elephant Hills Resort",getHotel("elephant-hills-resort")],["Highland escapes","Troutbeck Resort",getHotel("troutbeck-resort")]].map(([title,sub,h],i)=><a href={`/hotels/${h.slug}`} className="experience-card" key={title}><div className="experience-image" style={{backgroundImage:`url("${getAssetSrc(getPageImage(h.page,1))}")`}}><span>0{i+1}</span><i><Arrow/></i></div><h3>{title}</h3><p>{sub}</p><span className="card-link">DISCOVER MORE <Arrow/></span></a>)}
    </div>
   </section>

   <section className="review-section section-pad">
    <div className="section-heading"><div><p className="eyebrow">06 / GUEST STORIES</p><h2>Stories worth<br/><em>sharing.</em></h2></div><p className="section-note">A few words from guests who have experienced the warmth of African Sun hospitality.</p></div>
    <div className="review-grid">{reviews.map((r,i)=><blockquote className="review-card" key={r.name}><span className="review-mark">“</span><p>{r.quote}</p><footer><strong>{r.name}</strong><span>{r.source}</span></footer></blockquote>)}</div>
   </section>

   <section className="newsletter-section section-pad"><div><p className="eyebrow">STAY CONNECTED</p><h2>Stories, offers &<br/><em>travel inspiration.</em></h2><p>Stay connected to African Sun and get the latest news, exclusive offers and travel inspiration delivered straight to your inbox.</p></div><form action="mailto:admin@africansunhotels.com" method="post" encType="text/plain"><label htmlFor="newsletter-email">Your email address</label><div className="newsletter-form-row"><input id="newsletter-email" type="email" name="Email" placeholder="Enter your email" required/><button type="submit">Subscribe <Arrow/></button></div><small>Submitting opens your email application to request newsletter subscription.</small></form></section>
   <section className="closing section-pad"><p className="eyebrow">YOUR NEXT STAY STARTS HERE</p><h2>We look forward<br/><em>to welcoming you.</em></h2><a className="button button-dark" href="/reservations">Find your stay <Arrow/></a></section>
  </main>
  <footer className="footer">
   <div className="footer-main"><div className="footer-brand"><img src="https://ik.imagekit.io/mkhize/African%20Sun%20Assets/original/0001-Logo-no-tagline.png" alt="African Sun Hotels"/><p>Feel special. Every stay.<br/>Every time.</p></div>
    <div className="footer-column"><span>OUR HOTELS</span>{HOTEL_DEFINITIONS.map(h=><a href={`/hotels/${h.slug}`} key={h.slug}>{h.name}</a>)}</div>
    <div className="footer-column"><span>ABOUT AFRICAN SUN</span><a href="/about-us">About Us</a><a href="/csr">Corporate Social Responsibility</a><a href="/directors">Board & Management</a><a href="/venues">Venues & Experiences</a><a href="/investor-relations">Investor Relations</a><a href="/invdocs">Investor Documents</a><a href="/news">News</a><a href="/offers">Offers</a></div>
    <div className="footer-column"><span>GET IN TOUCH</span><a href="/contact-us">Contact Us</a><a href="/reservations">Reservations</a><a href="https://www.instagram.com/africansunhotels/">Instagram <Arrow/></a><a href="https://www.facebook.com/AfricanSunHotels/">Facebook <Arrow/></a><a href="https://www.linkedin.com/company/african-sun-hotels">LinkedIn <Arrow/></a><a href="https://twitter.com/African_Sun">X <Arrow/></a><a href="https://www.youtube.com/channel/UC7pQvxpTBHbgWzFSdmYKrSg">YouTube <Arrow/></a><a href="https://www.tip-offs.com/">Tip-offs Anonymous <Arrow/></a></div>
   </div>
   <div className="footer-contact-strip"><div><span>HEAD OFFICE</span><a href="tel:+263242338232">+263 242 338232–40</a></div><div><span>RESERVATIONS · ZIMBABWE</span><a href="tel:+2638677020291">+263 8677 020 291</a></div><div><span>RESERVATIONS · SOUTH AFRICA</span><a href="tel:+27100030079">+27 (0) 100 030 079</a></div></div>
   <div className="footer-bottom"><span>© {new Date().getFullYear()} AFRICAN SUN HOTELS. ALL RIGHTS RESERVED.</span><span><a href="/terms-of-use">TERMS OF USE</a> · <a href="/privacy-policy">PRIVACY POLICY</a></span><a href="#home">BACK TO TOP <ArrowUp/></a></div>
  </footer>
 </>;
}

