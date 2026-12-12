"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { gbp } from "../../lib/products";
import { loadSession, saveSession, loadOrders } from "../../lib/store";
export default function Account() {
  const [session, setSession] = useState(undefined); const [orders, setOrders] = useState([]); const router = useRouter();
  useEffect(() => { const s = loadSession(); setSession(s);
    if (s) setOrders(loadOrders().filter((o) => o.customer.email.toLowerCase() === s.email.toLowerCase() || (s.phone && o.customer.phone.replace(/\D/g, "").slice(-9) === s.phone.replace(/\D/g, "").slice(-9)))); }, []);
  if (session === undefined) return <div className="wrap page"><h1>My Account</h1><p>Loading your account…</p></div>;
  if (!session) return (<div className="wrap page"><h1>My Account</h1><div className="empty"><h3>You're not logged in</h3><p>Log in to see your orders, or create an account in seconds.</p><Link className="btn" href="/login">Log In</Link>{" "}<Link className="btn btnGhost" href="/register">Register</Link></div></div>);
  return (<div className="wrap page"><p className="crumb"><Link href="/">Home</Link> / My Account</p><h1>Hello, {session.name.split(" ")[0]} 👋</h1>
    <p className="lead">{session.email}{session.phone ? " · " + session.phone : ""}</p>
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 26 }}>
      <Link className="btn" href="/shop">Shop Appliances</Link>
      <Link className="btn btnGhost" href="/wishlist">My Wishlist</Link>
      <Link className="btn btnGhost" href="/track-order">Track an Order</Link>
      <button className="btn btnGhost" onClick={() => { saveSession(null); router.push("/"); }}>Log Out</button>
    </div>
    <h2>My Orders</h2>
    {orders.length === 0 ? <div className="empty"><p>No orders yet on this account/device.</p><Link className="btn" href="/for-sale">See Clearance Deals</Link></div>
      : orders.map((o) => (<div className="cartItem" key={o.number}><div className="grow">
          <strong>{o.number}</strong> <span className="pill">{o.status}</span>
          <p className="muted">{new Date(o.date).toLocaleString("en-GB")} · {o.items.map((i) => i.name + " × " + i.qty).join(", ")}</p></div>
          <strong>{gbp(o.total)}</strong></div>))}
  </div>);
}
