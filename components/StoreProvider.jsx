"use client";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { BUSINESS, CATEGORIES, gbp, DELIVERY, PRODUCTS, REVIEWS, catName } from "../lib/products";
import { loadCart, saveCart, loadWish, saveWish, getProducts } from "../lib/store";
const Ctx = createContext(null);
const I = {
  search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.8-3.8" /></svg>,
  user: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5" /></svg>,
  heart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 6.9 5.6 5 8 5c1.7 0 3.2.9 4 2.2C12.8 5.9 14.3 5 16 5c2.4 0 4.5 1.9 4.5 4.6 0 3.7-3.5 6.9-8.5 10.9z" /></svg>,
  basket: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9h16l-1.4 10.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8z" /><path d="M8 9l3.2-5.5a1.4 1.4 0 0 1 2.4 0L17 9" /></svg>,
  home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11.5 12 4l8 7.5" /><path d="M6.5 9.5V20h11V9.5" /><path d="M9.5 20v-5h5v5" /></svg>,
  shop: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10v10h16V10" /><path d="M3.5 6.5 5 3.5h14l1.5 3a3.2 3.2 0 0 1-3 4.2c-.9 0-1.7-.4-2.3-1a3.4 3.4 0 0 1-6.4 0c-.6.6-1.4 1-2.3 1a3.2 3.2 0 0 1-3-4.2z" /><path d="M9.5 20v-5.5h5V20" /></svg>,
  menu: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>,
  close: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>,
};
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
      <Header count={count} wishCount={wish.length} onCart={() => setDrawer(true)} products={products} />
      <main>{children}</main>
      <Footer />
      <BottomNav count={count} wishCount={wish.length} onCart={() => setDrawer(true)} />
      {drawer && (
        <div className="drawerWrap" onClick={() => setDrawer(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()} aria-label="Shopping basket">
            <div className="drawerHead"><h3>Your Basket ({count})</h3><button className="iconBtn" onClick={() => setDrawer(false)} aria-label="Close basket">{I.close}</button></div>
            {cart.length === 0 ? <div className="empty"><p>Your basket is empty.</p><Link className="btn" href="/shop" onClick={() => setDrawer(false)}>Shop</Link></div> : (<>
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
                <Link className="btn btnWide" href="/checkout" onClick={() => setDrawer(false)}>Checkout</Link>
                <Link className="btn btnGhost btnWide" href="/cart" onClick={() => setDrawer(false)}>Basket</Link>
              </div></>)}
          </aside>
        </div>
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </Ctx.Provider>
  );
}

function Highlight({ text, term }) {
  const i = text.toLowerCase().indexOf(term);
  if (i < 0 || !term) return text;
  return <>{text.slice(0, i)}<mark>{text.slice(i, i + term.length)}</mark>{text.slice(i + term.length)}</>;
}

function Header({ count, wishCount, onCart, products = PRODUCTS }) {
  const router = useRouter(); const path = usePathname(); const [q, setQ] = useState(""); const [menu, setMenu] = useState(false); const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); const [active, setActive] = useState(-1);
  const searchRef = useRef(null); const listRef = useRef(null);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 8); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => {
    const close = (e) => { if (searchRef.current && !searchRef.current.contains(e.target)) { setOpen(false); setActive(-1); } };
    document.addEventListener("mousedown", close); document.addEventListener("touchstart", close, { passive: true });
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("touchstart", close); };
  }, []);
  useEffect(() => { setOpen(false); setActive(-1); }, [path]);
  const term = q.trim().toLowerCase();
  const results = useMemo(() => {
    if (term.length < 3) return [];
    const score = (p) => {
      const name = p.name.toLowerCase(), brand = (p.brand || "").toLowerCase(), cat = catName(p.category).toLowerCase();
      if (name.startsWith(term)) return 0;
      if (brand.startsWith(term)) return 1;
      if (name.includes(term)) return 2;
      if (brand.includes(term)) return 3;
      return 4;
    };
    return products
      .filter((p) => p.stock > 0 && (p.name + " " + (p.brand || "") + " " + catName(p.category)).toLowerCase().includes(term))
      .sort((a, b) => score(a) - score(b) || a.name.localeCompare(b.name))
      .slice(0, 6);
  }, [products, term]);
  const showDrop = open && term.length >= 3;
  const goProduct = (p) => { setOpen(false); setActive(-1); setQ(""); setMenu(false); router.push("/product/" + p.slug); };
  const search = (e) => { e.preventDefault(); setOpen(false); setActive(-1); router.push("/shop?q=" + encodeURIComponent(q.trim())); setMenu(false); };
  const onKey = (e) => {
    if (e.key === "Escape") { setOpen(false); setActive(-1); return; }
    if (!showDrop || results.length === 0) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = e.key === "ArrowDown" ? Math.min(active + 1, results.length - 1) : Math.max(active - 1, 0);
      setActive(next);
      requestAnimationFrame(() => { const el = listRef.current && listRef.current.children[next]; if (el) el.scrollIntoView({ block: "nearest" }); });
    } else if (e.key === "Enter" && active >= 0 && results[active]) {
      e.preventDefault(); goProduct(results[active]);
    }
  };
  const nav = [["Home", "/"], ["Shop", "/shop"], ["Fridges", "/shop?cat=fridges-freezers"], ["Dishwashers", "/shop?cat=dishwashers"], ["Ovens", "/shop?cat=ovens"], ["Small", "/shop?cat=small-appliances"], ["About", "/about"], ["Contact", "/contact"]];
  return (<>
    <div className="ticker">{BUSINESS.ticker}</div>
    <header className={"header" + (scrolled ? " scrolled" : "")}>
      <div className="wrap headerRow">
        <Link href="/" className="logoLink" aria-label="NI Drip Central home"><img src="/logo.png" alt="NI DRIP CENTRAL Electronics & Appliances" className="logo" /></Link>
        <div className="searchWrap" ref={searchRef}>
          <form className="search" onSubmit={search} role="search">
            <input value={q}
              onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(-1); }}
              onFocus={() => { if (q.trim().length >= 3) setOpen(true); }}
              onKeyDown={onKey}
              placeholder="Search fridges, ovens, Beko, Sharp…" aria-label="Search products"
              role="combobox" aria-expanded={showDrop} aria-controls="search-suggestions" aria-autocomplete="list"
              aria-activedescendant={active >= 0 && results[active] ? "search-opt-" + results[active].slug : undefined} />
            <button type="submit" aria-label="Search">{I.search}<span>Search</span></button>
          </form>
          {showDrop && (
            <div className="searchDrop" id="search-suggestions" role="listbox" aria-label="Product suggestions">
              {results.length === 0
                ? <p className="searchNone">No products found</p>
                : <div className="searchList" ref={listRef}>{results.map((p, i) => (
                  <Link key={p.slug} id={"search-opt-" + p.slug} href={"/product/" + p.slug} role="option" aria-selected={i === active}
                    className={"searchItem" + (i === active ? " active" : "")}
                    onMouseEnter={() => setActive(i)}
                    onClick={(e) => { e.preventDefault(); goProduct(p); }}>
                    {(p.images || [])[0] ? <img src={p.images[0]} alt="" /> : <span className="searchThumbPh">NI DRIP</span>}
                    <span className="searchMeta">
                      <strong><Highlight text={p.name} term={term} /></strong>
                      <small>{p.brand} · {catName(p.category)}</small>
                    </span>
                    <span className="searchPrice">{gbp(p.price)}</span>
                  </Link>))}</div>}
            </div>
          )}
        </div>
        <div className="headerActions">
          <a className="headPhone" href={BUSINESS.phoneHref}><span>Call us</span><strong>{BUSINESS.phoneDisplay}</strong></a>
          <Link href="/account" className="headIcon" aria-label="Account">{I.user}<span>Account</span></Link>
          <Link href="/wishlist" className="headIcon" aria-label="Wishlist">{I.heart}<span>Saved</span>{wishCount ? <em>{wishCount}</em> : null}</Link>
          <button className="headIcon basketBtn" onClick={onCart} aria-label="Basket">{I.basket}<span>Basket</span>{count ? <em>{count}</em> : null}</button>
          <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>{menu ? I.close : I.menu}</button>
        </div>
      </div>
      <nav className={"nav wrap" + (menu ? " open" : "")}>
        {nav.map(([label, href]) => <Link key={href + label} href={href} className={path === href ? "active" : ""} onClick={() => setMenu(false)}>{label}</Link>)}
        <Link href="/track-order" onClick={() => setMenu(false)}>Track</Link>
      </nav>
    </header>
  </>);
}

function BottomNav({ count, wishCount, onCart }) {
  const path = usePathname() || "/";
  const items = [
    { label: "Home", href: "/", icon: I.home, active: path === "/" },
    { label: "Shop", href: "/shop", icon: I.shop, active: path.startsWith("/shop") || path.startsWith("/product/") || path === "/for-sale" },
    { label: "Saved", href: "/wishlist", icon: I.heart, badge: wishCount, active: path === "/wishlist" },
    { label: "Account", href: "/account", icon: I.user, active: ["/account", "/login", "/register"].includes(path) },
  ];
  return (
    <nav className="bottomNav" aria-label="Mobile navigation">
      {items.map((it) => (
        <Link key={it.label} href={it.href} className={"bottomNavItem" + (it.active ? " active" : "")} aria-current={it.active ? "page" : undefined}>
          <span className="bottomNavIcon">{it.icon}{it.badge ? <em>{it.badge}</em> : null}</span>
          <span>{it.label}</span>
        </Link>
      ))}
      <button type="button" className={"bottomNavItem" + (path === "/cart" || path === "/checkout" ? " active" : "")} onClick={onCart} aria-label="Basket">
        <span className="bottomNavIcon">{I.basket}{count ? <em>{count}</em> : null}</span>
        <span>Basket</span>
      </button>
    </nav>
  );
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
        <div><h4>Shop</h4>{CATEGORIES.map((c) => <Link key={c.slug} href={"/shop?cat=" + c.slug}>{c.name}</Link>)}<Link href="/for-sale">Clearance</Link></div>
        <div><h4>Help</h4><Link href="/contact">Contact</Link><Link href="/faqs">FAQs</Link><Link href="/track-order">Track</Link><Link href="/shipping-policy">Shipping</Link><Link href="/refund-returns">Returns</Link></div>
        <div><h4>Company</h4><Link href="/about">About</Link><Link href="/company-details">Details</Link><Link href="/affiliate">Affiliate</Link><Link href="/terms">Terms</Link><Link href="/privacy-policy">Privacy</Link>
          <h4 style={{ marginTop: 18 }}>Deals by email</h4>
          {done ? <p className="ok">Thanks — you're on the list.</p> : <form className="newsForm" onSubmit={sub}><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-label="Email for deals" /><button>Join</button></form>}
        </div>
      </div>
      <div className="wrap footBase"><span>© {new Date().getFullYear()} {BUSINESS.legal} · Company No. {BUSINESS.companyNo}</span><span>Prices in GBP. Warranty included on select products.</span></div>
    </footer>
  );
}

export function ProductCard({ p, deal }) {
  const { addToCart, wish, toggleWish } = useStore();
  const img = (p.images || [])[0];
  return (
    <article className="card">
      <Link href={"/product/" + p.slug} className="cardImg">
        {img ? <img src={img} alt={p.name} loading="lazy" /> : <div className="imgPh"><strong>NI DRIP</strong><span>Photo coming soon — call {BUSINESS.phoneDisplay}</span></div>}
        {deal && p.stock > 0 && <span className="badge badgeDeal">Deal</span>}
        {!deal && p.stock <= 3 && p.stock > 0 && <span className="badge badgeLow">Only {p.stock} left</span>}
        {p.stock <= 0 && <span className="badge">Out of stock</span>}
      </Link>
      <button className={"heart" + (wish.includes(p.slug) ? " on" : "")} onClick={() => toggleWish(p.slug)} aria-label="Save to wishlist">{I.heart}</button>
      <div className="cardBody">
        <span className="brand">{p.brand}</span>
        <Link href={"/product/" + p.slug}><h3>{p.name}</h3></Link>
        <p className="muted small">{p.short}</p>
        <div className="priceRow"><strong className="price">{gbp(p.price)}</strong><span className={p.stock > 0 ? "stockOk" : "stockNo"}>{p.stock > 0 ? "In stock" : "Out of stock"}</span></div>
        <button className="btn btnWide" disabled={p.stock <= 0} onClick={() => addToCart(p)}>{I.basket} Add</button>
      </div>
    </article>
  );
}
export function ReviewsCarousel() {
  const [idx, setIdx] = useState(0);
  const [perView, setPerView] = useState(3);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const maxIdx = Math.max(0, REVIEWS.length - perView);
  useEffect(() => {
    const calc = () => setPerView(window.innerWidth <= 640 ? 1 : window.innerWidth <= 1024 ? 2 : 3);
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);
  useEffect(() => { setIdx((i) => Math.min(i, maxIdx)); }, [maxIdx]);
  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => setIdx((i) => (i >= maxIdx ? 0 : i + 1)), 4000);
    return () => clearInterval(t);
  }, [paused, maxIdx, idx]);
  const go = (n) => setIdx(n < 0 ? maxIdx : n > maxIdx ? 0 : n);
  return (
    <div
      className="reviewsCarousel"
      aria-roledescription="carousel"
      aria-label="Customer reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; setPaused(true); }}
      onTouchEnd={(e) => {
        if (touchX.current != null) {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 45) go(idx + (dx < 0 ? 1 : -1));
        }
        touchX.current = null;
        setPaused(false);
      }}
    >
      <div className="reviewsViewport">
        <div className="reviewsTrack" style={{ transform: `translateX(-${(idx * 100) / perView}%)` }}>
          {REVIEWS.map((r) => (
            <div className="reviewSlide" key={r.name} style={{ flexBasis: `${100 / perView}%` }}>
              <div className="review"><span className="stars">★★★★★</span><p>“{r.text}”</p><b>— {r.name}</b></div>
            </div>
          ))}
        </div>
      </div>
      <div className="reviewsControls">
        <button className="reviewsArrow" onClick={() => go(idx - 1)} aria-label="Previous reviews">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <div className="reviewsDots">
          {Array.from({ length: maxIdx + 1 }).map((_, i) => (
            <button key={i} className={i === idx ? "on" : ""} onClick={() => go(i)} aria-label={"Reviews " + (i + 1)} />
          ))}
        </div>
        <button className="reviewsArrow" onClick={() => go(idx + 1)} aria-label="Next reviews">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
}
export function ContentPage({ title, intro, sections }) {
  return (<div className="wrap page"><p className="crumb"><Link href="/">Home</Link> / {title}</p><h1>{title}</h1>{intro && <p className="lead">{intro}</p>}
    <div className="prose">{sections.map((s, i) => <section key={i}>{s.h && <h2>{s.h}</h2>}{(s.p || []).map((t, j) => <p key={j}>{t}</p>)}{s.list && <ul>{s.list.map((t, j) => <li key={j}>{t}</li>)}</ul>}</section>)}</div></div>);
}
