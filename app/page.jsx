"use client";
import Link from "next/link";
import { useStore, ProductCard } from "../components/StoreProvider";
import { CATEGORIES, BRANDS, REVIEWS, BUSINESS, DELIVERY, gbp } from "../lib/products";
const ICONS = { "fridges-freezers": "🧊", dishwashers: "🍽️", ovens: "🔥", "small-appliances": "☕", "tvs-entertainment": "📺" };
export default function Home() {
  const { products } = useStore();
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const deals = [...products].sort((a, b) => a.price - b.price).slice(0, 4);
  return (<>
    <section className="hero"><div className="wrap heroGrid">
      <div>
        <span className="eyebrow">Belfast · Northern Ireland</span>
        <h1>Big-brand appliances.<br /><span className="grad">Honest local prices.</span></h1>
        <p>Fridges, freezers, dishwashers, ovens, TVs and small appliances — new, graded and refurbished, checked before they leave us. Fast local delivery across Belfast and beyond.</p>
        <div className="heroCtas"><Link className="btn" href="/shop">Shop Appliances</Link><Link className="btn btnGhost" href="/for-sale">Clearance Deals</Link></div>
        <div className="heroStats">
          <div><b>★★★★★</b><span>Loved by local customers</span></div>
          <div><b>7 days</b><span>Open 09:00–17:00 daily</span></div>
          <div><b>Free</b><span>Local delivery over {gbp(DELIVERY.freeOver)}</span></div>
        </div>
      </div>
      <img className="heroImg" src="/images/hero-appliances.png" alt="Electronics and appliances at NI Drip Central Belfast" />
    </div></section>
    <section className="trustBar"><div className="wrap trustGrid">
      {[["🚚", "Fast Local Delivery", "Across Belfast, NI & parts of Ireland"], ["🛡️", "Warranty Included", "On select products — ask us"], ["💷", "Honest Pricing", "Clear GBP prices, no surprises"], ["🤝", "Friendly Local Service", "Real people, quick answers"]].map(([ic, t, s]) => (
        <div className="trust" key={t}><span className="ic">{ic}</span><div><b>{t}</b><span>{s}</span></div></div>))}
    </div></section>

    <section className="wrap section">
      <div className="sectionHead"><h2>Shop by Category</h2><Link href="/shop">View everything →</Link></div>
      <div className="catGrid">{CATEGORIES.map((c) => (
        <Link key={c.slug} href={"/shop?cat=" + c.slug} className="catTile"><span className="ic">{ICONS[c.slug]}</span><b>{c.name}</b><span>{c.blurb}</span></Link>))}
      </div>
    </section>

    <section className="wrap section">
      <div className="sectionHead"><h2>Featured Appliances</h2><Link href="/shop">Shop all →</Link></div>
      <div className="grid">{featured.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </section>

    <div className="wrap"><div className="dealBanner">
      <div><h2>Stock price reductions — on now</h2><p>Limited-time offers across the store, including clearance TVs and small appliances from just {gbp(10.65)}. When they're gone, they're gone. Call {BUSINESS.phoneDisplay} to reserve.</p></div>
      <Link className="btn" href="/for-sale">See Clearance Deals</Link>
    </div></div>

    <section className="wrap section">
      <div className="sectionHead"><h2>Lowest-Price Deals</h2><Link href="/shop?sort=price-asc">All deals →</Link></div>
      <div className="grid">{deals.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </section>

    <section className="wrap section">
      <div className="sectionHead"><h2>Brands We Stock</h2></div>
      <div className="brandStrip">{BRANDS.map((b) => <span key={b}>{b}</span>)}</div>
    </section>

    <section className="wrap section">
      <div className="sectionHead"><h2>What Our Customers Say</h2><span className="stars">★★★★★</span></div>
      <div className="reviewGrid">{REVIEWS.slice(0, 8).map((r) => (
        <div className="review" key={r.name}><span className="stars">★★★★★</span><p>“{r.text}”</p><b>— {r.name}</b></div>))}
      </div>
      <p className="muted" style={{ marginTop: 16 }}>Real customer reviews from our store. <Link href="/about" style={{ color: "#15803d", fontWeight: 700 }}>More about us →</Link></p>
    </section>
  </>);
}
