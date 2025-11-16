import express from "express";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

router.post("/create-checkout-session", async (req, res) => {
  try {
    const { causeId, amount } = req.body;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: `Donation for Cause ${causeId}`,
            },
            unit_amount: amount * 100, // ₹ → paise
          },
          quantity: 1,
        },
      ],

      // 🔥 FRONTEND IS ON PORT 8080
      success_url: "http://localhost:8080/success",
      cancel_url: "http://localhost:8080/cancel",
    });

   return res.json({ url: session.url });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

export default router;
