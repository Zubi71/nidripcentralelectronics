"use client";
import Link from "next/link";
import { useStore } from "../../components/StoreProvider";
import { gbp, DELIVERY } from "../../lib/products";
export default function Cart() {
  const { cart, setQty, subtotal } = useStore();
  const delivery = subtotal === 0 || subtotal >= DELIVERY.freeOver ? 0 : DELIVERY.fee;
  return (<div className="wrap page"><p className="crumb"><Link href="/">Home</Link> / Basket</p><h1>Your Basket</h1>
    {cart.length === 0 ? <div className="empty"><h3>Your basket is empty</h3><p>Browse our latest appliances and clearance deals.</p><Link className="btn" href="/shop">Shop Appliances</Link></div> : (
      <div className="checkoutGrid"><div>{cart.map((i) => (
        <div className="cartItem" key={i.slug}>{i.image ? <img src={i.image} alt="" /> : <div className="thumbPh">NI DRIP</div>}
          <div className="grow"><Link href={"/product/" + i.slug}><strong>{i.name}</strong></Link><p className="muted">{gbp(i.price)} each</p>
            <span className="qty"><button onClick={() => setQty(i.slug, i.qty - 1)}>−</button><b>{i.qty}</b><button onClick={() => setQty(i.slug, i.qty + 1)}>+</button></span></div>
          <div style={{ textAlign: "right" }}><strong>{gbp(i.price * i.qty)}</strong><br /><button className="linkBtn" onClick={() => setQty(i.slug, 0)}>Remove</button></div>
        </div>))}<Link href="/shop" style={{ color: "#15803d", fontWeight: 700 }}>← Continue shopping</Link></div>
        <aside className="summary"><h2 style={{ marginTop: 0 }}>Order Summary</h2>
          <div className="sumRow"><span>Subtotal</span><span>{gbp(subtotal)}</span></div>
          <div className="sumRow"><span>Local delivery</span><span>{delivery === 0 ? "FREE" : gbp(delivery)}</span></div>
          <div className="sumRow total"><span>Total</span><span>{gbp(subtotal + delivery)}</span></div>
          <p className="muted small">Free local delivery over {gbp(DELIVERY.freeOver)}. Free collection from Belfast — choose at checkout. We call to confirm every order.</p>
          <Link className="btn btnWide" href="/checkout">Proceed to Checkout</Link></aside>
      </div>)}
  </div>);
}
