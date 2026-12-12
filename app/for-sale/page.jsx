"use client";
import Link from "next/link";
import { useStore, ProductCard } from "../../components/StoreProvider";
import { BUSINESS } from "../../lib/products";
export default function ForSale() {
  const { products } = useStore();
  const deals = [...products].sort((a, b) => a.price - b.price);
  return (<div className="wrap page"><p className="crumb"><Link href="/">Home</Link> / For Sale</p>
    <h1>For Sale — Clearance &amp; Price Reductions</h1>
    <p className="lead">All stock price reductions currently on — cheapest first. Clearance items are limited and condition is stated on each product. Call {BUSINESS.phoneDisplay} to reserve before it's gone.</p>
    <div className="grid">{deals.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
  </div>);
}
