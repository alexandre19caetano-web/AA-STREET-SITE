const { findVariant } = require("./_catalog");

function json(statusCode, body) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  };
}

function siteOrigin(event) {
  const origin = event.headers.origin || event.headers.Origin;
  if (origin) return origin;
  const proto = event.headers["x-forwarded-proto"] || "https";
  const host = event.headers.host;
  return `${proto}://${host}`;
}

function stripeAuthHeader() {
  return `Basic ${Buffer.from(`${process.env.STRIPE_SECRET_KEY}:`).toString("base64")}`;
}

function appendLineItem(params, index, item, origin, discountMultiplier) {
  const { product, variant } = item;
  const unitAmount = Math.round(product.price * discountMultiplier);
  params.append(`line_items[${index}][quantity]`, String(item.qty));
  params.append(`line_items[${index}][price_data][currency]`, "eur");
  params.append(`line_items[${index}][price_data][unit_amount]`, String(unitAmount));
  params.append(`line_items[${index}][price_data][product_data][name]`, `${product.name} - ${variant.color}`);
  params.append(`line_items[${index}][price_data][product_data][images][0]`, new URL(variant.image, origin).toString());
}

exports.handler = async function handler(event) {
  if (event.httpMethod !== "POST") return json(405, { error: "Method not allowed" });
  if (!process.env.STRIPE_SECRET_KEY) return json(500, { error: "STRIPE_SECRET_KEY is missing" });

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { error: "Invalid JSON" });
  }

  const cart = Array.isArray(payload.cart) ? payload.cart : [];
  const customer = payload.customer || {};
  const orderId = `AA-${Date.now().toString().slice(-6)}`;
  const origin = siteOrigin(event);
  const promoCode = String(payload.promoCode || "").trim().toUpperCase();
  const discountMultiplier = promoCode === "AA10" ? 0.9 : 1;

  const items = cart.map(item => {
    const found = findVariant(item.id);
    const qty = Math.max(1, Math.min(10, Number(item.qty) || 1));
    return found ? { ...found, qty } : null;
  }).filter(Boolean);

  if (!items.length) return json(400, { error: "Cart is empty" });

  const params = new URLSearchParams();
  params.append("mode", "payment");
  params.append("success_url", `${origin}/sucesso.html?session_id={CHECKOUT_SESSION_ID}`);
  params.append("cancel_url", `${origin}/carrinho.html?cancelled=true`);
  params.append("client_reference_id", orderId);
  params.append("customer_email", customer.email || "");
  params.append("phone_number_collection[enabled]", "true");
  params.append("billing_address_collection", "auto");
  params.append("payment_method_types[0]", "card");
  params.append("metadata[order_id]", orderId);
  params.append("metadata[promo_code]", promoCode || "none");
  params.append("metadata[payout_iban]", process.env.STORE_PAYOUT_IBAN || "PT50356000019001882776264");
  params.append("metadata[items]", items.map(item => `${item.qty}x ${item.product.name} ${item.variant.color}`).join(" | "));
  params.append("payment_intent_data[metadata][order_id]", orderId);
  params.append("payment_intent_data[shipping][name]", customer.name || "");
  params.append("payment_intent_data[shipping][phone]", customer.phone || "");
  params.append("payment_intent_data[shipping][address][line1]", customer.address || "");
  params.append("payment_intent_data[shipping][address][city]", customer.city || "");
  params.append("payment_intent_data[shipping][address][postal_code]", customer.zip || "");
  params.append("payment_intent_data[shipping][address][country]", customer.country || "PT");

  items.forEach((item, index) => appendLineItem(params, index, item, origin, discountMultiplier));

  const stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: stripeAuthHeader(),
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: params
  });
  const data = await stripeResponse.json();
  if (!stripeResponse.ok) return json(400, { error: data.error?.message || "Stripe checkout failed" });

  return json(200, { id: data.id, url: data.url, orderId });
};
