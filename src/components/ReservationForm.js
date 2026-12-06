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

export default function ReservationForm({ initialValues = {} }) {
  const today = new Date().toISOString().slice(0, 10);
  const [hotel, setHotel] = useState(initialValues.hotel || "all");
  const [checkIn, setCheckIn] = useState(initialValues.checkIn || "");
  const [checkOut, setCheckOut] = useState(initialValues.checkOut || "");
  const [adults, setAdults] = useState(initialValues.adults || "1");
  const [children, setChildren] = useState(initialValues.children || "0");
  const [rooms, setRooms] = useState(initialValues.rooms || "1");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="reservation-form" onSubmit={handleSubmit}>
      <div className="reservation-form-heading">
        <span className="eyebrow">01 / YOUR STAY</span>
        <h2>Tell us what<br/><em>you have in mind.</em></h2>
        <p>Choose your preferred hotel and travel details. You can include your contact information below so the reservations process is ready for connection.</p>
      </div>

      <div className="reservation-form-section">
        <div className="reservation-section-title"><span>01</span><h3>Stay details</h3></div>
        <div className="reservation-fields">
          <label className="reservation-field reservation-field-wide"><span>HOTEL</span><select value={hotel} onChange={(e) => setHotel(e.target.value)}>{HOTELS.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
          <label className="reservation-field"><span>CHECK-IN</span><input type="date" min={today} value={checkIn} onChange={(e) => { setCheckIn(e.target.value); if (checkOut && e.target.value >= checkOut) setCheckOut(""); }}/></label>
          <label className="reservation-field"><span>CHECK-OUT</span><input type="date" min={checkIn || today} value={checkOut} onChange={(e) => setCheckOut(e.target.value)}/></label>
          <label className="reservation-field"><span>ADULTS</span><select value={adults} onChange={(e) => setAdults(e.target.value)}>{[1,2,3,4,5,6].map(n => <option value={n} key={n}>{n} {n === 1 ? "Adult" : "Adults"}</option>)}</select></label>
          <label className="reservation-field"><span>CHILDREN</span><select value={children} onChange={(e) => setChildren(e.target.value)}>{[0,1,2,3,4].map(n => <option value={n} key={n}>{n} {n === 1 ? "Child" : "Children"}</option>)}</select></label>
          <label className="reservation-field"><span>ROOMS</span><select value={rooms} onChange={(e) => setRooms(e.target.value)}>{[1,2,3,4,5].map(n => <option value={n} key={n}>{n} {n === 1 ? "Room" : "Rooms"}</option>)}</select></label>
        </div>
      </div>

      <div className="reservation-form-section">
        <div className="reservation-section-title"><span>02</span><h3>Your details</h3></div>
        <div className="reservation-fields">
          <label className="reservation-field"><span>FULL NAME</span><input type="text" name="name" placeholder="Your full name" autoComplete="name" required/></label>
          <label className="reservation-field"><span>EMAIL ADDRESS</span><input type="email" name="email" placeholder="you@example.com" autoComplete="email" required/></label>
          <label className="reservation-field"><span>PHONE NUMBER</span><input type="tel" name="phone" placeholder="Your contact number" autoComplete="tel" required/></label>
          <label className="reservation-field reservation-field-wide"><span>SPECIAL REQUESTS <i>OPTIONAL</i></span><textarea name="requests" rows="4" placeholder="Tell us about any special requirements or requests..."/></label>
        </div>
      </div>

      <div className="reservation-submit-row">
        <p>Submitting this preview does not create or confirm a booking.</p>
        <button className="button button-dark" type="submit">Review reservation enquiry <svg className="arrow-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5"/></svg></button>
      </div>
      {submitted && <div className="reservation-preview-notice" role="status"><strong>Enquiry preview complete.</strong><span>This is a project preview, so your details have not been sent or stored and no reservation has been made. The submission will be connected to African Sun’s approved reservations process after project approval.</span><button type="button" onClick={() => setSubmitted(false)}>Continue editing</button></div>}
    </form>
  );
}
