import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { BRAND, RRI_FRAMEWORK_STAGES } from "@/lib/data/seed";
import { renderReportPdfHtml } from "@/lib/pdf/template";
import type { Collection, Report } from "@/lib/types";

const execFileAsync = promisify(execFile);

const BASE_DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "rri-data")
  : path.join(process.cwd(), ".data");
const PRIVATE_PDF_DIR = path.join(BASE_DATA_DIR, "private-pdfs");
const CUSTOM_PDF_DIR = path.join(BASE_DATA_DIR, "uploads");

function findHeadlessBrowserExecutable(): string | null {
  const candidates = [
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(/*turbopackIgnore: true*/ candidate)) return candidate;
  }
  return null;
}

function toAsciiSafe(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapLines(text: string, maxChars = 78): string[] {
  const words = toAsciiSafe(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length > maxChars) {
      if (current) lines.push(current);
      current = w;
    } else {
      current = current ? `${current} ${w}` : w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildFallbackPdfBuffer(
  report: Report,
  collection: Collection | null,
  variant: "sample" | "full"
): Buffer {
  const colLabel = collection ? `${collection.code} - ${collection.title}` : report.collectionSlug;

  // Page 1: Editorial Cover with Deep Navy top band, vector ЯR mark, Crimson rule & metadata box
  let page1 = "";
  // Top accent band (#14253A)
  page1 += "0.078 0.145 0.227 rg 0 806 595 36 re f\n";
  // Architectural ЯR vector box at top-left
  page1 += "0.078 0.145 0.227 rg 54 734 34 34 re f\n";
  page1 += "1 1 1 RG 1.4 w 71 741 m 71 761 l S\n";
  page1 += "1 1 1 RG 1.4 w 71 761 m 61 761 l 61 752 l 71 752 l S 66 752 m 60 741 l S\n";
  page1 += "1 1 1 RG 1.4 w 71 761 m 81 761 l 81 752 l 71 752 l S 76 752 m 82 741 l S\n";
  page1 += "0.62 0.106 0.106 rg 69.5 739 3 3 re f\n";
  // Hairline header rule
  page1 += "0.078 0.145 0.227 RG 0.8 w 54 720 m 541 720 l S\n";
  // Crimson divider under title block
  page1 += "0.62 0.106 0.106 rg 54 530 110 2.5 re f\n";
  // Warm Ivory callout box
  page1 += "0.918 0.898 0.855 rg 54 210 487 95 re f\n";
  page1 += "0.62 0.106 0.106 rg 54 210 3 95 re f\n";
  // Footer rule
  page1 += "0.078 0.145 0.227 RG 0.8 w 54 90 m 541 90 l S\n";

  page1 += "BT\n";
  page1 += "0.078 0.145 0.227 rg /F2 13 Tf 1 0 0 1 98 754 Tm (Rahmani-Roudes) Tj\n";
  page1 += "0.62 0.106 0.106 rg /F2 9 Tf 1 0 0 1 98 740 Tm (Insights) Tj\n";
  page1 += "0.396 0.482 0.553 rg /F1 8 Tf 1 0 0 1 360 748 Tm (" +
    (variant === "sample" ? "FREE SAMPLE EXCERPT · DEMO" : "INSTITUTIONAL EDITION") +
    ") Tj\n";
  page1 += `0.62 0.106 0.106 rg /F2 9 Tf 1 0 0 1 54 665 Tm (COLLECTION ${toAsciiSafe(colLabel.toUpperCase())}) Tj\n`;

  let y1 = 632;
  for (const line of wrapLines(report.title, 34)) {
    page1 += `0.078 0.145 0.227 rg /F2 24 Tf 1 0 0 1 54 ${y1} Tm (${line}) Tj\n`;
    y1 -= 30;
  }
  y1 -= 6;
  for (const line of wrapLines(report.subtitle, 68)) {
    page1 += `0.188 0.204 0.231 rg /F1 12 Tf 1 0 0 1 54 ${y1} Tm (${line}) Tj\n`;
    y1 -= 17;
  }
  page1 += "0.078 0.145 0.227 rg /F2 9 Tf 1 0 0 1 68 286 Tm (INSTITUTIONAL SCOPE & TRANSPARENCY NOTICE) Tj\n";
  page1 += "0.188 0.204 0.231 rg /F1 9.5 Tf 1 0 0 1 68 266 Tm (Formatted to the 11-section Rahmani-Roudes Insights monograph standard.) Tj\n";
  page1 += "0.188 0.204 0.231 rg /F1 9.5 Tf 1 0 0 1 68 250 Tm (No fabricated company statistics or invented case study claims are presented.) Tj\n";
  page1 += `0.396 0.482 0.553 rg /F1 8.5 Tf 1 0 0 1 68 228 Tm (Format: ${toAsciiSafe(report.format)}) Tj\n`;
  page1 += `0.396 0.482 0.553 rg /F1 8 Tf 1 0 0 1 54 70 Tm (Rahmani-Roudes Insights - ${toAsciiSafe(BRAND.tagline)}) Tj\n`;
  page1 += "ET\n";

  // Page 2: Executive Summary & Strategic Questions + RRI Framework
  let page2 = "0.078 0.145 0.227 RG 0.8 w 54 790 m 541 790 l S\n";
  page2 += "0.62 0.106 0.106 rg 54 755 487 1.5 re f\n";
  page2 += "BT\n";
  page2 += "0.396 0.482 0.553 rg /F1 8 Tf 1 0 0 1 54 800 Tm (Rahmani-Roudes Insights) Tj\n";
  page2 += "0.078 0.145 0.227 rg /F2 15 Tf 1 0 0 1 54 764 Tm (02. Executive Summary & Strategic Questions) Tj\n";
  let y2 = 732;
  for (const line of wrapLines(report.editorialPresentation, 84)) {
    page2 += `0.188 0.204 0.231 rg /F1 10.5 Tf 1 0 0 1 54 ${y2} Tm (${line}) Tj\n`;
    y2 -= 15;
  }
  y2 -= 12;
  page2 += `0.078 0.145 0.227 rg /F2 11 Tf 1 0 0 1 54 ${y2} Tm (Core Questions Addressed) Tj\n`;
  y2 -= 18;
  for (const q of report.questionsAnswered) {
    for (const line of wrapLines(`- ${q}`, 82)) {
      page2 += `0.188 0.204 0.231 rg /F1 10 Tf 1 0 0 1 60 ${y2} Tm (${line}) Tj\n`;
      y2 -= 14;
    }
    y2 -= 3;
  }
  y2 -= 12;
  page2 += `0.078 0.145 0.227 rg /F2 11 Tf 1 0 0 1 54 ${y2} Tm (RRI 5-Stage Research Framework) Tj\n`;
  y2 -= 18;
  for (const s of RRI_FRAMEWORK_STAGES) {
    for (const line of wrapLines(`${s.code} ${s.step} (${s.verb}): ${s.description}`, 82)) {
      if (y2 < 70) break;
      page2 += `0.188 0.204 0.231 rg /F1 9.5 Tf 1 0 0 1 60 ${y2} Tm (${line}) Tj\n`;
      y2 -= 13;
    }
    y2 -= 4;
  }
  page2 += "0.396 0.482 0.553 rg /F1 8 Tf 1 0 0 1 54 48 Tm (Page 2 - Rahmani-Roudes Insights) Tj\nET\n";

  // Page 3: Key Takeaways & Recommendations
  let page3 = "0.078 0.145 0.227 RG 0.8 w 54 790 m 541 790 l S\n";
  page3 += "0.62 0.106 0.106 rg 54 755 487 1.5 re f\n";
  page3 += "BT\n";
  page3 += "0.396 0.482 0.553 rg /F1 8 Tf 1 0 0 1 54 800 Tm (Rahmani-Roudes Insights) Tj\n";
  page3 += "0.078 0.145 0.227 rg /F2 15 Tf 1 0 0 1 54 764 Tm (03. Key Takeaways & Governance Recommendations) Tj\n";
  let y3 = 732;
  for (const k of report.keyTakeaways) {
    for (const line of wrapLines(`* ${k}`, 82)) {
      page3 += `0.188 0.204 0.231 rg /F1 10 Tf 1 0 0 1 60 ${y3} Tm (${line}) Tj\n`;
      y3 -= 14;
    }
    y3 -= 4;
  }
  y3 -= 14;
  page3 += `0.078 0.145 0.227 rg /F2 11 Tf 1 0 0 1 54 ${y3} Tm (Target Executive Audience) Tj\n`;
  y3 -= 16;
  page3 += `0.188 0.204 0.231 rg /F1 10 Tf 1 0 0 1 60 ${y3} Tm (${toAsciiSafe(report.targetAudience.join(" | "))}) Tj\n`;
  y3 -= 26;
  const recs = report.customSections?.recommendations || [
    "Establish explicit decision-rights boundaries before scaling workflow automation.",
    "Align accountability and funding around cross-functional value streams.",
    "Maintain transparent telemetry and human-in-the-loop checkpoints.",
  ];
  page3 += `0.078 0.145 0.227 rg /F2 11 Tf 1 0 0 1 54 ${y3} Tm (Executive Recommendations) Tj\n`;
  y3 -= 18;
  for (const r of recs) {
    for (const line of wrapLines(`- ${r}`, 82)) {
      page3 += `0.188 0.204 0.231 rg /F1 10 Tf 1 0 0 1 60 ${y3} Tm (${line}) Tj\n`;
      y3 -= 14;
    }
    y3 -= 4;
  }
  page3 += "0.396 0.482 0.553 rg /F1 8 Tf 1 0 0 1 54 48 Tm (Page 3 - Rahmani-Roudes Insights) Tj\nET\n";

  const objects: string[] = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n",
    "2 0 obj << /Type /Pages /Kids [3 0 R 4 0 R 5 0 R] /Count 3 >> endobj\n",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 6 0 R /F2 7 0 R >> >> /Contents 8 0 R >> endobj\n",
    "4 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 6 0 R /F2 7 0 R >> >> /Contents 9 0 R >> endobj\n",
    "5 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 6 0 R /F2 7 0 R >> >> /Contents 10 0 R >> endobj\n",
    "6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n",
    "7 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj\n",
    `8 0 obj << /Length ${Buffer.byteLength(page1, "utf8")} >> stream\n${page1}endstream\nendobj\n`,
    `9 0 obj << /Length ${Buffer.byteLength(page2, "utf8")} >> stream\n${page2}endstream\nendobj\n`,
    `10 0 obj << /Length ${Buffer.byteLength(page3, "utf8")} >> stream\n${page3}endstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, "utf8");
}

export async function generateOrGetReportPdf(
  report: Report,
  collection: Collection | null,
  variant: "sample" | "full"
): Promise<{ filePath: string; filename: string; mimeType: "application/pdf" }> {
  fs.mkdirSync(PRIVATE_PDF_DIR, { recursive: true });
  fs.mkdirSync(CUSTOM_PDF_DIR, { recursive: true });

  if (variant === "full" && report.customPdfFilename) {
    const customPath = path.join(CUSTOM_PDF_DIR, path.basename(report.customPdfFilename));
    if (fs.existsSync(customPath)) {
      return {
        filePath: customPath,
        filename: `${report.slug}.pdf`,
        mimeType: "application/pdf",
      };
    }
  }

  const pdfFilename = `${report.slug}-${variant}.pdf`;
  const pdfPath = path.join(PRIVATE_PDF_DIR, pdfFilename);
  const htmlPath = path.join(PRIVATE_PDF_DIR, `${report.slug}-${variant}.html`);
  const outFilename = `${report.slug}-${variant === "sample" ? "free-sample" : "edition"}.pdf`;

  const browser = findHeadlessBrowserExecutable();
  if (browser) {
    try {
      const html = renderReportPdfHtml(report, collection, variant);
      fs.writeFileSync(htmlPath, html, "utf8");
      const fileUrl = `file:///${htmlPath.replace(/\\/g, "/")}`;
      await execFileAsync(
        browser,
        [
          "--headless",
          "--disable-gpu",
          "--no-sandbox",
          "--no-pdf-header-footer",
          `--print-to-pdf=${pdfPath}`,
          fileUrl,
        ],
        { timeout: 30000 }
      );
      if (fs.existsSync(pdfPath)) {
        return {
          filePath: pdfPath,
          filename: outFilename,
          mimeType: "application/pdf",
        };
      }
    } catch {
      /* fall through to pure-JS multi-page PDF fallback */
    }
  }

  const fallbackBuffer = buildFallbackPdfBuffer(report, collection, variant);
  fs.writeFileSync(pdfPath, fallbackBuffer);
  return {
    filePath: pdfPath,
    filename: outFilename,
    mimeType: "application/pdf",
  };
}

export function saveUploadedPdf(reportSlug: string, bytes: Buffer): string {
  fs.mkdirSync(CUSTOM_PDF_DIR, { recursive: true });
  const safeSlug = reportSlug.replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  const filename = `${safeSlug}-${Date.now()}.pdf`;
  const dest = path.join(CUSTOM_PDF_DIR, filename);
  fs.writeFileSync(dest, bytes);
  return filename;
}
