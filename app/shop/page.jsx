"use client";
import { Suspense, useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useStore, ProductCard } from "../../components/StoreProvider";
import { CATEGORIES, catName } from "../../lib/products";
function ShopInner() {
  const { products } = useStore(); const sp = useSearchParams();
  const [cat, setCat] = useState(sp.get("cat") || "all");
  const [q, setQ] = useState(sp.get("q") || "");
  const [sort, setSort] = useState(sp.get("sort") || "featured");
  useEffect(() => { setCat(sp.get("cat") || "all"); setQ(sp.get("q") || ""); if (sp.get("sort")) setSort(sp.get("sort")); }, [sp]);
  const list = useMemo(() => {
    let l = products.filter((p) => (cat === "all" || p.category === cat) && (p.name + " " + p.brand + " " + catName(p.category)).toLowerCase().includes(q.toLowerCase()));
    if (sort === "price-asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "name") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "featured") l = [...l].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return l;
  }, [products, cat, q, sort]);
  return (<div className="wrap page">
    <p className="crumb"><Link href="/">Home</Link> / Shop{cat !== "all" ? " / " + catName(cat) : ""}</p>
    <h1>{cat === "all" ? "Shop All Appliances" : catName(cat)}</h1>
    <p className="lead">Real stock, real GBP prices. Order online and we'll call to confirm delivery — or call us on 028 9558 3057.</p>
    <div className="shopLayout">
      <aside className="filters"><h3>Category</h3>
        <label><input type="radio" name="cat" checked={cat === "all"} onChange={() => setCat("all")} /> All products ({products.length})</label>
        {CATEGORIES.map((c) => <label key={c.slug}><input type="radio" name="cat" checked={cat === c.slug} onChange={() => setCat(c.slug)} /> {c.name} ({products.filter((p) => p.category === c.slug).length})</label>)}
        <div className="helpBox"><h3 style={{ marginTop: 22 }}>Need help choosing?</h3>
        <p className="muted small">Tell us your kitchen size and budget — we'll point you to the right appliance, no pressure.</p>
        <a className="btn btnWide" href="tel:+442895583057">Call</a></div>
      </aside>
      <div>
        <div className="shopBar">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products or brands…" aria-label="Search products" />
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="featured">Sort: Featured</option><option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option><option value="name">Name A–Z</option>
          </select>
        </div>
        <p className="muted">{list.length} product{list.length === 1 ? "" : "s"} found</p>
        {list.length === 0 ? <div className="empty"><h3>No products match</h3><p>Try a different search — or call us, stock changes fast and we may have it in store.</p><button className="btn" onClick={() => { setQ(""); setCat("all"); }}>Clear</button></div>
          : <div className="grid" style={{ gridTemplateColumns: undefined }}>{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>}
      </div>
    </div>
  </div>);
}
export default function Shop() { return <Suspense fallback={<div className="wrap page"><h1>Shop All Appliances</h1><p>Loading products…</p></div>}><ShopInner /></Suspense>; }
