"use client";

import { useEffect, useRef } from "react";

export default function HorizontalHotelRail({ cards }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (window.matchMedia("(max-width: 760px)").matches) {
          track.style.transform = "";
          section.style.height = "";
          section.style.removeProperty("--rail-progress");
          return;
        }
        const travel = Math.max(0, track.scrollWidth - window.innerWidth);
        section.style.height = `${window.innerHeight + travel}px`;
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const available = Math.max(1, section.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, (window.scrollY - sectionTop) / available));
        track.style.transform = `translate3d(${-travel * progress}px,0,0)`;
        section.style.setProperty("--rail-progress", progress);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [cards.length]);

  return (
    <section className="hotel-rail-section" id="our-hotels" ref={sectionRef}>
      <div className="hotel-rail-sticky">
        <div className="hotel-rail-heading">
          <div>
            <p className="eyebrow">02 / OUR HOTELS</p>
            <h2>Find your place<br /><em>under the sun.</em></h2>
          </div>
          <div className="hotel-rail-aside">
            <p>Seven distinctive stays. From the wonder of Victoria Falls to the wild heart of Hwange and the quiet beauty of Nyanga.</p>
            <span>SCROLL TO EXPLORE <b>↓</b></span>
          </div>
        </div>
        <div className="hotel-rail-viewport">
          <div className="hotel-rail-track" ref={trackRef}>
            {cards.map((card, i) => (
              <a className="hotel-rail-card" href={card.href} key={card.href}>
                <div className="hotel-rail-card-frame">
                  <div className="hotel-rail-image" style={{ backgroundImage: `url("${card.image}")` }}>
                    <span className="image-number">0{i + 1} / 07</span>
                    <span className="image-arrow"><span aria-hidden="true">↗</span></span>
                  </div>
                  <div className="hotel-rail-card-copy">
                    <div className="hotel-meta"><span>{card.place}, Zimbabwe</span><span>{card.brand}</span></div>
                    <h3>{card.name}</h3>
                    <span className="card-link">DISCOVER THIS HOTEL <span aria-hidden="true">↗</span></span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
        <div className="hotel-rail-progress"><span>01</span><div><i /></div><span>07</span></div>
      </div>
    </section>
  );
}
