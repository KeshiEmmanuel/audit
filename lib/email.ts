import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

if (!process.env.RESEND_API_KEY) {
  console.error("❌ RESEND_API_KEY is not set in .env.local");
}

export async function sendReportEmail(
  to: string,
  pdfBuffer: Buffer | null,
  isError: boolean = false,
): Promise<void> {
  try {
    console.log("[Email] Sending report to:", to);

    if (isError || !pdfBuffer) {
      await resend.emails.send({
        from: "WebAudit <onboarding@resend.dev>",
        to,
        subject: "WebAudit Scan - Error",
        html: `
          <h2>Oops!</h2>
          <p>We encountered an issue scanning your website. This sometimes happens if:</p>
          <ul>
            <li>Your website is down or too slow</li>
            <li>The URL is invalid</li>
            <li>Your server is blocking our scanner</li>
          </ul>
          <p>Please reply to this email and we'll help!</p>
          <p>— The WebAudit Team</p>
        `,
      });

      console.log("[Email] Error notification sent to:", to);
      return;
    }

    await resend.emails.send({
      from: "WebAudit <onboarding@resend.dev>",
      to,
      subject: "🎉 Your WebAudit Report is Ready!",
      html: `
        <h2>Your Website Scan is Complete</h2>
        <p>Download your accessibility audit report below.</p>
        <p><strong>Next Steps:</strong></p>
        <ol>
          <li>Download the attached PDF</li>
          <li>Share with your developer</li>
          <li>Fix violations (our report shows exactly how)</li>
          <li>Sleep better at night ✨</li>
        </ol>
        <p>Questions? Reply to this email.</p>
        <p>— The WebAudit Team</p>
      `,
      attachments: [
        {
          filename: "WebAudit-Report.pdf",
          content: pdfBuffer,
        },
      ],
    });

    console.log("[Email] ✅ Report sent successfully to:", to);
  } catch (error) {
    console.error("[Email] ❌ Error sending email:", error);
    throw error;
  }
}
