// Serverless function for Stripe Checkout
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.status(200).setHeader("Access-Control-Allow-Origin", "*");
    res.status(200).setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.status(200).setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const stripeKey = process.env.STRIPE_SECRET_KEY;
  let priceId = process.env.STRIPE_PRICE_ID;

  // Parse body for tier-specific price
  try {
    if (req.headers["content-type"] && req.headers["content-type"].includes("application/json")) {
      let body = "";
      req.on("data", chunk => body += chunk);
      req.on("end", () => {
        const parsed = JSON.parse(body || "{}");
        if (parsed.priceId && ["price_starter", "price_pro", "price_enterprise"].includes(parsed.priceId)) {
          priceId = process.env[`STRIPE_PRICE_ID_${parsed.priceId.replace("price_", "").toUpperCase()}`] || priceId;
        }
        createCheckout(stripeKey, priceId, res);
      });
    } else {
      createCheckout(stripeKey, priceId, res);
    }
  } catch (e) {
    res.status(500).json({ error: "Bad request" });
  }
}

async function createCheckout(stripeKey, priceId, res) {
  if (!stripeKey || !priceId || priceId === "PASTE_PRICE_ID_HERE") {
    res.status(500).json({
      error: "Stripe not configured. Set STRIPE_SECRET_KEY and STRIPE_PRICE_ID in env.",
    });
    return;
  }

  const stripe = (await import("stripe")).default;
  const client = stripe(stripeKey);

  try {
    const session = await client.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: "https://createshinns.com/success.html",
      cancel_url: "https://createshinns.com/",
    });

    res.status(200).setHeader("Access-Control-Allow-Origin", "*");
    return res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err);
    res.status(500).json({ error: err.message });
  }
}