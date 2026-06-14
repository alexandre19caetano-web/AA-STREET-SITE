const { findVariant } = require("./_catalog");

const DEFAULT_MBWAY_PHONE = "+351 932 297 991";

function json(statusCode, body) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  };
}

function resolveItems(cart) {
  return cart.map(item => {
    const found = findVariant(item.id);
    const qty = Math.max(1, Math.min(10, Number(item.qty) || 1));
    return found ? { ...found, qty } : null;
  }).filter(Boolean);
}

function orderAmount(items, promoCode) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  return Math.round(promoCode === "AA10" ? subtotal * 0.9 : subtotal);
}

async function notifySlack(order) {
  if (!process.env.SLACK_WEBHOOK_URL) return;
  await fetch(process.env.SLACK_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: `Pedido MB WAY pendente na A&A STREET\nPedido: ${order.orderId}\nTotal: ${(order.amount / 100).toFixed(2)} EUR\nMB WAY: ${order.mbwayPhone}\nCliente: ${order.customer.name || ""} ${order.customer.phone || ""}\nPeças: ${order.items}`
    })
  });
}

exports.handler = async function handler(event) {
  if (event.httpMethod !== "POST") return json(405, { error: "Method not allowed" });

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { error: "Invalid JSON" });
  }

  const promoCode = String(payload.promoCode || "").trim().toUpperCase();
  const items = resolveItems(Array.isArray(payload.cart) ? payload.cart : []);
  if (!items.length) return json(400, { error: "Cart is empty" });

  const order = {
    orderId: `AA-MB-${Date.now().toString().slice(-6)}`,
    amount: orderAmount(items, promoCode),
    mbwayPhone: process.env.STORE_MBWAY_PHONE || DEFAULT_MBWAY_PHONE,
    customer: payload.customer || {},
    items: items.map(item => `${item.qty}x ${item.product.name} ${item.variant.color}`).join(" | ")
  };

  await notifySlack(order);

  return json(200, {
    orderId: order.orderId,
    amount: order.amount,
    mbwayPhone: order.mbwayPhone
  });
};
