const crypto = require("crypto");

function verifyStripeSignature(payload, signatureHeader, secret) {
  if (!signatureHeader || !secret) return false;
  const parts = Object.fromEntries(signatureHeader.split(",").map(part => {
    const [key, value] = part.split("=");
    return [key, value];
  }));
  const timestamp = parts.t;
  const signature = parts.v1;
  if (!timestamp || !signature) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}.${payload}`, "utf8")
    .digest("hex");
  const sent = Buffer.from(signature);
  const computed = Buffer.from(expected);
  if (sent.length !== computed.length) return false;
  return crypto.timingSafeEqual(sent, computed);
}

async function notifySlack(session) {
  if (!process.env.SLACK_WEBHOOK_URL) return;
  const amount = typeof session.amount_total === "number" ? `${(session.amount_total / 100).toFixed(2)} EUR` : "valor indisponível";
  const items = session.metadata?.items || "itens indisponíveis";
  await fetch(process.env.SLACK_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: `Nova encomenda paga na A&A STREET\nPedido: ${session.metadata?.order_id || session.client_reference_id}\nTotal: ${amount}\nPeças: ${items}`
    })
  });
}

exports.handler = async function handler(event) {
  const payload = event.isBase64Encoded ? Buffer.from(event.body, "base64").toString("utf8") : event.body;
  const signature = event.headers["stripe-signature"] || event.headers["Stripe-Signature"];

  if (!verifyStripeSignature(payload, signature, process.env.STRIPE_WEBHOOK_SECRET)) {
    return { statusCode: 400, body: "Invalid signature" };
  }

  const stripeEvent = JSON.parse(payload);
  if (stripeEvent.type === "checkout.session.completed") {
    await notifySlack(stripeEvent.data.object);
  }

  return { statusCode: 200, body: "ok" };
};
