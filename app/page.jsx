"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useStore, ProductCard } from "../components/StoreProvider";
import { CATEGORIES, BRANDS, REVIEWS, BUSINESS, DELIVERY, gbp } from "../lib/products";

const SLIDES = [
  {
    img: "/images/hero-appliances.png",
    alt: "Electronics and appliances at NI Drip Central Belfast",
    eyebrow: "Belfast · Northern Ireland",
    title: <>Big-brand appliances.<br /><span className="grad">Honest local prices.</span></>,
    text: "Fridges, freezers, dishwashers, ovens, TVs and more — checked before they leave us, delivered fast across Belfast.",
    href: "/shop",
  },
  {
    img: "/images/products/grundig-american-fridge-freezer.jpg",
    alt: "Grundig American style fridge freezer",
    eyebrow: "Fridges & Freezers",
    title: <>More space.<br /><span className="grad">Fresher food.</span></>,
    text: "American style, fridge freezers and undercounter models from Beko, Grundig and Hotpoint — in stock now.",
    href: "/shop?cat=fridges-freezers",
  },
  {
    img: "/images/products/hoover-oven-1.jpg",
    alt: "Hoover built-in single oven",
    eyebrow: "Ovens",
    title: <>Cook bigger.<br /><span className="grad">Spend less.</span></>,
    text: "Built-in fan ovens with grill from Hoover and Indesit, ready for family meals and baking.",
    href: "/shop?cat=ovens",
  },
  {
    img: "/images/appliances-collage.png",
    alt: "Appliances and electronics deals at NI Drip Central",
    eyebrow: "Clearance Deals",
    title: <>Clearance deals.<br /><span className="grad">While stock lasts.</span></>,
    text: `Limited-time reductions across the store, including clearance items from just ${gbp(10.65)}. When they're gone, they're gone.`,
    href: "/for-sale",
  },
];

const svg = (paths) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths}</svg>
);
const CAT_ICONS = {
  "fridges-freezers": svg(<><rect x="6" y="2.5" width="12" height="19" rx="2" /><path d="M6 9.5h12M9 5.5v1.6M9 12.5v2.4" /></>),
  dishwashers: svg(<><rect x="4" y="2.5" width="16" height="19" rx="2" /><path d="M4 7h16M7.5 4.8h.01M11 4.8h.01M8 17.5c1.6-1.4 6.4-1.4 8 0M9 13.5c1.2-1 4.8-1 6 0" /></>),
  ovens: svg(<><rect x="3.5" y="3" width="17" height="18" rx="2" /><path d="M3.5 8h17M7 5.5h.01M10.5 5.5h.01M7 18v-5.5a5 5 0 0 1 10 0V18" /></>),
  "small-appliances": svg(<><path d="M5 10h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z" /><path d="M16 11h1.5a3.5 3.5 0 0 1 0 7H16M8.5 6.5c0-1.2 1-1.4 1-2.6M12.5 6.5c0-1.2 1-1.4 1-2.6" /></>),
  "tvs-entertainment": svg(<><rect x="3" y="5" width="18" height="12.5" rx="2" /><path d="M9 21h6M12 17.5V21" /></>),
};
const TRUST = [
  [svg(<><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18.5" r="1.8" /><circle cx="17.5" cy="18.5" r="1.8" /></>), "Fast Delivery", "Across Belfast, NI & parts of Ireland"],
  [svg(<><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z" /><path d="M9 12l2 2 4-4.5" /></>), "Warranty Included", "On select products — just ask us"],
  [<span className="poundIc" key="pound">£</span>, "Honest Pricing", "Clear GBP prices, no surprises"],
  [svg(<><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z" /></>), "Friendly Service", "Real local people, quick answers"],
];

function HeroCarousel() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const go = useCallback((n) => setIdx(((n % SLIDES.length) + SLIDES.length) % SLIDES.length), []);
  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, [paused, idx]);
  const s = SLIDES[idx];
  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Featured appliances"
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
      <div className="heroSlides">
        {SLIDES.map((slide, i) => (
          <div key={slide.img} className={"heroSlide" + (i === idx ? " on" : "")} aria-hidden={i !== idx}>
            <img src={slide.img} alt={i === idx ? slide.alt : ""} loading={i === 0 ? "eager" : "lazy"} />
          </div>
        ))}
      </div>
      <div className="heroOverlay" />
      <div className="wrap heroInner">
        <div className="heroCopy">
          <span className="eyebrow">{s.eyebrow}</span>
          <h1>{s.title}</h1>
          <p>{s.text}</p>
          <div className="heroCtas">
            <Link className="btn" href={s.href}>Shop</Link>
            <Link className="btn btnLight" href="/for-sale">Deals</Link>
          </div>
          <div className="heroStats">
            <div><b><span className="stars">★★★★★</span></b><span>Loved by local customers</span></div>
            <div><b>7 days</b><span>Open 09:00–17:00 daily</span></div>
            <div><b>Free</b><span>Delivery over {gbp(DELIVERY.freeOver)}</span></div>
          </div>
        </div>
      </div>
      <button className="heroArrow prev" onClick={() => go(idx - 1)} aria-label="Previous slide">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button className="heroArrow next" onClick={() => go(idx + 1)} aria-label="Next slide">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
      </button>
      <div className="heroDots">
        {SLIDES.map((slide, i) => (
          <button key={slide.img} className={i === idx ? "on" : ""} onClick={() => go(i)} aria-label={"Slide " + (i + 1)} />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const { products } = useStore();
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const deals = [...products].sort((a, b) => a.price - b.price).slice(0, 4);
  return (<>
    <HeroCarousel />
    <section className="trustBar"><div className="wrap trustGrid">
      {TRUST.map(([ic, t, s]) => (
        <div className="trust" key={t}><span className="ic">{ic}</span><div><b>{t}</b><span>{s}</span></div></div>))}
    </div></section>

    <section className="wrap section">
      <div className="sectionHead"><div><span className="eyebrow">Categories</span><h2>Shop by Category</h2></div><Link href="/shop">View all →</Link></div>
      <div className="catGrid">{CATEGORIES.map((c) => (
        <Link key={c.slug} href={"/shop?cat=" + c.slug} className="catTile"><span className="ic">{CAT_ICONS[c.slug]}</span><b>{c.name}</b><span>{c.blurb}</span></Link>))}
      </div>
    </section>

    <section className="wrap section">
      <div className="sectionHead"><div><span className="eyebrow">Featured</span><h2>Featured Appliances</h2></div><Link href="/shop">Shop all →</Link></div>
      <div className="grid">{featured.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </section>

    <div className="wrap"><div className="dealBanner">
      <div><span className="eyebrow">Limited Time</span><h2>Stock reductions — on now</h2><p>Offers across the store, including clearance TVs and small appliances from just {gbp(10.65)}. Call {BUSINESS.phoneDisplay} to reserve.</p></div>
      <Link className="btn" href="/for-sale">Deals</Link>
    </div></div>

    <section className="wrap section">
      <div className="sectionHead"><div><span className="eyebrow">Save More</span><h2>Lowest-Price Deals</h2></div><Link href="/shop?sort=price-asc">All deals →</Link></div>
      <div className="grid">{deals.map((p) => <ProductCard key={p.slug} p={p} deal />)}</div>
    </section>

    <section className="wrap section">
      <div className="sectionHead"><div><span className="eyebrow">Big Brands</span><h2>Brands We Stock</h2></div></div>
      <div className="brandStrip">{BRANDS.map((b) => <span key={b}>{b}</span>)}</div>
    </section>

    <section className="wrap section">
      <div className="sectionHead"><div><span className="eyebrow">Reviews</span><h2>What Customers Say</h2></div><span className="stars">★★★★★</span></div>
      <div className="reviewGrid">{REVIEWS.slice(0, 8).map((r) => (
        <div className="review" key={r.name}><span className="stars">★★★★★</span><p>“{r.text}”</p><b>— {r.name}</b></div>))}
      </div>
      <p className="muted" style={{ marginTop: 18 }}>Real customer reviews from our store. <Link href="/about" style={{ color: "#15803d", fontWeight: 700 }}>More about us →</Link></p>
    </section>
  </>);
}
