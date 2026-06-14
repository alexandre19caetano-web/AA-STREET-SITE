function json(statusCode, body) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  };
}

function stripeAuthHeader() {
  return `Basic ${Buffer.from(`${process.env.STRIPE_SECRET_KEY}:`).toString("base64")}`;
}

exports.handler = async function handler(event) {
  const sessionId = event.queryStringParameters?.session_id;
  if (!sessionId) return json(400, { error: "session_id is required" });
  if (!process.env.STRIPE_SECRET_KEY) return json(500, { error: "STRIPE_SECRET_KEY is missing" });

  const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
    headers: { Authorization: stripeAuthHeader() }
  });
  const session = await response.json();
  if (!response.ok) return json(400, { error: session.error?.message || "Could not retrieve session" });

  return json(200, {
    id: session.id,
    status: session.status,
    payment_status: session.payment_status,
    amount: session.amount_total,
    order_id: session.metadata?.order_id || session.client_reference_id
  });
};
