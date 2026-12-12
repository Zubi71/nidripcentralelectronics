"use client";
// Local data layer. Everything is localStorage for now (Evora started the same way);
// swap these functions for Supabase calls later without touching the pages.
import { PRODUCTS } from "./products";
const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
export const KEYS = { cart: "nd_cart", wish: "nd_wishlist", orders: "nd_orders", users: "nd_users", session: "nd_session", messages: "nd_messages", overlay: "nd_products_overlay", seq: "nd_order_seq", news: "nd_newsletter", reviews: "nd_product_reviews" };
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
// Product reviews: localStorage for now (nd_product_reviews). When the database
// (Supabase) is created later, swap these four functions for table calls —
// review shape stays { id, slug, name, rating, text, date }.
export const loadReviews = () => read(KEYS.reviews, []);
export const saveReviews = (v) => write(KEYS.reviews, v);
export const reviewsFor = (slug) => loadReviews().filter((r) => r.slug === slug).sort((a, b) => new Date(b.date) - new Date(a.date));
export function addReview({ slug, name, rating, text }) {
  const review = { id: "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), slug, name: name.trim(), rating, text: text.trim(), date: new Date().toISOString() };
  saveReviews([review, ...loadReviews()]);
  return review;
}
export const deleteReview = (id) => saveReviews(loadReviews().filter((r) => r.id !== id));
export const reviewStats = (slug) => { const l = reviewsFor(slug); return { count: l.length, avg: l.length ? l.reduce((s, r) => s + r.rating, 0) / l.length : 0 }; };
