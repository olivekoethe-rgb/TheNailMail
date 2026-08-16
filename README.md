# The Nail Mail

Press-on nail shop built with [Astro](https://astro.build), Tailwind CSS, and Stripe Checkout.

## Getting started

```bash
npm install
npm run dev
```

The site includes a full storefront (shop grid, product pages, cart) and a working checkout flow via Stripe. Product data lives in [src/data/products.ts](src/data/products.ts) — the placeholder designs there are meant to be replaced with your real products, prices, and photos.

## Setting up Stripe checkout

1. Create a [Stripe account](https://dashboard.stripe.com/register) if you don't have one.
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Fill in your Stripe **test mode** API keys from the [Stripe dashboard](https://dashboard.stripe.com/apikeys).
4. Restart the dev server. Adding items to the cart and clicking "Checkout" will now create a real Stripe Checkout session (in test mode — use [Stripe's test card numbers](https://docs.stripe.com/testing) to try it).
5. When you're ready to accept real payments, switch to your **live mode** keys in production environment variables (never commit real keys to git).

The checkout session is created server-side in [src/pages/api/create-checkout-session.ts](src/pages/api/create-checkout-session.ts), which looks up prices from `products.ts` rather than trusting the client, so prices can't be tampered with in the browser.

## Replacing placeholder products

Each entry in `src/data/products.ts` currently uses a CSS gradient + emoji instead of a real photo. To use real photos:

1. Add product images to `public/products/` (e.g. `public/products/glazed-donut.jpg`).
2. Add an `image` field to the relevant product in `products.ts`.
3. Swap the gradient/emoji blocks in [ProductCard.astro](src/components/ProductCard.astro), [shop/[slug].astro](src/pages/shop/[slug].astro), and [index.astro](src/pages/index.astro) for an `<img>` tag.

## Deploying

This project is configured with the [Vercel adapter](https://docs.astro.build/en/guides/integrations-guide/vercel/), since the checkout API route needs a server to run on. Push to a GitHub repo and import it in [Vercel](https://vercel.com/new), then add your `STRIPE_SECRET_KEY` and `PUBLIC_STRIPE_PUBLISHABLE_KEY` as environment variables in the Vercel project settings. Point the `thenailmail.com` domain at the Vercel deployment once it's live.

## Development

When starting the dev server, use background mode:

```bash
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.
