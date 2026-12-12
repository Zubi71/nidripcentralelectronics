// Page content adapted from the old site's WP pages (About, Company Details, Shipping,
// Refund, Terms, Privacy, Affiliate). Placeholders like "(insert email)" were replaced with
// the real contact details; the empty FAQs page was written fresh from the store's real policies.
import { BUSINESS } from "./products";
const B = BUSINESS;
export const PAGES = {
  "company-details": { title: "Company Details", intro: "Who we are, where to find us, and how we trade.", sections: [
    { h: "About us", p: [`${B.legal} is a local Northern Ireland supplier specialising in electronics and kitchen appliances. We provide both collection and delivery across Belfast, Northern Ireland and parts of Ireland. Our aim is simple: quality appliances at competitive prices with fast, friendly local service.`] },
    { h: "Business registration", list: [`Registered company: ${B.legal}`, `Company number: ${B.companyNo}`, `Registered office: ${B.address}`] },
    { h: "Location & contact", list: [`Collection point: Belfast (please book ahead)`, `Phone: ${B.phoneDisplay} · Mobile: ${B.mobileDisplay}`, `Email: ${B.email}`, `Hours: ${B.hours}`] },
    { h: "What we sell", p: ["A curated range of electronics and kitchen appliances, from small kitchen gadgets to larger household appliances, at discounted prices — new, graded and refurbished, checked before sale."] },
    { h: "Delivery & collection", p: ["Local delivery across Belfast and surrounding areas (fees vary by location; free on orders over £150). Collection is available from our Belfast point — please book ahead. Delivery times and fees are confirmed when we call to confirm your order."] },
    { h: "Warranty & support", p: ["Many items include a manufacturer warranty; specific warranty details are listed on each product page or confirmed on our call. For faulty items, see our Refund & Returns page."] },
  ]},
  "shipping-policy": { title: "Shipping Policy", intro: "How delivery and collection work at NI Drip Central.", sections: [
    { h: "Order processing", p: ["Orders are processed within 1–2 business days. Because much of our stock is graded/refurbished and moves fast, we call or message you first to confirm the item, its condition, and your delivery slot before payment is taken."] },
    { h: "Local delivery", p: ["We deliver across Belfast and surrounding areas, wider Northern Ireland and parts of Ireland. Local delivery is £19.99, and FREE on orders over £150. Fees for longer distances are confirmed on our confirmation call. Delivery times are estimates and can vary with location, weather and access — if there's a significant delay, we'll contact you by phone or email."] },
    { h: "Collection", p: [`Collection from ${B.address} is free. Please wait for our confirmation call before travelling so your item is ready.`] },
    { h: "On delivery day", list: ["Please make sure someone is home and there's safe access for large appliances.", "Check the item on arrival and tell us straight away about any damage — ideally within 48 hours.", "Keep packaging until you're sure everything works."] },
    { h: "Questions", p: [`Email ${B.email} or call ${B.phoneDisplay} (${B.hours}). Company number: ${B.companyNo}.`] },
  ]},
  "refund-returns": { title: "Refund & Returns", intro: "We want you to be happy with every purchase. Here's how returns work.", sections: [
    { h: "Faulty or damaged items", p: [`If your item arrives damaged or develops a fault within 30 days of delivery, contact us within 14 days of noticing the problem: call ${B.mobileDisplay} or email ${B.email} with your order number, a short description, and at least two photos showing the damage or fault. After review we will offer a free replacement (if available), a repair where appropriate, or a full refund.`] },
    { h: "Change of mind", p: ["You may return unopened, unused items within 14 days of delivery for a refund. The item must be in its original packaging and resalable condition. Return transport is at the buyer's expense unless the item is faulty or misdescribed."] },
    { h: "Non-returnable items", list: ["Opened software or sealed electronics where the seal is broken (unless faulty).", "Clearance / final-sale items clearly marked as such (unless faulty).", "Used items sold as seen with faults described before purchase."] },
    { h: "How to start a return", p: ["Contact us first with your order number, name, reason and photos if applicable. We'll issue return authorisation and the return address — please don't return items without authorisation, as they may be refused."] },
    { h: "Refund processing", p: ["Once we receive and inspect the returned item, we'll notify you and process the refund within 7 business days to your original payment method. Banks can take a further 5–10 business days to post it. If the return was due to our error (wrong, faulty or misdescribed item), we refund reasonable return costs too."] },
    { h: "Exchanges", p: ["Want a different model or colour? Contact us first — if stock allows, we'll arrange the exchange and any delivery difference."] },
  ]},
  terms: { title: "Terms & Conditions of Sale", intro: `${B.legal} ("we", "us") — company number ${B.companyNo}. Email: ${B.email}. Jurisdiction: United Kingdom (Northern Ireland) & Republic of Ireland.`, sections: [
    { h: "1. Introduction", p: ["These Terms & Conditions govern the sale of appliances and related products through our website. By placing an order, you agree to be bound by these Terms."] },
    { h: "2. Ordering", p: ["Orders placed online are order requests. An order acknowledgement is not acceptance; a binding contract forms once we confirm your order by phone/message and dispatch (or agree collection). We reserve the right to reject or cancel orders, for example if an item has sold out — in that case any payment taken is refunded in full."] },
    { h: "3. Prices & payment", p: ["All prices are shown in GBP (£) and include VAT where applicable. We accept bank transfer and cash/card on delivery or collection. Card details are never taken or stored on this website."] },
    { h: "4. Product condition", p: ["We sell new, graded and refurbished appliances. Condition is stated on each product page and confirmed on our call before payment. Graded/refurbished items may have cosmetic marks that do not affect function."] },
    { h: "5. Delivery", p: ["Delivery is available across Northern Ireland and parts of Ireland. Times are estimates. You are responsible for accurate delivery details and safe access. Risk passes to you on delivery or collection."] },
    { h: "6. Installation & services", p: ["Where offered, installation/connection is charged separately and confirmed in advance. You must ensure safe, prepared premises for installation."] },
    { h: "7. Warranty & guarantees", p: ["Products include manufacturer warranty where stated. Warranties exclude misuse, neglect and unauthorised repairs. Your statutory rights are not affected."] },
    { h: "8. Cancellations & returns", p: ["You have a 14-day cancellation right under UK consumer law for unused goods in original packaging. Exclusions: bespoke/special orders and hygiene-sensitive goods once unsealed. See our Refund & Returns page."] },
    { h: "9. Faulty or damaged goods", p: ["Report damage within 48 hours of delivery and faults promptly. Remedies include repair, replacement or refund under the UK Consumer Rights Act 2015."] },
    { h: "10. Liability", p: ["We are not liable for indirect or consequential loss. Liability for death, injury or fraud is not excluded."] },
    { h: "11. Data protection", p: ["Personal data is handled according to our Privacy Policy."] },
    { h: "12. Intellectual property", p: ["Website content, branding and images are our property or licensed, and may not be used without consent."] },
    { h: "13. Governing law", p: ["For UK customers these Terms are governed by the law of Northern Ireland."] },
  ]},
  "privacy-policy": { title: "Privacy Policy", intro: `How ${B.legal} handles your personal data, in line with UK GDPR and the Data Protection Act 2018.`, sections: [
    { h: "Who we are", list: [`Company: ${B.legal}`, `Company number: ${B.companyNo}`, `Email: ${B.email}`, `Address: ${B.address}`] },
    { h: "What we collect", p: ["Identity and contact data (name, phone, email, address), order/transaction data, messages you send us, and basic technical data needed for the website to function. Account and order data you create on this website is stored in your browser (localStorage) until a customer backend is connected."] },
    { h: "How we use it", p: ["To confirm and fulfil orders, arrange delivery/collection, provide after-sales support, manage accounts, prevent fraud, and — only with your consent — send offers by email."] },
    { h: "Cookies & local storage", p: ["We use browser local storage for your basket, wishlist, account and orders. We do not sell your data."] },
    { h: "Sharing", p: ["We share data only with service providers needed to run the store (e.g. delivery, payment, hosting) and where required by law."] },
    { h: "Retention", p: ["We keep personal data only as long as necessary for orders, warranty and legal obligations."] },
    { h: "Your rights", p: ["You have rights of access, rectification, erasure, restriction, objection and portability. Contact us at " + B.email + " to exercise them. You can also complain to the UK Information Commissioner's Office (ico.org.uk)."] },
    { h: "Changes", p: ["We may update this policy; material changes will be posted on this page."] },
  ]},
  affiliate: { title: "Affiliate & Ambassador Programme", intro: "Earn by recommending Belfast's local appliance store.", sections: [
    { h: "Become an ambassador", p: ["Love a bargain? Join the NI Drip Central Ambassador Programme and earn commission when people you refer buy appliances from us. It's ideal for landlords, letting agents, community groups, tradespeople and anyone whose friends always ask where to get a good fridge."] },
    { h: "How it works", list: ["Apply using the contact form or by phone.", "Get your personal referral code to share.", "When a customer orders and mentions your code, you earn commission on the sale.", "Commission is paid monthly by bank transfer once orders are delivered and the returns window has passed."] },
    { h: "Why promote us", list: ["Real local stock at honest prices — easy to recommend.", "Fast Belfast delivery and friendly service your referrals will thank you for.", "New, graded and refurbished big brands: Beko, Grundig, Hotpoint, Hoover, Indesit, Kenwood, Sharp."] },
    { h: "Apply", p: [`Call ${B.phoneDisplay}, email ${B.email}, or use our contact page with the subject "Ambassador". Tell us who you are and how you'd promote us, and we'll be in touch.`] },
  ]},
};
export const FAQS = [
  ["Do you deliver, and what does it cost?", "Yes — fast local delivery across Belfast and surrounding areas, wider NI and parts of Ireland. Local delivery is £19.99 and FREE on orders over £150. Collection from our Belfast point is always free. Exact delivery fees/times for longer distances are confirmed on our confirmation call."],
  ["Are your appliances new or refurbished?", "Both. We stock new, graded and refurbished appliances from big brands. The condition of every item is stated on its product page and confirmed with you by phone before any payment — graded/refurbished items are checked and fully working, and may have minor cosmetic marks."],
  ["Is there a warranty?", "Warranty is included on select products, and many items carry a manufacturer warranty. The product page states what's included — if you're unsure, call us and we'll confirm before you order."],
  ["How do I pay?", "Bank transfer (details shared on our confirmation call) or cash/card on delivery or collection. We never take card details on this website."],
  ["How does ordering work?", "Add items to your basket and check out with your name, phone and address. That creates an order number (e.g. ND-2026-0001). We then call or message you to confirm stock, condition, delivery slot and payment. Nothing is charged before that call."],
  ["Can I collect instead of delivery?", "Yes — choose collection at checkout. We'll call to confirm your item is ready at our Belfast collection point (Office 1405, 92 Castle Street, BT1 1HE) before you travel."],
  ["What if my appliance arrives damaged or faulty?", "Tell us within 48 hours for damage, and as soon as possible for faults. Within 30 days we'll arrange a replacement, repair or full refund — see our Refund & Returns page."],
  ["Can I return an item if I change my mind?", "Unopened, unused items can be returned within 14 days in original packaging. Return transport is at your cost unless the item was faulty or misdescribed."],
  ["Do you take away my old appliance?", "Ask us on the confirmation call — removal can often be arranged locally depending on the item and area."],
  ["What are your opening hours?", "We're open Monday to Sunday, 09:00–17:00. Call 028 9558 3057 or 07587 157450."],
];
