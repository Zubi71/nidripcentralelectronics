"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore, ProductCard } from "../../../components/StoreProvider";
import { gbp, catName, BUSINESS, DELIVERY } from "../../../lib/products";
import { reviewsFor, addReview, loadSession } from "../../../lib/store";

const Stars = ({ value, size }) => (
  <span className="starsRow" style={size ? { fontSize: size } : undefined} aria-label={value + " out of 5 stars"}>
    {[1, 2, 3, 4, 5].map((i) => <span key={i} className={i <= Math.round(value) ? "starOn" : "starOff"}>★</span>)}
  </span>
);

export default function ProductPage({ params }) {
  const { products, addToCart, wish, toggleWish, ready, showToast } = useStore();
  const router = useRouter();
  const [qty, setQty] = useState(1); const [imgIdx, setImgIdx] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ name: "", rating: 0, text: "" });
  const [hover, setHover] = useState(0); const [err, setErr] = useState(""); const [sent, setSent] = useState(false);
  const p = products.find((x) => x.slug === params.slug);
  useEffect(() => { if (p) { setReviews(reviewsFor(p.slug)); const s = loadSession(); if (s?.name) setForm((f) => ({ ...f, name: f.name || s.name })); } }, [p?.slug]);
  if (!ready) return <div className="wrap page"><p>Loading product…</p></div>;
  if (!p) return (<div className="wrap page"><h1>Product not found</h1><p className="lead">This item may have sold out or moved. Browse the shop for current stock.</p><Link className="btn" href="/shop">Shop</Link></div>);
  const related = products.filter((x) => x.slug !== p.slug && x.category === p.category).concat(products.filter((x) => x.slug !== p.slug && x.category !== p.category)).slice(0, 4);
  const imgs = p.images || [];
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const buyNow = () => { addToCart(p, qty, false); router.push("/checkout"); };
  const submitReview = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setErr("Please add your name.");
    if (!form.rating) return setErr("Please tap the stars to rate this product.");
    if (form.text.trim().length < 4) return setErr("Please write a few words about this product.");
    addReview({ slug: p.slug, name: form.name, rating: form.rating, text: form.text });
    setReviews(reviewsFor(p.slug)); setForm({ name: form.name, rating: 0, text: "" }); setErr(""); setSent(true);
    showToast("Thanks — your review is live");
  };
  return (<div className="wrap page">
    <p className="crumb"><Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / <Link href={"/shop?cat=" + p.category}>{catName(p.category)}</Link> / {p.name}</p>
    <div className="prodGrid">
      <div className="galleryCol">
        <div className="galleryMain">{imgs[imgIdx] ? <img src={imgs[imgIdx]} alt={p.name} /> : <div className="imgPh"><strong>NI DRIP</strong><span>Photo coming soon — call {BUSINESS.phoneDisplay} and we'll send you real photos of this item.</span></div>}</div>
        {imgs.length > 1 && <div className="thumbs">{imgs.map((src, i) => <button key={src + i} className={i === imgIdx ? "on" : ""} onClick={() => setImgIdx(i)} aria-label={"Photo " + (i + 1)}><img src={src} alt="" /></button>)}</div>}
      </div>
      <div className="prodInfo">
        <div className="buyBox">
          <span className="brand">{p.brand} · {catName(p.category)}</span>
          <h1 className="prodTitle">{p.name}</h1>
          {reviews.length > 0
            ? <p className="ratingLine"><Stars value={avg} /> <strong>{avg.toFixed(1)}</strong> <a href="#reviews">({reviews.length} review{reviews.length === 1 ? "" : "s"})</a></p>
            : <p className="ratingLine"><Stars value={0} /> <span className="muted">No reviews yet —</span> <a href="#reviews">be the first</a></p>}
          <div className="bigPrice">{gbp(p.price)}</div>
          <p className={p.stock > 0 ? "stockOk" : "stockNo"}>{p.stock > 0 ? (p.stock <= 3 ? `In stock — only ${p.stock} left` : "In stock") : "Out of stock"}</p>
          <p><strong>Condition:</strong> {p.condition}</p>
          <p className="muted">{p.short}</p>
          <div className="buyRow">
            <span className="qty"><button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button><b>{qty}</b><button onClick={() => setQty(Math.min(p.stock || 99, qty + 1))} aria-label="Increase quantity">+</button></span>
            <button className="btn btnBuy" disabled={p.stock <= 0} onClick={buyNow}>Buy Now</button>
          </div>
          <div className="buyRow2">
            <button className="btn btnGhost" disabled={p.stock <= 0} onClick={() => addToCart(p, qty)}>Add</button>
            <button className="btn btnGhost" onClick={() => toggleWish(p.slug)}>{wish.includes(p.slug) ? "Saved" : "Save"}</button>
          </div>
          <p className="muted small">Free local delivery on orders over {gbp(DELIVERY.freeOver)} (otherwise {gbp(DELIVERY.fee)}). Free collection from {BUSINESS.address}. We call to confirm every order before delivery.</p>
          <div className="perks">
            <div className="perk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18.5" r="1.8" /><circle cx="17.5" cy="18.5" r="1.8" /></svg>Fast delivery</div>
            <div className="perk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z" /><path d="M9 12l2 2 4-4.5" /></svg>Warranty*</div>
            <div className="perk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 14L4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></svg>14-day returns</div>
          </div>
        </div>
        <div className="buyBox">
          <h2 className="boxTitle">About this product</h2>
          <p style={{ lineHeight: 1.65, margin: 0 }}>{p.description}</p>
          {p.specs && <><h2 className="boxTitle" style={{ marginTop: 26 }}>Specification</h2><table className="specTable"><tbody>{p.specs.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody></table></>}
          <p style={{ marginTop: 18, marginBottom: 0 }}>Questions about this item? Call <a href={BUSINESS.phoneHref} style={{ color: "#15803d", fontWeight: 800 }}>{BUSINESS.phoneDisplay}</a> ({BUSINESS.hours}).</p>
        </div>
        <div className="buyBox" id="reviews">
          <h2 className="boxTitle">Customer Reviews{reviews.length > 0 && <> · <Stars value={avg} size="1rem" /> {avg.toFixed(1)} ({reviews.length})</>}</h2>
          {reviews.length === 0
            ? <p className="muted">No reviews yet for this product — bought one from us? Be the first to review it below.</p>
            : <div className="reviewList">{reviews.map((r) => (
              <article className="prodReview" key={r.id}>
                <div className="prodReviewHead"><span className="avatar" aria-hidden="true">{(r.name || "?").trim().charAt(0).toUpperCase()}</span>
                  <div><strong>{r.name}</strong><span className="muted small">{new Date(r.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span></div>
                  <Stars value={r.rating} size=".95rem" /></div>
                <p>{r.text}</p>
              </article>))}</div>}
          <h3 className="boxTitle" style={{ fontSize: "1.1rem", marginTop: 28 }}>Write a Review</h3>
          {sent && <p className="ok">Thanks — your review has been added above.</p>}
          <form onSubmit={submitReview} noValidate>
            <div className="field"><label>Your name *</label><input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Sarah M" /></div>
            <div className="field"><label>Your rating *</label>
              <div className="starPick" role="radiogroup" aria-label="Star rating">
                {[1, 2, 3, 4, 5].map((i) => (
                  <button type="button" key={i} role="radio" aria-checked={form.rating === i} aria-label={i + " star" + (i === 1 ? "" : "s")}
                    className={(hover || form.rating) >= i ? "on" : ""}
                    onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(0)}
                    onFocus={() => setHover(i)} onBlur={() => setHover(0)}
                    onClick={() => setForm((f) => ({ ...f, rating: i }))}>★</button>))}
                <span className="muted small">{["", "Poor", "Fair", "Good", "Very good", "Excellent"][(hover || form.rating)] || "Tap to rate"}</span>
              </div></div>
            <div className="field"><label>Your review *</label><textarea rows="4" value={form.text} onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))} placeholder="How is it working for you? Delivery, condition, value…" /></div>
            {err && <p className="err">{err}</p>}
            <button className="btn">Post Review</button>
          </form>
        </div>
      </div>
    </div>
    <section className="section" style={{ paddingLeft: 0, paddingRight: 0 }}>
      <div className="sectionHead"><h2>You May Also Like</h2><Link href="/shop">Shop all →</Link></div>
      <div className="grid">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div>
    </section>
  </div>);
}
