"use client";
import { useState } from "react";
import Link from "next/link";
import { useStore, ProductCard } from "../../../components/StoreProvider";
import { gbp, catName, BUSINESS, DELIVERY } from "../../../lib/products";
export default function ProductPage({ params }) {
  const { products, addToCart, wish, toggleWish, ready } = useStore();
  const [qty, setQty] = useState(1); const [imgIdx, setImgIdx] = useState(0);
  const p = products.find((x) => x.slug === params.slug);
  if (!ready) return <div className="wrap page"><p>Loading product…</p></div>;
  if (!p) return (<div className="wrap page"><h1>Product not found</h1><p className="lead">This item may have sold out or moved. Browse the shop for current stock.</p><Link className="btn" href="/shop">Shop</Link></div>);
  const related = products.filter((x) => x.slug !== p.slug && x.category === p.category).concat(products.filter((x) => x.slug !== p.slug && x.category !== p.category)).slice(0, 4);
  const imgs = p.images || [];
  return (<div className="wrap page">
    <p className="crumb"><Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / <Link href={"/shop?cat=" + p.category}>{catName(p.category)}</Link> / {p.name}</p>
    <div className="prodGrid">
      <div>
        <div className="galleryMain">{imgs[imgIdx] ? <img src={imgs[imgIdx]} alt={p.name} /> : <div className="imgPh"><strong>NI DRIP</strong><span>Photo coming soon — call {BUSINESS.phoneDisplay} and we'll send you real photos of this item.</span></div>}</div>
        {imgs.length > 1 && <div className="thumbs">{imgs.map((src, i) => <button key={src + i} className={i === imgIdx ? "on" : ""} onClick={() => setImgIdx(i)}><img src={src} alt="" /></button>)}</div>}
      </div>
      <div className="buyBox">
        <span className="brand">{p.brand} · {catName(p.category)}</span>
        <h1 style={{ fontSize: "2rem" }}>{p.name}</h1>
        <p><span className="stars">★★★★★</span> <span className="muted">Trusted local store — see customer reviews</span></p>
        <div className="bigPrice">{gbp(p.price)}</div>
        <p className={p.stock > 0 ? "stockOk" : "stockNo"}>{p.stock > 0 ? (p.stock <= 3 ? `In stock — only ${p.stock} left` : "In stock") : "Out of stock"}</p>
        <p><strong>Condition:</strong> {p.condition}</p>
        <p className="muted">{p.short}</p>
        <div className="buyRow">
          <span className="qty"><button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button><b>{qty}</b><button onClick={() => setQty(Math.min(p.stock || 99, qty + 1))} aria-label="Increase quantity">+</button></span>
          <button className="btn" disabled={p.stock <= 0} onClick={() => addToCart(p, qty)}>Add — {gbp(p.price * qty)}</button>
          <button className="btn btnGhost" onClick={() => toggleWish(p.slug)}>{wish.includes(p.slug) ? "Saved" : "Save"}</button>
        </div>
        <p className="muted small">Free local delivery on orders over {gbp(DELIVERY.freeOver)} (otherwise {gbp(DELIVERY.fee)}). Free collection from {BUSINESS.address}. We call to confirm every order before delivery.</p>
        <div className="perks">
          <div className="perk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18.5" r="1.8" /><circle cx="17.5" cy="18.5" r="1.8" /></svg>Fast delivery</div>
          <div className="perk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z" /><path d="M9 12l2 2 4-4.5" /></svg>Warranty*</div>
          <div className="perk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 14L4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></svg>14-day returns</div>
        </div>
        <h2>About this product</h2><p style={{ lineHeight: 1.65 }}>{p.description}</p>
        {p.specs && <><h2>Specification</h2><table className="specTable"><tbody>{p.specs.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody></table></>}
        <p style={{ marginTop: 18 }}>Questions about this item? Call <a href={BUSINESS.phoneHref} style={{ color: "#15803d", fontWeight: 800 }}>{BUSINESS.phoneDisplay}</a> ({BUSINESS.hours}).</p>
      </div>
    </div>
    <section className="section" style={{ paddingLeft: 0, paddingRight: 0 }}>
      <div className="sectionHead"><h2>You May Also Like</h2><Link href="/shop">Shop all →</Link></div>
      <div className="grid">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div>
    </section>
  </div>);
}
