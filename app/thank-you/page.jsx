"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { gbp, BUSINESS } from "../../lib/products";
import { loadOrders } from "../../lib/store";
function Inner() {
  const sp = useSearchParams(); const [order, setOrder] = useState(null);
  useEffect(() => { const n = sp.get("order"); setOrder(loadOrders().find((o) => o.number === n) || loadOrders()[0] || null); }, [sp]);
  return (<div className="wrap page"><div className="successBox">
    <span className="successTick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 12.5l5 5L19.5 7" /></svg></span>
    <h1>Thank you — order received!</h1>
    {order ? (<>
      <p className="lead">Your order number is <strong>{order.number}</strong>. We'll call or message <strong>{order.customer.phone}</strong> to confirm stock, {order.fulfilment === "collection" ? "collection" : "delivery"} and payment ({order.payment === "bank" ? "bank transfer" : "cash/card on " + (order.fulfilment === "collection" ? "collection" : "delivery")}).</p>
      {order.items.map((i) => <div className="sumRow" key={i.slug}><span>{i.name} × {i.qty}</span><span>{gbp(i.price * i.qty)}</span></div>)}
      <div className="sumRow"><span>{order.fulfilment === "collection" ? "Collection" : "Delivery"}</span><span>{order.delivery === 0 ? "FREE" : gbp(order.delivery)}</span></div>
      <div className="sumRow total"><span>Total to pay</span><span>{gbp(order.total)}</span></div>
      <p className="muted">Keep your order number safe — you can check progress any time on the Track Order page with your order number and phone number.</p>
    </>) : <p className="lead">Your order is on its way. We'll be in touch to confirm the details.</p>}
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
      <Link className="btn" href="/track-order">Track</Link>
      <Link className="btn btnGhost" href="/shop">Shop</Link>
    </div>
    <p className="muted small" style={{ marginTop: 16 }}>Questions? Call {BUSINESS.phoneDisplay} ({BUSINESS.hours}) or email {BUSINESS.email}.</p>
  </div></div>);
}
export default function ThankYou() { return <Suspense fallback={<div className="wrap page"><h1>Thank you</h1></div>}><Inner /></Suspense>; }
