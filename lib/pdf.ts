import PDFDocument from "pdfkit";
import { Readable } from "stream";

interface PDFData {
  websiteUrl: string;
  pageTitle: string;
  categories: any;
  plainEnglishAnalysis: string;
}

export function generateReportPDF(data: PDFData): Readable {
  const doc = new PDFDocument();

  // Header
  doc.fontSize(24).text("WebAudit Report", {
    align: "center",
  });
  doc.fontSize(12).text(`Website: ${data.websiteUrl}`, {
    align: "center",
  });
  doc.text(`Page Title: ${data.pageTitle}`, {
    align: "center",
  });
  doc.text(`Scan Date: ${new Date().toLocaleDateString()}`, {
    align: "center",
  });
  doc.moveDown(2);

  // Summary Section
  doc.fontSize(16).text("Accessibility Issues Summary", { underline: true });

  doc.fontSize(11);

  doc.text(`🔴 Errors: ${data.categories.error.count}`);
  doc.fillColor("#d32f2f");

  doc.text(`🟠 Contrast Errors: ${data.categories.contrast.count}`);
  doc.fillColor("#f57c00");

  doc.text(`🟡 Alerts: ${data.categories.alert.count}`);
  doc.fillColor("#fbc02d");

  doc.text(`✅ Features: ${data.categories.feature.count}`);
  doc.fillColor("#388e3c");

  doc.text(`📋 Structural Elements: ${data.categories.structure.count}`);
  doc.fillColor("#1976d2");

  doc.text(`♿ ARIA Issues: ${data.categories.aria.count}`);
  doc.fillColor("#7b1fa2");

  // Reset color to black
  doc.fillColor("#000000");

  const totalIssues =
    data.categories.error.count +
    data.categories.contrast.count +
    data.categories.alert.count +
    data.categories.feature.count +
    data.categories.structure.count +
    data.categories.aria.count;

  doc.moveDown(1);
  doc.fontSize(12).text(`Total Items Found: ${totalIssues}`);

  doc.moveDown(2);

  // Analysis Section
  doc.fontSize(16).text("Analysis & Recommendations", { underline: true });

  doc.fontSize(11).text(data.plainEnglishAnalysis);

  doc.moveDown(2);

  // Footer
  doc
    .fontSize(9)
    .text("WebAudit - Accessibility Scanning for Small Businesses", {
      align: "center",
    });
  doc.text("Questions? Email support@webaudit.io", { align: "center" });

  doc.end();

  return doc as unknown as Readable;
}
