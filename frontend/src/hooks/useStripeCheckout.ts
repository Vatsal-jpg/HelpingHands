"use client";
import { loadStripe } from "@stripe/stripe-js";
import { useState } from "react";

export const useStripeCheckout = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const redirectToCheckout = async (causeId: number, amount: number) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        "http://localhost:5001/api/payments/create-checkout-session",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ causeId, amount }),
        }
      );

      const session = await res.json();
      if (!session.url) throw new Error("Failed to create Stripe session");

      // ✔ NEW STRIPE REDIRECT METHOD
      window.location.href = session.url;

    } catch (err: any) {
      console.error("Stripe Error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { redirectToCheckout, loading, error };
};
