// Vercel serverless function: GET /api/order?session_id=cs_...
// Used by success.html. Returns { code, name, packs, tiers } only for a paid Checkout Session.
const Stripe = require("stripe");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.STRIPE_SECRET_KEY) {
    return res.status(500).json({ error: "Payments aren't set up yet (missing Stripe key)." });
  }
  const id = req.query && req.query.session_id;
  if (typeof id !== "string" || !/^cs_[A-Za-z0-9_]+$/.test(id)) {
    return res.status(400).json({ error: "Missing order." });
  }
  try {
    const s = await Stripe(process.env.STRIPE_SECRET_KEY).checkout.sessions.retrieve(id, { expand: ["line_items"] });
    // "no_payment_required" = a 100%-off code; still a real order.
    if (s.payment_status !== "paid" && s.payment_status !== "no_payment_required") {
      return res.status(404).json({ error: "Payment not found." });
    }
    const ship = (s.collected_information && s.collected_information.shipping_details) || s.shipping_details;
    return res.status(200).json({
      code: (s.metadata && s.metadata.order_code) || null,
      name: (s.customer_details && s.customer_details.name) || (ship && ship.name) || null,
      packs: Number(s.metadata && s.metadata.packs) || null, // null for orders placed before this was recorded
      // Line items are named "<shop> — <tier label>" in api/checkout.js.
      tiers: s.line_items.data.map((l) => ({
        label: l.description.split(" — ").pop(), qty: l.quantity, unitCents: l.price.unit_amount,
      })),
    });
  } catch (err) {
    console.error("Stripe error:", err && err.message);
    return res.status(404).json({ error: "Payment not found." });
  }
};
