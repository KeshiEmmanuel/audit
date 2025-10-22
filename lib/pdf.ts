import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

interface PDFData {
  categories: {
    error: { count: number };
    contrast: { count: number };
    alert: { count: number };
    feature: { count: number };
    structure: { count: number };
    aria: { count: number };
  };
  plainEnglishAnalysis: string;
}

const fontPath = path.join(
  process.cwd(),
  "public",
  "fonts",
  "Inter-Regular.ttf",
);
const boldFontPath = path.join(
  process.cwd(),
  "public",
  "fonts",
  "Inter-Bold.ttf",
);

let mainFont: Buffer;
let boldFont: Buffer;
try {
  mainFont = fs.readFileSync(fontPath);
  boldFont = fs.readFileSync(boldFontPath);
} catch (error) {
  console.error("Error reading font files:", error);
  throw new Error(`Failed to load fonts: ${fontPath}, ${boldFontPath}`);
}

export async function generateReportPDF(data: PDFData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 50, bottom: 50, left: 50, right: 50 },
      bufferPages: true,
      autoFirstPage: true,
      info: {
        Title: "WebAudit Accessibility Report",
        Author: "WebAudit",
        Subject: "Website Accessibility Audit",
        Creator: "WebAudit - webaudit.io",
      },
    });

    const chunks: Buffer[] = [];

    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", (err) => reject(err));

    // Fonts
    doc.registerFont("MainFont", mainFont);
    doc.registerFont("BoldFont", boldFont);

    // === PDF CONTENT ===
    const totalIssues =
      data.categories.error.count +
      data.categories.contrast.count +
      data.categories.alert.count +
      data.categories.feature.count +
      data.categories.structure.count +
      data.categories.aria.count;

    doc
      .font("BoldFont")
      .fontSize(32)
      .fillColor("#ff6b35")
      .text("WebAudit Report", { align: "center" });

    doc.moveDown(0.5);

    doc
      .font("MainFont")
      .fontSize(12)
      .fillColor("#999999")
      .text(
        `Scan Date: ${new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}`,
        { align: "center" },
      );

    doc.moveDown(2);

    doc
      .font("MainFont")
      .fontSize(14)
      .fillColor("#333333")
      .text(`Total Accessibility Issues: ${totalIssues}`, { align: "left" });

    doc.moveDown(1);
    doc
      .font("MainFont")
      .fontSize(12)
      .text("Plain English Analysis:")
      .moveDown(0.5)
      .font("MainFont")
      .fontSize(11)
      .fillColor("#555555")
      .text(data.plainEnglishAnalysis, { align: "justify" });

    // === END PDF ===
    doc.end();
  });
}
