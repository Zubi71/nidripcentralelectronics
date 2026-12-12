# NI DRIP CENTRAL — Electronics & Appliances (Next.js redesign)

Complete redesign of https://nidripcentralelectronics.co.uk/ in Next.js 14.2.35 (App Router, plain JS, no Tailwind — same stack as the Evora site). Real products, prices, images and reviews were taken from the live WooCommerce site on 12 Dec 2026; the uploaded NI DRIP CENTRAL logo is used in header/footer/favicon.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve production build
```
Deploy: push to GitHub → import in Vercel (framework preset: Next.js, no env vars needed yet) → point the domain when ready. Do not point the live domain until the client approves.

## Admin
- URL: `/admin` — passcode: **`nidrip2026`** (change in `app/admin/page.jsx` before go-live)
- Dashboard: overview, orders + status changes, products add/edit/delete, contact messages, registered accounts.

## What's functional now
Home (hero, categories, featured, deals, brands, real reviews), Shop (category filter, search, sort), Product pages (gallery, qty, related), basket drawer + cart page, Checkout (UK postcode/phone validation, delivery vs free collection, bank transfer or cash/card on delivery — order → confirmation call, no card details taken), Thank-you with order summary, Track Order (order no + phone), Wishlist, About, Contact (validated form → admin messages), FAQs accordion, Company Details, Shipping, Refund & Returns (+ /refund-policy), Terms, Privacy, Affiliate/Ambassador, For Sale/clearance, Login/Register/My Account, Admin, 404, header search, newsletter signup, SEO metadata.

Delivery pricing (editable in `lib/products.js` → `DELIVERY`): local delivery £19.99, **free over £150**, collection free.

## Data layer — localStorage for now, Supabase next
Like Evora at launch, cart/wishlist/orders/accounts/messages/product reviews/admin product edits live in browser `localStorage` (product reviews: `nd_product_reviews` via `loadReviews/addReview/deleteReview` in `lib/store.js`) (`lib/store.js` is the single data layer; `lib/products.js` holds the catalogue). That means orders placed on a customer's phone do **not** yet appear in admin on another device. Next step (Evora-style): create a Supabase project (orders/products/profiles/messages/reviews tables + Auth), then swap the functions in `lib/store.js` for Supabase calls — pages don't need rewriting. Also still to wire for real trading: card payment gateway (Stripe) if wanted, order confirmation emails, and real product photos for the 4 items that had none (below).

## Data-cleaning decisions (16 raw listings → 12 products)
- Merged 4× "Beko (undercounter fridge)" listings (one was £0.00, one had no image) into **Beko Undercounter Fridge £103.90**.
- Merged 2× "Hoover (built in single oven)" into one, keeping both photos.
- Cleaned names: "Brenville(4piece -toaster)" → Breville 4-Slice Toaster; "Sharp 32inch(no remote provided)" → Sharp 32" TV (No Remote Provided); "GRUNDIG(AMERICAN…)" → Grundig American Style Fridge Freezer; etc.
- Rewrote junk descriptions (eBay listing dumps / Lorem Ipsum on the grilling machine) into clean copy keeping the real specs; condition (used/no remote) stated plainly.
- Categories on the old site were only "Electronics / Latest Products", so products were grouped into Fridges & Freezers, Dishwashers, Ovens, Small Appliances, TVs & Entertainment.
- **No photo on old site** for: Sharp 32" TV, Breville toaster, Sharp microwave, grilling machine → branded "photo coming soon" placeholder shown. Add real photos via Admin → Products → Edit (image URL).
- **Image mismatches inherited from old site:** the Beko undercounter fridge photo is a tall fridge freezer, and the grilling-machine photos were a generic electronics collage (reused as the homepage hero instead). Replace when client sends correct photos.
- Suspicious clearance prices kept as listed (£10.65 TV/toaster) — client should confirm. Company number: site pages conflict (NI696428 vs NI696824); NI696428 used (matches Companies House + most pages). Two phone numbers exist on the old site — 028 9558 3057 (main) and 07587 157450 (mobile) — both shown.
- FAQs page was empty on the old site → written from the store's real policies. Policy pages had "(insert email)" placeholders → replaced with contact@nidripcentralelectronics.co.uk.
