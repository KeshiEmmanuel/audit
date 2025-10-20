import { createCheckout, getOrder, listOrders, PAYMENT_CONFIG } from "./config";
import { PaymentError } from "./error";

export interface CheckoutSessionData {
  email: string;
  website_url: string;
  name?: string;
  custom_data?: Record<string, any>;
}

export interface CheckoutSession {
  id: string;
  url: string;
  expiresAt: string;
}

export class PaymentService {
  /**
   * Create a checkout session for a website audit scan
   */
  static async createCheckoutSession(
    data: CheckoutSessionData,
  ): Promise<CheckoutSession> {
    try {
      console.log("[Payment] Creating checkout session for:", data.email);

      const { data: checkout, error } = await createCheckout(
        PAYMENT_CONFIG.storeId,
        PAYMENT_CONFIG.variantId,
        {
          checkoutData: {
            email: data.email,
            name: data.name || "Customer",
            custom: {
              website_url: data.website_url,
              user_email: data.email,
              ...data.custom_data,
            },
          },
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          productOptions: {
            redirectUrl: `${PAYMENT_CONFIG.siteUrl}/success`,
          },
        },
      );

      if (error || !checkout) {
        throw new Error(
          error?.message || "Invalid response from Lemon Squeezy API",
        );
      }

      console.log("[Payment] Checkout session created:", checkout.data.id);

      return {
        id: checkout.data.id,
        url: checkout.data.attributes.url,
        expiresAt: checkout.data.attributes.expires_at as string,
      };
    } catch (error) {
      console.error("[Payment] Error creating checkout:", error);
      throw new PaymentError(
        "Failed to create checkout session",
        "CHECKOUT_CREATION_FAILED",
        error,
      );
    }
  }

  /**
   * Verify webhook signature for security
   */
  static verifyWebhookSignature(payload: string, signature: string): boolean {
    try {
      const crypto = require("crypto");
      const hash = crypto
        .createHmac("sha256", PAYMENT_CONFIG.webhookSecret)
        .update(payload)
        .digest("hex");

      const isValid = hash === signature;
      console.log(
        "[Payment] Webhook signature verification:",
        isValid ? "PASS" : "FAIL",
      );
      return isValid;
    } catch (error) {
      console.error("[Payment] Error verifying webhook:", error);
      return false;
    }
  }

  /**
   * Process completed order webhook
   */
  static parseOrderEvent(event: any): OrderData {
    const order = event.data;
    const attributes = order.attributes;
    const meta = event.meta;

    return {
      orderId: order.id,
      user_email: attributes.user_email,
      customerName: attributes.customer_name || "Customer",
      amount: attributes.total,
      currency: attributes.currency,
      status: attributes.status,
      websiteUrl: meta.custom_data?.website_url || "",
      createdAt: attributes.created_at,
      metadata: attributes.custom_data || {},
    };
  }

  /**
   * Retrieve order details from Lemon Squeezy
   */
  static async getOrderDetails(orderId: string) {
    try {
      const { data, error } = await getOrder(orderId);

      if (error) {
        throw new Error(error.message);
      }

      return data;
    } catch (error) {
      console.error("[Payment] Error retrieving order:", error);
      throw new PaymentError(
        "Failed to retrieve order details",
        "ORDER_RETRIEVAL_FAILED",
        error,
      );
    }
  }

  /**
   * List all orders for a customer
   */
  static async getCustomerOrders(email: string) {
    try {
      const { data, error } = await listOrders({
        filter: { userEmail: email },
      });

      if (error) {
        throw new Error(error.message);
      }

      return data || [];
    } catch (error) {
      console.error("[Payment] Error listing orders:", error);
      throw new PaymentError(
        "Failed to retrieve customer orders",
        "ORDERS_LIST_FAILED",
        error,
      );
    }
  }
}

export interface OrderData {
  orderId: string;
  user_email: string;
  customerName: string;
  amount: number;
  currency: string;
  status: string;
  websiteUrl: string;
  createdAt: string;
  metadata: Record<string, any>;
}
