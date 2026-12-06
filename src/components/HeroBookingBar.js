"use client";

import { useState } from "react";

const HOTELS = [
  ["all", "All Hotels"],
  ["the-victoria-falls-hotel", "The Victoria Falls Hotel"],
  ["elephant-hills-resort", "Elephant Hills Resort"],
  ["hwange-safari-lodge", "Hwange Safari Lodge"],
  ["troutbeck-resort", "Troutbeck Resort"],
  ["holiday-inn-harare", "Holiday Inn Harare"],
  ["holiday-inn-bulawayo", "Holiday Inn Bulawayo"],
  ["holiday-inn-mutare", "Holiday Inn Mutare"],
];

export default function HeroBookingBar() {
  const [hotel, setHotel] = useState("all");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState("1");
  const [children, setChildren] = useState("0");
  const [rooms, setRooms] = useState("1");

  function submitSearch(event) {
    event.preventDefault();
    const params = new URLSearchParams({ hotel, adults, children, rooms });
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    window.location.href = `/reservations?${params.toString()}`;
  }

  return (
    <form className="hero-booking" onSubmit={submitSearch} aria-label="Plan your stay">
      <div className="hero-booking-fields">
        <label className="booking-field booking-hotel"><span>HOTEL</span><select value={hotel} onChange={(event) => setHotel(event.target.value)}>{HOTELS.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
        <label className="booking-field"><span>CHECK-IN</span><input type="date" value={checkIn} min={new Date().toISOString().slice(0, 10)} onChange={(event) => { setCheckIn(event.target.value); if (checkOut && event.target.value >= checkOut) setCheckOut(""); }} /></label>
        <label className="booking-field"><span>CHECK-OUT</span><input type="date" value={checkOut} min={checkIn || new Date().toISOString().slice(0, 10)} onChange={(event) => setCheckOut(event.target.value)} /></label>
        <label className="booking-field booking-guests"><span>ADULTS</span><select value={adults} onChange={(event) => setAdults(event.target.value)}>{[1,2,3,4,5,6].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Adult" : "Adults"}</option>)}</select></label>
        <label className="booking-field booking-guests"><span>CHILDREN</span><select value={children} onChange={(event) => setChildren(event.target.value)}>{[0,1,2,3,4].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Child" : "Children"}</option>)}</select></label>
        <label className="booking-field booking-rooms"><span>ROOMS</span><select value={rooms} onChange={(event) => setRooms(event.target.value)}>{[1,2,3,4,5].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Room" : "Rooms"}</option>)}</select></label>
      </div>
      <button className="hero-booking-submit" type="submit">PLAN YOUR STAY <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" /></svg></button>
      <p className="hero-booking-note">Continue to reservations to review your stay details.</p>
    </form>
  );
}
