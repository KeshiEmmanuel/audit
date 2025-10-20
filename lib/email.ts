import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendReportEmail(
  to: string,
  pdfBuffer: Buffer | null,
  isError: boolean = false,
): Promise<void> {
  if (isError) {
    await resend.emails.send({
      from: "noreply@webaudit.io",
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
      `,
    });
    return;
  }

  await resend.emails.send({
    from: "noreply@webaudit.io",
    to,
    subject: "🎉 Your WebAudit Report is Ready!",
    html: `
      <h2>Your Website Scan is Complete</h2>
      <p>Download your accessibility audit report below.</p>
      <p>
        <strong>Next Steps:</strong>
        <ol>
          <li>Download the attached PDF</li>
          <li>Share with your developer</li>
          <li>Fix violations (our report shows exactly how)</li>
          <li>Sleep better at night ✨</li>
        </ol>
      </p>
      <p>Questions? Reply to this email.</p>
      <p>— The WebAudit Team</p>
    `,
    attachments: [
      {
        filename: "WebAudit-Report.pdf",
        content: pdfBuffer?.toString("base64"),
      },
    ],
  });
}
