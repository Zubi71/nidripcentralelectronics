"use client";
import { useState } from "react";
import Link from "next/link";
import { FAQS } from "../../lib/content";
export default function Faqs() {
  const [open, setOpen] = useState(0);
  return (<div className="wrap page"><p className="crumb"><Link href="/">Home</Link> / FAQs</p><h1>Frequently Asked Questions</h1>
    <p className="lead">Delivery, warranty, payment, returns — the answers customers ask us most.</p>
    <div style={{ maxWidth: 860 }}>{FAQS.map(([q, a], i) => (
      <div className="faqItem" key={q}>
        <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span>{q}</span><span>{open === i ? "−" : "+"}</span></button>
        {open === i && <div className="faqBody">{a}</div>}
      </div>))}
    </div>
    <p style={{ marginTop: 22 }}>Still stuck? <Link href="/contact" style={{ color: "#15803d", fontWeight: 800 }}>Contact us</Link> or call 028 9558 3057.</p>
  </div>);
}
