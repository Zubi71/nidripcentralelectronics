"use client";
// Local data layer. Everything is localStorage for now (Evora started the same way);
// swap these functions for Supabase calls later without touching the pages.
import { PRODUCTS } from "./products";
const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
export const KEYS = { cart: "nd_cart", wish: "nd_wishlist", orders: "nd_orders", users: "nd_users", session: "nd_session", messages: "nd_messages", overlay: "nd_products_overlay", seq: "nd_order_seq", news: "nd_newsletter" };
export const loadCart = () => read(KEYS.cart, []);
export const saveCart = (v) => write(KEYS.cart, v);
export const loadWish = () => read(KEYS.wish, []);
export const saveWish = (v) => write(KEYS.wish, v);
export const loadOrders = () => read(KEYS.orders, []);
export const saveOrders = (v) => write(KEYS.orders, v);
export const loadUsers = () => read(KEYS.users, []);
export const saveUsers = (v) => write(KEYS.users, v);
export const loadSession = () => read(KEYS.session, null);
export const saveSession = (v) => (v ? write(KEYS.session, v) : localStorage.removeItem(KEYS.session));
export const loadMessages = () => read(KEYS.messages, []);
export const saveMessages = (v) => write(KEYS.messages, v);
export const loadOverlay = () => read(KEYS.overlay, { added: [], edited: {}, deleted: [] });
export const saveOverlay = (v) => write(KEYS.overlay, v);
export function getProducts() {
  if (typeof window === "undefined") return PRODUCTS;
  const o = loadOverlay();
  const base = PRODUCTS.filter((p) => !o.deleted.includes(p.slug)).map((p) => ({ ...p, ...(o.edited[p.slug] || {}) }));
  return [...o.added, ...base];
}
export function nextOrderNumber() {
  const seq = (read(KEYS.seq, 0) || 0) + 1;
  write(KEYS.seq, seq);
  return "ND-2026-" + String(seq).padStart(4, "0");
}
// Demo-local password hashing (NOT secure — real auth comes with Supabase/backend).
export const hashPw = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return "h" + h.toString(16); };
export const subscribeNewsletter = (email) => { const l = read(KEYS.news, []); if (!l.includes(email)) write(KEYS.news, [...l, email]); };
