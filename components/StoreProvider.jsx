"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { BUSINESS, CATEGORIES, gbp, DELIVERY, PRODUCTS } from "../lib/products";
import { loadCart, saveCart, loadWish, saveWish, getProducts } from "../lib/store";
const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export default function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wish, setWish] = useState([]);
  const [products, setProducts] = useState(PRODUCTS);
  const [drawer, setDrawer] = useState(false);
  const [toast, setToast] = useState("");
  const [ready, setReady] = useState(true);
  useEffect(() => { setCart(loadCart()); setWish(loadWish()); setProducts(getProducts()); setReady(true); }, []);
  const refreshProducts = () => setProducts(getProducts());
  const showToast = (m) => { setToast(m); setTimeout(() => setToast(""), 2600); };
  const addToCart = (p, qty = 1, open = true) => {
    setCart((c) => { const ex = c.find((i) => i.slug === p.slug); const next = ex ? c.map((i) => i.slug === p.slug ? { ...i, qty: Math.min(i.qty + qty, p.stock || 99) } : i) : [...c, { slug: p.slug, name: p.name, price: p.price, image: (p.images || [])[0] || "", qty }]; saveCart(next); return next; });
    showToast(p.name + " added to basket"); if (open) setDrawer(true);
  };
  const setQty = (slug, qty) => setCart((c) => { const next = qty <= 0 ? c.filter((i) => i.slug !== slug) : c.map((i) => i.slug === slug ? { ...i, qty } : i); saveCart(next); return next; });
  const clearCart = () => { setCart([]); saveCart([]); };
  const toggleWish = (slug) => setWish((w) => { const next = w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug]; saveWish(next); showToast(w.includes(slug) ? "Removed from wishlist" : "Saved to wishlist"); return next; });
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const value = useMemo(() => ({ cart, wish, products, ready, addToCart, setQty, clearCart, toggleWish, subtotal, count, setDrawer, showToast, refreshProducts }), [cart, wish, products, ready, subtotal, count]);
  return (
    <Ctx.Provider value={value}>
      <Header count={count} wishCount={wish.length} onCart={() => setDrawer(true)} />
      <main>{children}</main>
      <Footer />
      {drawer && (
        <div className="drawerWrap" onClick={() => setDrawer(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()} aria-label="Shopping basket">
            <div className="drawerHead"><h3>Your Basket ({count})</h3><button className="iconBtn" onClick={() => setDrawer(false)} aria-label="Close basket">✕</button></div>
            {cart.length === 0 ? <div className="empty"><p>Your basket is empty.</p><Link className="btn" href="/shop" onClick={() => setDrawer(false)}>Browse appliances</Link></div> : (<>
              <div className="drawerItems">{cart.map((i) => (
                <div className="drawerItem" key={i.slug}>
                  {i.image ? <img src={i.image} alt="" /> : <div className="thumbPh">NI DRIP</div>}
                  <div className="grow"><strong>{i.name}</strong><span>{gbp(i.price)}</span>
                    <div className="qty"><button onClick={() => setQty(i.slug, i.qty - 1)}>−</button><b>{i.qty}</b><button onClick={() => setQty(i.slug, i.qty + 1)}>+</button></div>
                  </div><button className="linkBtn" onClick={() => setQty(i.slug, 0)}>Remove</button>
                </div>))}</div>
              <div className="drawerFoot">
                <p>Subtotal <strong>{gbp(subtotal)}</strong></p>
                <p className="muted">{subtotal >= DELIVERY.freeOver ? "You've unlocked FREE local delivery." : `Add ${gbp(DELIVERY.freeOver - subtotal)} more for free local delivery (otherwise ${gbp(DELIVERY.fee)}). Collection from Belfast is free.`}</p>
                <Link className="btn btnWide" href="/checkout" onClick={() => setDrawer(false)}>Go to checkout</Link>
                <Link className="btn btnGhost btnWide" href="/cart" onClick={() => setDrawer(false)}>View basket</Link>
              </div></>)}
          </aside>
        </div>
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </Ctx.Provider>
  );
}

function Header({ count, wishCount, onCart }) {
  const router = useRouter(); const path = usePathname(); const [q, setQ] = useState(""); const [menu, setMenu] = useState(false);
  const search = (e) => { e.preventDefault(); router.push("/shop?q=" + encodeURIComponent(q.trim())); setMenu(false); };
  const nav = [["Home", "/"], ["Shop", "/shop"], ["Fridges & Freezers", "/shop?cat=fridges-freezers"], ["Dishwashers", "/shop?cat=dishwashers"], ["Ovens", "/shop?cat=ovens"], ["Small Appliances", "/shop?cat=small-appliances"], ["About", "/about"], ["Contact", "/contact"]];
  return (<>
    <div className="ticker">{BUSINESS.ticker}</div>
    <header className="header">
      <div className="wrap headerRow">
        <Link href="/" className="logoLink" aria-label="NI Drip Central home"><img src="/logo.png" alt="NI DRIP CENTRAL Electronics & Appliances" className="logo" /></Link>
        <form className="search" onSubmit={search} role="search">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search fridges, ovens, Beko, Sharp…" aria-label="Search products" />
          <button type="submit">Search</button>
        </form>
        <div className="headerActions">
          <a className="headPhone" href={BUSINESS.phoneHref}><span>Call us</span><strong>{BUSINESS.phoneDisplay}</strong></a>
          <Link href="/account" className="headIcon">Account</Link>
          <Link href="/wishlist" className="headIcon">Wishlist{wishCount ? <em>{wishCount}</em> : null}</Link>
          <button className="headIcon basketBtn" onClick={onCart}>Basket{count ? <em>{count}</em> : null}</button>
          <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
        </div>
      </div>
      <nav className={"nav wrap" + (menu ? " open" : "")}>
        {nav.map(([label, href]) => <Link key={href + label} href={href} className={path === href ? "active" : ""} onClick={() => setMenu(false)}>{label}</Link>)}
        <Link href="/track-order" onClick={() => setMenu(false)}>Track Order</Link>
      </nav>
    </header>
  </>);
}

function Footer() {
  const [email, setEmail] = useState(""); const [done, setDone] = useState(false);
  const sub = (e) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) return; try { const l = JSON.parse(localStorage.getItem("nd_newsletter") || "[]"); if (!l.includes(email)) localStorage.setItem("nd_newsletter", JSON.stringify([...l, email])); } catch {} setDone(true); };
  return (
    <footer className="footer">
      <div className="wrap footGrid">
        <div><img src="/logo.png" alt="NI DRIP CENTRAL" className="footLogo" />
          <p>Belfast's local source for affordable, reliable electronics &amp; appliances — new, graded and refurbished, checked before they leave us.</p>
          <p>{BUSINESS.address}<br /><a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a> · {BUSINESS.mobileDisplay}<br /><a href={"mailto:" + BUSINESS.email}>{BUSINESS.email}</a><br />{BUSINESS.hours}</p></div>
        <div><h4>Shop</h4>{CATEGORIES.map((c) => <Link key={c.slug} href={"/shop?cat=" + c.slug}>{c.name}</Link>)}<Link href="/for-sale">For Sale / Clearance</Link></div>
        <div><h4>Help</h4><Link href="/contact">Contact Us</Link><Link href="/faqs">FAQs</Link><Link href="/track-order">Track Your Order</Link><Link href="/shipping-policy">Shipping Policy</Link><Link href="/refund-returns">Refund &amp; Returns</Link></div>
        <div><h4>Company</h4><Link href="/about">About Us</Link><Link href="/company-details">Company Details</Link><Link href="/affiliate">Affiliate / Ambassador</Link><Link href="/terms">Terms &amp; Conditions of Sale</Link><Link href="/privacy-policy">Privacy Policy</Link>
          <h4 style={{ marginTop: 18 }}>Deals by email</h4>
          {done ? <p className="ok">Thanks — you're on the list.</p> : <form className="newsForm" onSubmit={sub}><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-label="Email for deals" /><button>Join</button></form>}
        </div>
      </div>
      <div className="wrap footBase"><span>© {new Date().getFullYear()} {BUSINESS.legal} · Company No. {BUSINESS.companyNo}</span><span>Prices in GBP. Warranty included on select products.</span></div>
    </footer>
  );
}

export function ProductCard({ p }) {
  const { addToCart, wish, toggleWish } = useStore();
  const img = (p.images || [])[0];
  return (
    <article className="card">
      <Link href={"/product/" + p.slug} className="cardImg">
        {img ? <img src={img} alt={p.name} loading="lazy" /> : <div className="imgPh"><strong>NI DRIP</strong><span>Photo coming soon — call {BUSINESS.phoneDisplay}</span></div>}
        {p.stock <= 3 && p.stock > 0 && <span className="badge badgeLow">Only {p.stock} left</span>}
        {p.stock <= 0 && <span className="badge">Out of stock</span>}
      </Link>
      <button className={"heart" + (wish.includes(p.slug) ? " on" : "")} onClick={() => toggleWish(p.slug)} aria-label="Save to wishlist">♥</button>
      <div className="cardBody">
        <span className="brand">{p.brand}</span>
        <Link href={"/product/" + p.slug}><h3>{p.name}</h3></Link>
        <p className="muted small">{p.short}</p>
        <div className="priceRow"><strong className="price">{gbp(p.price)}</strong><span className={p.stock > 0 ? "stockOk" : "stockNo"}>{p.stock > 0 ? "In stock" : "Out of stock"}</span></div>
        <button className="btn btnWide" disabled={p.stock <= 0} onClick={() => addToCart(p)}>Add to Basket</button>
      </div>
    </article>
  );
}
export function ContentPage({ title, intro, sections }) {
  return (<div className="wrap page"><p className="crumb"><Link href="/">Home</Link> / {title}</p><h1>{title}</h1>{intro && <p className="lead">{intro}</p>}
    <div className="prose">{sections.map((s, i) => <section key={i}>{s.h && <h2>{s.h}</h2>}{(s.p || []).map((t, j) => <p key={j}>{t}</p>)}{s.list && <ul>{s.list.map((t, j) => <li key={j}>{t}</li>)}</ul>}</section>)}</div></div>);
}
