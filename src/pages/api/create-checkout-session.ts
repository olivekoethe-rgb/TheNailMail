import type { APIRoute } from "astro";
import Stripe from "stripe";
import {
  getProductBySlug,
  CUSTOM_SLUG_PREFIX,
  CUSTOM_SET_PRICE_CENTS,
  CUSTOM_SET_NAME,
} from "../../data/products";

export const prerender = false;

type CustomOptions = { shape?: string; length?: string; notes?: string };
type CartItem = { slug: string; qty: number; custom?: CustomOptions };

function truncate(value: unknown, max: number): string {
  const str = typeof value === "string" ? value : "";
  return str.length > max ? `${str.slice(0, max - 1)}…` : str;
}

export const POST: APIRoute = async ({ request, url }) => {
  const secretKey = import.meta.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    return new Response(
      JSON.stringify({
        error:
          "Stripe isn't configured yet. Add STRIPE_SECRET_KEY to your .env file (see .env.example).",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }

  let items: CartItem[] = [];
  try {
    const body = await request.json();
    items = Array.isArray(body?.items) ? body.items : [];
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request body." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (items.length === 0) {
    return new Response(JSON.stringify({ error: "Your cart is empty." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

  for (const item of items) {
    const qty = Math.min(Math.max(Math.floor(Number(item.qty) || 0), 1), 20);

    if (typeof item.slug === "string" && item.slug.startsWith(CUSTOM_SLUG_PREFIX)) {
      const shape = truncate(item.custom?.shape, 40);
      const length = truncate(item.custom?.length, 40);
      const notes = truncate(item.custom?.notes, 350);
      const details = [shape, length].filter(Boolean).join(" · ");

      line_items.push({
        quantity: qty,
        price_data: {
          currency: "usd",
          unit_amount: CUSTOM_SET_PRICE_CENTS,
          product_data: {
            name: CUSTOM_SET_NAME,
            description: [details, notes].filter(Boolean).join(" — ") || undefined,
          },
        },
      });
      continue;
    }

    const product = getProductBySlug(item.slug);
    if (!product) continue;

    line_items.push({
      quantity: qty,
      price_data: {
        currency: "usd",
        unit_amount: product.priceCents,
        product_data: {
          name: product.name,
          description: `${product.shape} · ${product.length}`,
        },
      },
    });
  }

  if (line_items.length === 0) {
    return new Response(JSON.stringify({ error: "No valid items in cart." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const stripe = new Stripe(secretKey);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      allow_promotion_codes: true,
      shipping_address_collection: { allowed_countries: ["US", "CA"] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: { amount: 499, currency: "usd" },
            display_name: "Standard Shipping",
            delivery_estimate: {
              minimum: { unit: "business_day", value: 3 },
              maximum: { unit: "business_day", value: 5 },
            },
          },
        },
      ],
      success_url: `${url.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${url.origin}/checkout/cancel`,
    });

    return new Response(JSON.stringify({ url: session.url }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Stripe error.";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
