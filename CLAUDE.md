# Forged Legends — checkout site

Checkout-only site for **Forged Legends**, a brand of **Lu Core LLC** (Michigan LLC).
Product: personalized metal engraved collectible cards, playing-card size (~2.5 × 3.5 in).
Each person receives **2 randomly selected cards**; designs come in different rarities and can't be chosen.
Orders are taken mainly through Snapchat; this site is where customers pay. Delivery 2–3 weeks. All sales final.
Contact: lucorellc1@gmail.com

The separate info site (home, gallery, pricing, FAQ, policies) is the `lucorellc1/lus-site` repo.

## How it works
- `public/index.html`: the cart page. Plain HTML/CSS/JS, no build step.
- `api/checkout.js`: Vercel serverless function; creates a Stripe Checkout Session.
- `api/promo.js`: checks a discount code against Stripe promotion codes.
- `lib/tiers.js`: **the real prices** (charged server-side; the browser's prices are display only).
- `lib/promo.js`: looks up active Stripe promotion codes.
- `public/success.html`: shown after payment.
- `test/validate.test.js`: run `npm test` after any change to prices, cart or checkout.

## Prices: flat, per person, anyone can pick any option
Solo $120 · Group of 2–3 $95 · 4–6 $90 · 7–9 $85 · 10–19 $80 · 20+ $75.
No group-size enforcement (people in a group pay separately). Max 50 of one option per checkout.
If prices change, update `lib/tiers.js` (cents), the `TIERS` list in `public/index.html`,
and the Pricing section of the info site.

## Discounts
Codes are created in the Stripe dashboard (Coupons → promotion codes), not in code.
Current sale code: **LUREZ5** = 5% off (Christmas sale). Codes must exist in both test and live mode.

## Checkout details
- Asks for the customer's **Snapchat username** (custom field) to match payments to conversations.
- Collects a US shipping address unless env `COLLECT_SHIPPING=false`.
- Env vars (set in Vercel): `STRIPE_SECRET_KEY`, `SHOP_NAME=Forged Legends`, `COLLECT_SHIPPING`, optional `SITE_URL`.
- Never put the Stripe secret key in code, commits or chat.

## Look
Dark theme, gold accent `#f2c14e`. Fonts self-hosted in `public/fonts/`: **New Rocker** (headings), **Manrope** (body).
Logo: `public/logo.svg` (gold hexagon FL monogram with flames). Also the favicon.

## Open to-dos
- Deploy on Vercel and add the Stripe key; test with card 4242 4242 4242 4242.
- Once the info site is live, set `MAIN_SITE_URL` in `public/index.html` so the footer links to policies.
- Owner is considering a custom domain (plan: `forgedlegends.com` for info site, `shop.forgedlegends.com` for checkout).
