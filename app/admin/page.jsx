"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useStore } from "../../components/StoreProvider";
import { gbp, CATEGORIES, catName } from "../../lib/products";
import { loadOrders, saveOrders, loadMessages, loadOverlay, saveOverlay, loadUsers, loadReviews, deleteReview } from "../../lib/store";
const PASSCODE = "nidrip2026"; // change before go-live; real auth comes with Supabase
const STATUSES = ["Pending confirmation", "Confirmed", "Out for delivery", "Ready for collection", "Delivered", "Completed", "Cancelled"];
export default function Admin() {
  const { products, refreshProducts, showToast } = useStore();
  const [authed, setAuthed] = useState(false); const [code, setCode] = useState(""); const [err, setErr] = useState("");
  const [tab, setTab] = useState("overview"); const [orders, setOrders] = useState([]); const [messages, setMessages] = useState([]); const [users, setUsers] = useState([]); const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState(null);
  useEffect(() => { if (sessionStorage.getItem("nd_admin") === "1") setAuthed(true); }, []);
  useEffect(() => { if (authed) { setOrders(loadOrders()); setMessages(loadMessages()); setUsers(loadUsers()); setReviews(loadReviews()); } }, [authed, tab]);
  if (!authed) return (<div className="wrap page"><h1>Store Admin</h1><p className="lead">Enter the admin passcode to manage orders, products and messages.</p>
    <form className="formCard" onSubmit={(e) => { e.preventDefault(); if (code === PASSCODE) { sessionStorage.setItem("nd_admin", "1"); setAuthed(true); } else setErr("Wrong passcode."); }}>
      <div className="field"><label>Passcode</label><input type="password" value={code} onChange={(e) => setCode(e.target.value)} /></div>
      {err && <p className="err">{err}</p>}<button className="btn btnWide">Unlock</button></form></div>);
  const setStatus = (num, status) => { const next = orders.map((o) => o.number === num ? { ...o, status } : o); setOrders(next); saveOrders(next); showToast(num + " → " + status); };
  const revenue = orders.filter((o) => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0);
  const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const saveProduct = (e) => { e.preventDefault(); const o = loadOverlay();
    const p = { ...form, slug: form.slug || slugify(form.name), price: Number(form.price), stock: Number(form.stock), images: form.image ? [form.image] : (form.images || []), featured: !!form.featured, short: form.short || "", description: form.description || "", specs: form.specs || [] };
    delete p.image;
    if (o.added.some((x) => x.slug === p.slug)) o.added = o.added.map((x) => x.slug === p.slug ? p : x);
    else if (products.some((x) => x.slug === p.slug) && !form.isNew) o.edited[p.slug] = p;
    else o.added = [p, ...o.added];
    saveOverlay(o); refreshProducts(); setForm(null); showToast("Product saved: " + p.name); };
  const deleteProduct = (p) => { if (!confirm("Delete " + p.name + "?")) return; const o = loadOverlay();
    o.added = o.added.filter((x) => x.slug !== p.slug); if (!o.deleted.includes(p.slug)) o.deleted.push(p.slug);
    saveOverlay(o); refreshProducts(); showToast("Deleted " + p.name); };
  const fset = (k) => (e) => setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  return (<div className="wrap page">
    <p className="crumb"><Link href="/">Home</Link> / Admin</p><h1>Store Admin</h1>
    <div className="tabs">{[["overview", "Overview"], ["orders", "Orders (" + orders.length + ")"], ["products", "Products (" + products.length + ")"], ["messages", "Messages (" + messages.length + ")"], ["reviews", "Reviews (" + reviews.length + ")"], ["accounts", "Accounts (" + users.length + ")"]].map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}
      <button onClick={() => { sessionStorage.removeItem("nd_admin"); setAuthed(false); }}>Lock</button></div>

    {tab === "overview" && <div className="grid">
      {[["Orders", orders.length], ["Revenue (excl. cancelled)", gbp(revenue)], ["Products live", products.length], ["Customer messages", messages.length]].map(([l, v]) => (
        <div className="review" key={l}><span className="muted">{l}</span><h2 style={{ margin: "6px 0" }}>{v}</h2></div>))}
      <p className="muted" style={{ gridColumn: "1/-1" }}>Data is stored in this browser (localStorage) for now — connect Supabase (like Evora) so orders/products sync across devices and customers. See README.</p></div>}

    {tab === "orders" && (orders.length === 0 ? <div className="empty"><p>No orders yet. Orders placed at checkout appear here instantly.</p></div> :
      <div className="tableWrap"><table className="adminTable"><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment / Fulfilment</th><th>Status</th></tr></thead>
      <tbody>{orders.map((o) => <tr key={o.number}><td><strong>{o.number}</strong><br /><span className="muted small">{new Date(o.date).toLocaleString("en-GB")}</span></td>
        <td>{o.customer.name}<br />{o.customer.phone}<br /><span className="muted small">{o.customer.email}<br />{o.customer.address} {o.customer.city} {o.customer.postcode}</span></td>
        <td>{o.items.map((i) => <div key={i.slug}>{i.name} × {i.qty}</div>)}</td><td><strong>{gbp(o.total)}</strong></td>
        <td>{o.payment === "bank" ? "Bank transfer" : "Cash/card on " + o.fulfilment}<br /><span className="muted small">{o.fulfilment}</span></td>
        <td><select value={o.status} onChange={(e) => setStatus(o.number, e.target.value)}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></td></tr>)}</tbody></table></div>)}

    {tab === "products" && (<>
      <button className="btn" onClick={() => setForm({ isNew: true, name: "", brand: "", category: "fridges-freezers", price: "", stock: 1, condition: "New", image: "", short: "", description: "", featured: false })}>+ Add</button>
      {form && <form className="formCard wide" style={{ margin: "18px 0" }} onSubmit={saveProduct}><h2 style={{ marginTop: 0 }}>{form.isNew ? "Add Product" : "Edit: " + form.name}</h2>
        <div className="twoCol">
          <div className="field"><label>Name *</label><input required value={form.name} onChange={fset("name")} /></div>
          <div className="field"><label>Brand</label><input value={form.brand} onChange={fset("brand")} /></div>
          <div className="field"><label>Price (£) *</label><input required type="number" step="0.01" min="0" value={form.price} onChange={fset("price")} /></div>
          <div className="field"><label>Stock</label><input type="number" min="0" value={form.stock} onChange={fset("stock")} /></div>
          <div className="field"><label>Category</label><select value={form.category} onChange={fset("category")}>{CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></div>
          <div className="field"><label>Condition</label><input value={form.condition} onChange={fset("condition")} /></div>
        </div>
        <div className="field"><label>Image URL / path (e.g. /images/products/…)</label><input value={form.image ?? (form.images || [])[0] ?? ""} onChange={fset("image")} /></div>
        <div className="field"><label>Short description</label><input value={form.short} onChange={fset("short")} /></div>
        <div className="field"><label>Full description</label><textarea rows="4" value={form.description} onChange={fset("description")} /></div>
        <label style={{ display: "block", marginBottom: 14 }}><input type="checkbox" checked={!!form.featured} onChange={fset("featured")} /> Featured on homepage</label>
        <button className="btn">Save</button>{" "}<button type="button" className="btn btnGhost" onClick={() => setForm(null)}>Cancel</button></form>}
      <div className="tableWrap" style={{ marginTop: 18 }}><table className="adminTable"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
      <tbody>{products.map((p) => <tr key={p.slug}><td><strong>{p.name}</strong><br /><span className="muted small">{p.brand} · /product/{p.slug}</span></td><td>{catName(p.category)}</td><td>{gbp(p.price)}</td><td>{p.stock}</td>
        <td><button className="btn btnGhost btnSmall" onClick={() => setForm({ ...p, image: (p.images || [])[0] || "" })}>Edit</button>{" "}
        <button className="linkBtn" onClick={() => deleteProduct(p)}>Delete</button></td></tr>)}</tbody></table></div></>)}

    {tab === "messages" && (messages.length === 0 ? <div className="empty"><p>No contact-form messages yet.</p></div> :
      messages.map((m, i) => <div className="cartItem" key={i}><div className="grow"><strong>{m.first} {m.last}</strong> <span className="muted small">{new Date(m.date).toLocaleString("en-GB")}</span>
        <p className="muted">{m.email}{m.phone ? " · " + m.phone : ""}</p><p>{m.message}</p></div></div>))}

    {tab === "reviews" && (reviews.length === 0 ? <div className="empty"><p>No product reviews yet. Reviews customers write on product pages appear here.</p></div> :
      <div className="tableWrap"><table className="adminTable"><thead><tr><th>Product</th><th>Review</th><th>Rating</th><th>Date</th><th>Actions</th></tr></thead>
      <tbody>{reviews.map((r) => <tr key={r.id}><td><strong>{(products.find((x) => x.slug === r.slug) || {}).name || r.slug}</strong><br /><span className="muted small">by {r.name}</span></td>
        <td>{r.text}</td><td><span className="starsRow">{[1,2,3,4,5].map((i) => <span key={i} className={i <= r.rating ? "starOn" : "starOff"}>★</span>)}</span></td>
        <td>{new Date(r.date).toLocaleDateString("en-GB")}</td>
        <td><button className="linkBtn" onClick={() => { if (confirm("Delete this review?")) { deleteReview(r.id); setReviews(loadReviews()); showToast("Review deleted"); } }}>Delete</button></td></tr>)}</tbody></table></div>)}

    {tab === "accounts" && (users.length === 0 ? <div className="empty"><p>No registered accounts on this device yet.</p></div> :
      <div className="tableWrap"><table className="adminTable"><thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th></tr></thead>
      <tbody>{users.map((u) => <tr key={u.email}><td>{u.name}</td><td>{u.email}</td><td>{u.phone}</td><td>{new Date(u.joined).toLocaleDateString("en-GB")}</td></tr>)}</tbody></table></div>)}
  </div>);
}
