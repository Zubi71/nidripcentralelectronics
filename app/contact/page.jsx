"use client";
import { useState } from "react";
import Link from "next/link";
import { BUSINESS } from "../../lib/products";
import { loadMessages, saveMessages } from "../../lib/store";
export default function Contact() {
  const [f, setF] = useState({ first: "", last: "", email: "", phone: "", message: "" });
  const [err, setErr] = useState(""); const [done, setDone] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => { e.preventDefault();
    if (!f.first.trim()) return setErr("Please enter your first name.");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr("Please enter a valid email address.");
    if (f.message.trim().length < 5) return setErr("Please write a short message.");
    saveMessages([{ ...f, date: new Date().toISOString() }, ...loadMessages()]); setDone(true); };
  return (<div className="wrap page"><p className="crumb"><Link href="/">Home</Link> / Contact</p><h1>Get In Touch</h1>
    <p className="lead">Questions about a product, an order, delivery or warranty? We're here to help — leave a message, call us, or email.</p>
    <div className="checkoutGrid">
      <div>{done ? (<div className="successBox"><h2 style={{ marginTop: 0 }}>Message sent</h2><p>Thanks {f.first} — we've received your message and will reply as soon as we can during opening hours ({BUSINESS.hours}). For anything urgent, call {BUSINESS.phoneDisplay}.</p><button className="btn btnGhost" onClick={() => { setDone(false); setF({ first: "", last: "", email: "", phone: "", message: "" }); }}>Send Again</button></div>)
        : (<form className="formCard wide" onSubmit={submit}><h2 style={{ marginTop: 0 }}>Leave a Message</h2>
          <div className="twoCol">
            <div className="field"><label>First name *</label><input value={f.first} onChange={set("first")} /></div>
            <div className="field"><label>Last name</label><input value={f.last} onChange={set("last")} /></div>
          </div>
          <div className="twoCol">
            <div className="field"><label>Your email *</label><input type="email" value={f.email} onChange={set("email")} /></div>
            <div className="field"><label>Your number</label><input value={f.phone} onChange={set("phone")} placeholder="07xxx xxxxxx" /></div>
          </div>
          <div className="field"><label>Message *</label><textarea rows="5" value={f.message} onChange={set("message")} placeholder="How can we help?" /></div>
          {err && <p className="err">{err}</p>}
          <button className="btn btnWide">Send</button></form>)}
      </div>
      <aside className="summary">
        <h2 style={{ marginTop: 0 }}>Store Details</h2>
        <p><strong>{BUSINESS.fullName}</strong><br />{BUSINESS.address}</p>
        <p><strong>Phone:</strong> <a href={BUSINESS.phoneHref} style={{ fontWeight: 800, color: "#15803d" }}>{BUSINESS.phoneDisplay}</a><br /><strong>Mobile:</strong> {BUSINESS.mobileDisplay}<br /><strong>Email:</strong> <a href={"mailto:" + BUSINESS.email}>{BUSINESS.email}</a></p>
        <p className="hoursLine"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>{BUSINESS.hours}</p>
        <p className="muted small">Company No. {BUSINESS.companyNo}. Collection by appointment — please call before travelling.</p>
        <a className="btn btnWide" href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("92 Castle Street Belfast BT1 1HE")} target="_blank" rel="noreferrer">Directions</a>
        <Link className="btn btnGhost btnWide" href="/faqs" style={{ marginTop: 10 }}>FAQs</Link>
      </aside>
    </div></div>);
}
