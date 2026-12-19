"use client";

import { useEffect, useState } from "react";

// Visitors in India see rupees, UPI and Razorpay; everyone else sees dollars, cards and Stripe.
export type Market = {
  revenue: string;
  deposit: string;
  payVia: string;
  gateway: string;
  // Contact-form budget ranges, kept low while starting out. Raise them as real projects come in.
  budgets: string[];
};

const markets = {
  india: {
    revenue: "₹4.8L",
    deposit: "₹1,000",
    payVia: "UPI",
    gateway: "Razorpay",
    budgets: ["Under ₹5,000", "₹5,000 – ₹10,000", "₹10,000 – ₹20,000", "₹20,000 – ₹30,000", "Above ₹30,000"],
  },
  global: {
    revenue: "$12.2k",
    deposit: "$25",
    payVia: "card",
    gateway: "Stripe",
    budgets: ["Under $100", "$100 – $200", "$200 – $400", "$400 – $600", "Above $600"],
  },
} satisfies Record<string, Market>;

export function useMarket(): Market {
  // Server render uses the global copy and swaps right after mount, before anything has faded in.
  const [market, setMarket] = useState<Market>(markets.global);
  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta" || navigator.language.endsWith("-IN")) {
      setMarket(markets.india);
    }
  }, []);
  return market;
}
