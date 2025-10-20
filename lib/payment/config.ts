import {
  lemonSqueezySetup,
  createCheckout,
  getOrder,
  listOrders,
} from "@lemonsqueezy/lemonsqueezy.js";

const validatePaymentConfig = () => {
  const required = [
    "LEMON_SQUEEZY_API_KEY",
    "LEMON_SQUEEZY_STORE_ID",
    "LEMON_SQUEEZY_VARIANT_ID",
    "LEMON_SQUEEZY_WEBHOOK_SECRET",
  ];

  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(`Missing payment config: ${missing.join(", ")}`);
  }
};

validatePaymentConfig();

// Initialize Lemon Squeezy SDK
lemonSqueezySetup({
  apiKey: process.env.LEMON_SQUEEZY_API_KEY!,
  onError: (error) => {
    console.error("[Lemon Squeezy] API Error:", error);
  },
});

export const PAYMENT_CONFIG = {
  storeId: parseInt(process.env.LEMON_SQUEEZY_STORE_ID!),
  variantId: parseInt(process.env.LEMON_SQUEEZY_VARIANT_ID!),
  webhookSecret: process.env.LEMON_SQUEEZY_WEBHOOK_SECRET!,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};
export { createCheckout, getOrder, listOrders };
