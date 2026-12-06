import SiteHeader from "@/components/SiteHeader";
import ReservationForm from "@/components/ReservationForm";
import { getHotel, getPageImage, getAssetSrc } from "@/lib/site-content";

export const metadata = {
  title: "Reservations | African Sun Hotels",
  description: "Start planning your stay with African Sun Hotels in Zimbabwe. Choose your preferred hotel and travel details.",
};

export default async function ReservationsPage({ searchParams }) {
  const params = await searchParams;
  const featured = getHotel("elephant-hills-resort");
  const image = getAssetSrc(getPageImage(featured?.page, 1) || getPageImage(featured?.page));
  const initialValues = {
    hotel: params?.hotel || "all",
    checkIn: params?.checkIn || "",
    checkOut: params?.checkOut || "",
    adults: params?.adults || "1",
    children: params?.children || "0",
    rooms: params?.rooms || "1",
  };

  return <>
    <SiteHeader />
    <main className="reservations-page">
      <section className="reservations-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(13,27,22,.72),rgba(13,27,22,.2)),url("${image}")` }}>
        <div className="reservations-hero-top"><span>AFRICAN SUN HOTELS</span><span>YOUR JOURNEY, OUR HOSPITALITY</span></div>
        <div className="reservations-hero-copy">
          <p className="eyebrow light">RESERVATIONS · ZIMBABWE</p>
          <h1>Make room for<br/><em>something special.</em></h1>
          <p>From memorable escapes to journeys worth sharing, your next African Sun experience starts with a few details.</p>
          <a href="#reservation-enquiry" className="reservations-hero-link">PLAN YOUR STAY <span>↓</span></a>
        </div>
        <span className="reservations-hero-caption">SEVEN DISTINCTIVE STAYS · ONE WARM WELCOME</span>
      </section>

      <section className="reservations-intro section-pad">
        <div><p className="eyebrow">A WARM WELCOME AWAITS</p><h2>Find the stay<br/><em>that feels like yours.</em></h2></div>
        <p>Whether you are drawn to the energy of Victoria Falls, the wilderness of Hwange, the fresh air of the Eastern Highlands or the city, discover a place to feel special with African Sun.</p>
      </section>

      <section className="reservations-workspace section-pad" id="reservation-enquiry">
        <ReservationForm initialValues={initialValues}/>
        <aside className="reservations-aside">
          <div className="reservations-aside-image" style={{ backgroundImage: `url("${image}")` }} />
          <div className="reservations-aside-copy"><p className="eyebrow">THE AFRICAN SUN COLLECTION</p><h3>Seven hotels.<br/><em>Countless ways to feel special.</em></h3><p>Explore distinctive stays across Zimbabwe, each with its own character, setting and way of welcoming you.</p><a href="/#our-hotels" className="text-link">Explore our hotels <span>↗</span></a></div>
          <div className="reservations-contact"><span>NEED A HAND?</span><p>Our reservations team is ready to help you plan your stay.</p><a href="tel:+2638677020291">+263 8677 020 291</a><a href="/contact-us">Contact reservations</a></div>
        </aside>
      </section>

      <section className="reservations-footnote section-pad"><span>AFRICAN SUN · ZIMBABWE</span><p>We look forward to welcoming you.</p><a href="/">Return to the African Sun experience <span>↗</span></a></section>
    </main>
    <footer className="reservations-footer"><a href="/" className="reservations-footer-brand">AFRICAN SUN</a><span>© {new Date().getFullYear()} AFRICAN SUN HOTELS. ALL RIGHTS RESERVED.</span><div><a href="/privacy-policy">PRIVACY POLICY</a><a href="/terms-of-use">TERMS OF USE</a></div></footer>
  </>;
}
