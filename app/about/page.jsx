import Link from "next/link";
import { REVIEWS, BUSINESS } from "../../lib/products";
export const metadata = { title: "About Us", description: "NI Drip Central — Belfast's trusted local source for affordable, reliable electronics and appliances, new and refurbished." };
export default function About() {
  return (<div className="wrap page">
    <p className="crumb"><Link href="/">Home</Link> / About</p>
    <h1>About NI Drip Central</h1>
    <p className="lead">Welcome to NI Drip Central Electronics &amp; Appliances — affordable, reliable electronics and appliances in Belfast, with honest service and fast local delivery.</p>
    <div className="prodGrid" style={{ margin: "26px 0" }}>
      <img src="/images/appliances-collage.png" alt="Appliances at NI Drip Central" style={{ borderRadius: 18, width: "100%" }} />
      <div className="prose" style={{ maxWidth: "none" }}>
        <h2 style={{ marginTop: 0 }}>Belfast's trusted local appliance store</h2>
        <p>Founded by Shawn Atkinson, we've grown into Belfast's trusted local source for affordable, reliable appliances — both new and refurbished. Our goal is simple: help you find what you need without stress, with clear information about every product and dependable support at every stage.</p>
        <p>Every appliance we offer is carefully selected for performance, reliability and value. Refurbished products are thoroughly checked to meet our quality standards, so you can shop confidently without paying premium prices.</p>
        <ul>
          <li>Fast local delivery across Belfast, NI &amp; parts of Ireland</li>
          <li>Affordable prices on big brands — Beko, Grundig, Hotpoint, Hoover, Indesit, Kenwood, Sharp</li>
          <li>Friendly, reliable service from real local people</li>
          <li>Clear pricing and honest product descriptions</li>
          <li>Reliable after-sales support</li>
        </ul>
        <p><strong>{BUSINESS.address}</strong><br />{BUSINESS.phoneDisplay} · {BUSINESS.mobileDisplay}<br />{BUSINESS.hours}</p>
        <Link className="btn" href="/shop">Shop Appliances</Link>
      </div>
    </div>
    <h2>What Our Customers Say</h2>
    <div className="reviewGrid">{REVIEWS.map((r) => (
      <div className="review" key={r.name}><span className="stars">★★★★★</span><p>“{r.text}”</p><b>— {r.name}</b></div>))}
    </div>
  </div>);
}
