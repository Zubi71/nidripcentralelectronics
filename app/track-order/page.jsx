"use client";
import { useState } from "react";
import Link from "next/link";
import { gbp, BUSINESS } from "../../lib/products";
import { loadOrders } from "../../lib/store";
export default function TrackOrder() {
  const [num, setNum] = useState(""); const [phone, setPhone] = useState(""); const [result, setResult] = useState(undefined);
  const submit = (e) => { e.preventDefault(); const digits = phone.replace(/\D/g, "").slice(-9);
    setResult(loadOrders().find((o) => o.number.toLowerCase() === num.trim().toLowerCase() && o.customer.phone.replace(/\D/g, "").slice(-9) === digits) || null); };
  return (<div className="wrap page"><p className="crumb"><Link href="/">Home</Link> / Track Order</p><h1>Track Your Order</h1>
    <p className="lead">Enter your order number (e.g. ND-2026-0001) and the phone number you ordered with.</p>
    <form className="formCard" onSubmit={submit}>
      <div className="field"><label>Order number</label><input value={num} onChange={(e) => setNum(e.target.value)} placeholder="ND-2026-0001" required /></div>
      <div className="field"><label>Phone number</label><input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07xxx xxxxxx" required /></div>
      <button className="btn btnWide">Find My Order</button>
    </form>
    {result === null && <p className="err" style={{ marginTop: 18 }}>No order found with those details on this device. Check the number and phone, or call us on {BUSINESS.phoneDisplay} and we'll look it up.</p>}
    {result && (<div className="successBox" style={{ marginTop: 24 }}>
      <h2 style={{ marginTop: 0 }}>Order {result.number}</h2>
      <p>Status: <span className="pill">{result.status}</span></p>
      <p className="muted">Placed {new Date(result.date).toLocaleString("en-GB")} · {result.fulfilment === "collection" ? "Collection from Belfast" : "Delivery to " + result.customer.address + ", " + result.customer.city + " " + result.customer.postcode}</p>
      {result.items.map((i) => <div className="sumRow" key={i.slug}><span>{i.name} × {i.qty}</span><span>{gbp(i.price * i.qty)}</span></div>)}
      <div className="sumRow total"><span>Total</span><span>{gbp(result.total)}</span></div>
      <p className="muted small">We'll call {result.customer.phone} with delivery/collection updates. Questions? {BUSINESS.phoneDisplay}.</p>
    </div>)}
  </div>);
}
