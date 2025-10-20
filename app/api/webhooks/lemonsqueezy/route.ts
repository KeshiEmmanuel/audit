import { NextRequest, NextResponse } from "next/server";
import { PaymentService } from "@/lib/payment/service";

import { generateReportPDF } from "@/lib/pdf";
import { sendReportEmail } from "@/lib/email";
import { Readable } from "stream";
import { scanWebsiteWave } from "@/utils";
import { translateViolationsToPlainEnglish } from "@/lib";
import { mockData } from "@/utils/data";

/**
 * POST /api/webhooks/lemonsqueezy
 * Handles Lemon Squeezy webhook events (payment completion, etc.)
 *
 * Security: Verifies webhook signature before processing
 */
export async function POST(req: NextRequest) {
  const startTime = Date.now();

  try {
    // Get raw payload for signature verification
    const payload = await req.text();
    const signature = req.headers.get("x-signature") || "";

    console.log("[Webhook] Received event, verifying signature...");

    // Verify webhook signature
    if (!PaymentService.verifyWebhookSignature(payload, signature)) {
      console.error("[Webhook] Signature verification failed");
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    // Parse event
    const event = JSON.parse(payload);
    const eventName = event.meta.event_name;

    console.log("[Webhook] Event verified:", eventName);

    // Handle order.created event
    if (eventName === "order_created") {
      const orderData = PaymentService.parseOrderEvent(event);

      console.log("[Webhook] Processing order:", {
        orderId: orderData.orderId,
        email: orderData.user_email,
        website: orderData.websiteUrl,
      });

      // Trigger audit scan in background
      processAuditScan(orderData).catch((error) => {
        console.error("[Webhook] Background scan failed:", error);
        // Send error email to customer
        sendReportEmail(orderData.user_email, null, true).catch(console.error);
      });

      // Return success immediately (don't wait for scan)
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // Log other events for monitoring
    console.log("[Webhook] Unhandled event type:", eventName);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("[Webhook] Error processing:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 },
    );
  }
}

/**
 * Background function to process audit scan
 * Runs independently of webhook response
 */
async function processAuditScan(orderData: any) {
  try {
    console.log("[Scan] Starting audit for:", orderData.user_email);

    // 1. Scan website
    // await scanWebsiteWave(orderData.websiteUrl);
    const waveResults = mockData;
    console.log("[Scan] WAVE scan complete:", {
      errors: waveResults.categories.error.count,
      total: Object.values(waveResults.categories).reduce(
        (sum: number, cat: any) => sum + cat.count,
        0,
      ),
    });

    // 2. Generate analysis
    const analysis = await translateViolationsToPlainEnglish(
      waveResults.categories,
    );
    console.log("[Scan] Analysis generated");
    console.log({
      websiteUrl: waveResults.statistics.pageurl,
      pageTitle: waveResults.statistics.pagetitle,
      categories: waveResults.categories,
      plainEnglishAnalysis: analysis,
    });
    // 3. Generate PDF
    const pdfStream = generateReportPDF({
      websiteUrl: waveResults.statistics.pageurl,
      pageTitle: waveResults.statistics.pagetitle,
      categories: waveResults.categories,
      plainEnglishAnalysis: analysis,
    });

    const pdfBuffer = await streamToBuffer(pdfStream);
    console.log("[Scan] PDF generated");

    // 4. Send email
    await sendReportEmail(orderData.email, pdfBuffer);
    console.log("[Scan] Email sent to:", orderData.email);

    // 5. Log success
    console.log("[Scan] Audit complete for order:", orderData.orderId);
  } catch (error) {
    console.error("[Scan] Error during audit:", error);
    throw error;
  }
}
async function streamToBuffer(stream: Readable): Promise<Buffer> {
  const chunks: Uint8Array[] = [];
  for await (const chunk of stream) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
