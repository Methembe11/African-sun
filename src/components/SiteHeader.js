"use client";

import { useEffect, useState } from "react";

const hotels = [
  ["The Victoria Falls Hotel", "/hotels/the-victoria-falls-hotel"],
  ["Elephant Hills Resort", "/hotels/elephant-hills-resort"],
  ["Hwange Safari Lodge", "/hotels/hwange-safari-lodge"],
  ["Troutbeck Resort", "/hotels/troutbeck-resort"],
  ["Holiday Inn Harare", "/hotels/holiday-inn-harare"],
  ["Holiday Inn Mutare", "/hotels/holiday-inn-mutare"],
  ["Holiday Inn Bulawayo", "/hotels/holiday-inn-bulawayo"],
];

const links = [
  ["Venues", "/venues"],
  ["About Us", "/about-us"],
  ["CSR", "/csr"],
  ["Investor Relations", "/investor-relations"],
  ["News", "/news"],
  ["Offers", "/offers"],
  ["Contact", "/contact-us"],
];

function ExternalArrow() {
  return (
    <svg className="arrow-icon" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 15 15 5M6 5h9v9" />
    </svg>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hotelsOpen, setHotelsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  useEffect(() => {
    document.body.classList.toggle("mobile-menu-active", open);
    return () => document.body.classList.remove("mobile-menu-active");
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header ${open ? "menu-open" : ""} ${searchOpen ? "search-open" : ""}`}>
      <a className="brand" href="/" aria-label="African Sun home">
        <img src="https://ik.imagekit.io/mkhize/African%20Sun%20Assets/original/0001-Logo-no-tagline.png" alt="African Sun Hotels" />
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        <div className="nav-dropdown">
          <a href="/#our-hotels">Our Hotels <span className="nav-caret" aria-hidden="true">⌄</span></a>
          <div className="nav-dropdown-panel">
            {hotels.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
          </div>
        </div>
        {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
      </nav>

      <button className="search-toggle" type="button" aria-label="Search the website" aria-expanded={searchOpen} onClick={() => setSearchOpen((value) => !value)}>
        <span className="search-icon" aria-hidden="true" />
      </button>

      <a className="header-book" href="/reservations">
        BOOK A STAY <ExternalArrow />
      </a>

      <button
        className={`menu-toggle ${open ? "is-open" : ""}`}
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>

      {searchOpen && (
        <form className="header-search-form" action="/search" method="get">
          <input name="q" type="search" placeholder="Search hotels, destinations, news..." aria-label="Search African Sun" autoFocus />
          <button type="submit">SEARCH <ExternalArrow /></button>
        </form>
      )}

      {open && (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          <button className="mobile-nav-parent" type="button" aria-expanded={hotelsOpen} onClick={() => setHotelsOpen((value) => !value)}>
            Our Hotels <span aria-hidden="true">{hotelsOpen ? "−" : "+"}</span>
          </button>
          {hotelsOpen && (
            <div className="mobile-nav-sub">
              {hotels.map(([label, href]) => <a href={href} key={href} onClick={closeMenu}>{label}</a>)}
            </div>
          )}
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>{label}<ExternalArrow /></a>
          ))}
          <a className="mobile-book-link" href="/reservations" onClick={closeMenu}>
            Book a stay <ExternalArrow />
          </a>
          <form className="mobile-search-form" action="/search" method="get">
            <input name="q" type="search" placeholder="Search African Sun..." aria-label="Search African Sun" />
            <button type="submit">SEARCH <ExternalArrow /></button>
          </form>
        </nav>
      )}
    </header>
  );
}
