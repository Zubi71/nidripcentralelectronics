"use client";
import { Suspense, useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useStore, ProductCard } from "../../components/StoreProvider";
import { CATEGORIES, catName } from "../../lib/products";
function ShopInner() {
  const { products } = useStore(); const sp = useSearchParams();
  const [cat, setCat] = useState(sp.get("cat") || "all");
  const [brand, setBrand] = useState(sp.get("brand") || "all");
  const [q, setQ] = useState(sp.get("q") || "");
  const [sort, setSort] = useState(sp.get("sort") || "featured");
  useEffect(() => { setCat(sp.get("cat") || "all"); setBrand(sp.get("brand") || "all"); setQ(sp.get("q") || ""); if (sp.get("sort")) setSort(sp.get("sort")); }, [sp]);
  const brands = useMemo(() => [...new Set(products.map((p) => p.brand).filter(Boolean))].sort(), [products]);
  const list = useMemo(() => {
    let l = products.filter((p) =>
      (cat === "all" || p.category === cat) &&
      (brand === "all" || p.brand === brand) &&
      (p.name + " " + p.brand + " " + catName(p.category)).toLowerCase().includes(q.toLowerCase()));
    if (sort === "price-asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "name") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "featured") l = [...l].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return l;
  }, [products, cat, brand, q, sort]);
  const active = cat !== "all" || brand !== "all" || q !== "" || sort !== "featured";
  const clear = () => { setCat("all"); setBrand("all"); setQ(""); setSort("featured"); };
  return (<div className="wrap page">
    <p className="crumb"><Link href="/">Home</Link> / Shop{cat !== "all" ? " / " + catName(cat) : ""}</p>
    <h1>{cat === "all" ? "Shop All Appliances" : catName(cat)}</h1>
    <p className="lead">Real stock, real GBP prices. Order online and we'll call to confirm delivery — or call us on 028 9558 3057.</p>

    <div className="shopFilters">
      <div className="filterField filterSearch">
        <label htmlFor="shop-search">Search</label>
        <div className="searchPill">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input id="shop-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products or brands…" aria-label="Search products" />
        </div>
      </div>
      <div className="filterRow">
        <div className="filterField">
          <label htmlFor="shop-cat">Category</label>
          <div className="selectPill">
            <select id="shop-cat" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
              <option value="all">All Categories</option>
              {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </div>
        </div>
        <div className="filterField">
          <label htmlFor="shop-brand">Brand</label>
          <div className="selectPill">
            <select id="shop-brand" value={brand} onChange={(e) => setBrand(e.target.value)} aria-label="Brand">
              <option value="all">All Brands</option>
              {brands.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </div>
        </div>
        <div className="filterField filterSort">
          <label htmlFor="shop-sort">Sort</label>
          <div className="selectPill">
            <select id="shop-sort" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name A–Z</option>
            </select>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </div>
        </div>
      </div>
    </div>

    <div className="shopCount">
      <p className="muted">{list.length} product{list.length === 1 ? "" : "s"} found</p>
      {active && <button type="button" className="clearBtn" onClick={clear}>Clear</button>}
    </div>
    {list.length === 0
      ? <div className="empty"><h3>No products match</h3><p>Try a different search — or call us, stock changes fast and we may have it in store.</p><button className="btn" onClick={clear}>Clear</button></div>
      : <div className="grid">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>}

    <div className="helpStrip">
      <div><h3>Need help choosing?</h3><p className="muted">Tell us your kitchen size and budget — we'll point you to the right appliance, no pressure.</p></div>
      <a className="btn" href="tel:+442895583057">Call</a>
    </div>
  </div>);
}
export default function Shop() { return <Suspense fallback={<div className="wrap page"><h1>Shop All Appliances</h1><p>Loading products…</p></div>}><ShopInner /></Suspense>; }
