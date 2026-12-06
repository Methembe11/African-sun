"use client";

import { useEffect, useState } from "react";

function LookbookArrow() { return <svg className="arrow-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" /></svg>; }

export default function FrostedHotelLookbook({ cards = [] }) {
  const [open, setOpen] = useState(false);
  const featured = cards.slice(0, 4);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <section className="hotel-lookbook-section" id="our-hotels">
      <div className="hotel-lookbook-heading">
        <div>
          <p className="eyebrow">02 / OUR HOTELS</p>
          <h2>Find your place<br /><em>under the sun.</em></h2>
        </div>
        <div className="hotel-lookbook-intro">
          <p>Seven distinctive stays. From the wonder of Victoria Falls to the wild heart of Hwange and the quiet beauty of Nyanga.</p>
          <span>AN AFRICAN SUN COLLECTION</span>
        </div>
      </div>

      <div className={`hotel-lookbook-stage${open ? " is-open" : ""}`}>
        <div className="lookbook-glow" aria-hidden="true" />
        <div className="lookbook-folder" aria-label="African Sun hotel collection">
          <div className="lookbook-folder-back" />
          <div className="lookbook-paper-stack" aria-hidden="true"><i /><i /><i /></div>
          {featured.map((hotel, index) => (
            <a
              className={`lookbook-sheet lookbook-sheet-${index + 1}`}
              href={hotel.href}
              key={hotel.href}
              tabIndex={open ? 0 : -1}
              aria-hidden={!open}
            >
              <div className="lookbook-sheet-photo" style={{ backgroundImage: `url("${hotel.image}")` }}>
                <span>0{index + 1} / 04</span>
              </div>
              <div className="lookbook-sheet-copy">
                <span>{hotel.place}, Zimbabwe</span>
                <h3>{hotel.name}</h3>
                <small>DISCOVER HOTEL <LookbookArrow /></small>
              </div>
            </a>
          ))}
          <div
            className="lookbook-cover"
            role="button"
            tabIndex={0}
            aria-expanded={open}
            aria-label={open ? "Close the African Sun hotel lookbook" : "Open the African Sun hotel lookbook"}
            onClick={() => setOpen((value) => !value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setOpen((value) => !value);
              }
            }}
          >
            <div className="lookbook-cover-shine" />
            <div className="lookbook-cover-spine" />
            <div className="lookbook-cover-title">
              <span>AFRICAN SUN · ZIMBABWE</span>
              <h3>Our<br />Hotels</h3>
              <p>A COLLECTION OF DISTINCTIVE STAYS</p>
            </div>
            <div className="lookbook-cover-footer">
              <span>SEVEN DESTINATIONS<br />ONE EXTRAORDINARY JOURNEY</span>
              <strong>AFRICAN SUN</strong>
            </div>
            <span className="lookbook-clip" aria-hidden="true"><i /><i /></span>
          </div>
        </div>
        <button className="lookbook-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
          <i aria-hidden="true" /> {open ? "CLOSE THE COLLECTION" : "OPEN THE COLLECTION"} <span>{open ? "−" : "+"}</span>
        </button>
      </div>

      <nav className="hotel-lookbook-index" aria-label="All African Sun hotels">
        {cards.map((hotel, index) => (
          <a href={hotel.href} key={hotel.href}>
            <span>0{index + 1}</span>{hotel.name}<b><LookbookArrow /></b>
          </a>
        ))}
      </nav>
    </section>
  );
}
