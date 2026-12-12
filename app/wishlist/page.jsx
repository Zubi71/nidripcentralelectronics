"use client";
import Link from "next/link";
import { useStore, ProductCard } from "../../components/StoreProvider";
export default function Wishlist() {
  const { products, wish } = useStore();
  const list = products.filter((p) => wish.includes(p.slug));
  return (<div className="wrap page"><p className="crumb"><Link href="/">Home</Link> / Wishlist</p><h1>Your Wishlist</h1>
    {list.length === 0 ? <div className="empty"><h3>Nothing saved yet</h3><p>Tap the heart on any product to save it here for later.</p><Link className="btn" href="/shop">Browse Appliances</Link></div>
      : <div className="grid">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>}
  </div>);
}
