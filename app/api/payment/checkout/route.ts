import { NextRequest, NextResponse } from "next/server";
import { PaymentService, CheckoutSessionData } from "@/lib/payment/service";
import { PaymentError } from "@/lib/payment/error";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { website_url, user_email, user_name } = body;

    // Validate input
    if (!website_url || !user_email) {
      return NextResponse.json(
        {
          error: "Missing required fields: website_url, user_email",
          code: "VALIDATION_ERROR",
        },
        { status: 400 },
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user_email)) {
      return NextResponse.json(
        { error: "Invalid email format", code: "INVALID_EMAIL" },
        { status: 400 },
      );
    }

    // Validate URL format
    try {
      new URL(
        website_url.startsWith("http") ? website_url : `https://${website_url}`,
      );
    } catch {
      return NextResponse.json(
        { error: "Invalid website URL", code: "INVALID_URL" },
        { status: 400 },
      );
    }

    // Create checkout session
    const checkoutData: CheckoutSessionData = {
      email: user_email.toLowerCase().trim(),
      website_url: website_url.toLowerCase().trim(),
      name: user_name?.trim() || "Customer",
    };

    const session = await PaymentService.createCheckoutSession(checkoutData);

    return NextResponse.json(
      {
        success: true,
        checkoutUrl: session.url,
        sessionId: session.id,
      },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof PaymentError) {
      return NextResponse.json(
        { error: error.message, code: error.code },
        { status: 500 },
      );
    }

    console.error("[API] Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error", code: "INTERNAL_ERROR" },
      { status: 500 },
    );
  }
}
