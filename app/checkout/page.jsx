"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "../../components/StoreProvider";
import { gbp, DELIVERY, BUSINESS } from "../../lib/products";
import { loadOrders, saveOrders, nextOrderNumber, loadSession } from "../../lib/store";
export default function Checkout() {
  const { cart, subtotal, clearCart } = useStore(); const router = useRouter();
  const session = typeof window !== "undefined" ? loadSession() : null;
  const [f, setF] = useState({ name: session?.name || "", email: session?.email || "", phone: session?.phone || "", address: "", city: "Belfast", postcode: "", notes: "", fulfilment: "delivery", payment: "bank" });
  const [err, setErr] = useState("");
  const delivery = f.fulfilment === "collection" || subtotal >= DELIVERY.freeOver ? 0 : DELIVERY.fee;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return setErr("Your basket is empty.");
    if (f.name.trim().length < 2) return setErr("Please enter your full name.");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr("Please enter a valid email address.");
    if (f.phone.replace(/\D/g, "").length < 10) return setErr("Please enter a valid UK phone number — we call to confirm your order.");
    if (f.fulfilment === "delivery") {
      if (f.address.trim().length < 6) return setErr("Please enter your delivery address.");
      if (!/^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/.test(f.postcode.trim())) return setErr("Please enter a valid UK postcode (e.g. BT1 1HE).");
    }
    const order = { number: nextOrderNumber(), date: new Date().toISOString(), status: "Pending confirmation", items: cart, subtotal, delivery, total: subtotal + delivery, customer: { name: f.name, email: f.email, phone: f.phone, address: f.address, city: f.city, postcode: f.postcode.toUpperCase(), notes: f.notes }, fulfilment: f.fulfilment, payment: f.payment };
    saveOrders([order, ...loadOrders()]); clearCart();
    router.push("/thank-you?order=" + order.number);
  };
  if (cart.length === 0) return (<div className="wrap page"><h1>Checkout</h1><div className="empty"><h3>Your basket is empty</h3><p>Add an appliance first, then check out here.</p><Link className="btn" href="/shop">Shop Appliances</Link></div></div>);
  return (<div className="wrap page"><p className="crumb"><Link href="/">Home</Link> / <Link href="/cart">Basket</Link> / Checkout</p><h1>Checkout</h1>
    <p className="lead">Place your order below — we'll call or message you to confirm stock, delivery and payment before anything is charged.</p>
    <form onSubmit={submit}><div className="checkoutGrid">
      <div className="formCard wide">
        <h2 style={{ marginTop: 0 }}>Your Details</h2>
        <div className="twoCol">
          <div className="field"><label>Full name *</label><input value={f.name} onChange={set("name")} autoComplete="name" /></div>
          <div className="field"><label>Phone (UK) *</label><input value={f.phone} onChange={set("phone")} placeholder="07xxx xxxxxx" autoComplete="tel" /></div>
        </div>
        <div className="field"><label>Email *</label><input type="email" value={f.email} onChange={set("email")} autoComplete="email" /></div>
        <h2>Delivery or Collection</h2>
        <label className="radioCard"><input type="radio" name="ful" checked={f.fulfilment === "delivery"} onChange={() => setF({ ...f, fulfilment: "delivery" })} /><span><strong>Local delivery</strong><br /><span className="muted">{subtotal >= DELIVERY.freeOver ? "FREE on this order" : gbp(DELIVERY.fee) + " — free on orders over " + gbp(DELIVERY.freeOver) + ". Belfast, NI & parts of Ireland; exact time confirmed on our call."}</span></span></label>
        <label className="radioCard"><input type="radio" name="ful" checked={f.fulfilment === "collection"} onChange={() => setF({ ...f, fulfilment: "collection" })} /><span><strong>Collect from Belfast — FREE</strong><br /><span className="muted">{BUSINESS.address}. Please wait for our confirmation call before travelling.</span></span></label>
        {f.fulfilment === "delivery" && (<>
          <div className="field"><label>Delivery address *</label><input value={f.address} onChange={set("address")} placeholder="House number & street" autoComplete="street-address" /></div>
          <div className="twoCol">
            <div className="field"><label>Town / City</label><input value={f.city} onChange={set("city")} /></div>
            <div className="field"><label>Postcode *</label><input value={f.postcode} onChange={set("postcode")} placeholder="BT1 1HE" autoComplete="postal-code" /></div>
          </div></>)}
        <div className="field"><label>Order notes (optional)</label><textarea rows="3" value={f.notes} onChange={set("notes")} placeholder="Access notes, preferred delivery day, old appliance removal…" /></div>
        <h2>Payment</h2>
        <label className="radioCard"><input type="radio" name="pay" checked={f.payment === "bank"} onChange={() => setF({ ...f, payment: "bank" })} /><span><strong>Bank transfer</strong><br /><span className="muted">We'll share our bank details on the confirmation call. Your order is reserved once confirmed.</span></span></label>
        <label className="radioCard"><input type="radio" name="pay" checked={f.payment === "on-delivery"} onChange={() => setF({ ...f, payment: "on-delivery" })} /><span><strong>Cash / card on delivery or collection</strong><br /><span className="muted">Pay when your appliance arrives or when you collect. No card details are taken on this website.</span></span></label>
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn btnWide" type="submit" style={{ padding: 16 }}>Place Order — {gbp(subtotal + delivery)}</button>
        <p className="muted small">By placing this order you agree to our <Link href="/terms" style={{ textDecoration: "underline" }}>Terms &amp; Conditions of Sale</Link>. This is an order request — a contract forms once we confirm and dispatch.</p>
      </div>
      <aside className="summary"><h2 style={{ marginTop: 0 }}>Your Order</h2>
        {cart.map((i) => <div className="sumRow" key={i.slug}><span>{i.name} × {i.qty}</span><span>{gbp(i.price * i.qty)}</span></div>)}
        <div className="sumRow"><span>Subtotal</span><span>{gbp(subtotal)}</span></div>
        <div className="sumRow"><span>{f.fulfilment === "collection" ? "Collection" : "Delivery"}</span><span>{delivery === 0 ? "FREE" : gbp(delivery)}</span></div>
        <div className="sumRow total"><span>Total</span><span>{gbp(subtotal + delivery)}</span></div>
        <p className="muted small">Need help? Call <a href={BUSINESS.phoneHref} style={{ fontWeight: 800, color: "#15803d" }}>{BUSINESS.phoneDisplay}</a>, {BUSINESS.hours}.</p>
      </aside>
    </div></form></div>);
}
