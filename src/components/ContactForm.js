const hotels=[
 "The Victoria Falls Hotel","Elephant Hills Resort","Hwange Safari Lodge","Great Zimbabwe Hotel","Caribbea Bay Resort","Monomotapa Hotel","Holiday Inn Harare","Holiday Inn Mutare","Holiday Inn Bulawayo","Troutbeck Resort"
];
export default function ContactForm({hotelName="African Sun Limited"}){
 return <form className="source-contact-form" action="mailto:admin@africansunhotels.com" method="post" encType="text/plain">
  <p className="eyebrow">CONTACT AFRICAN SUN</p>
  <h2>How can we help?</h2>
  <input className="form-honeypot" type="text" name="Comments" tabIndex="-1" autoComplete="off" aria-hidden="true"/>
  <label>Hotel / property<select name="Hotel" defaultValue={hotelName==="African Sun Limited"?"":hotelName}><option value="">General enquiry</option>{hotels.map(name=><option value={name} key={name}>{name}</option>)}</select></label>
  <div className="form-row"><label>Full name<input type="text" name="Full Name" placeholder="Your name" required/></label><label>Email<input type="email" name="Email" placeholder="you@example.com" required/></label></div>
  <label>Telephone<input type="tel" name="Telephone" placeholder="+263" required/></label>
  <label>Message<textarea name="Message" rows="5" placeholder="Tell us a little about your enquiry..." required/></label>
  <button className="button button-dark" type="submit">Send enquiry <span className="arrow">↗</span></button>
  <p className="form-note">Submitting opens your email application with the enquiry addressed to African Sun. For immediate assistance, call +263 242 338232–40.</p>
 </form>;
}
