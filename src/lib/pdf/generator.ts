import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { RRI_FRAMEWORK_STAGES } from "@/lib/data/seed";
import { renderReportPdfHtml } from "@/lib/pdf/template";
import type { Collection, Report } from "@/lib/types";

const execFileAsync = promisify(execFile);

const BASE_DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "rri-data")
  : path.join(process.cwd(), ".data");
const PRIVATE_PDF_DIR = path.join(BASE_DATA_DIR, "private-pdfs");
const CUSTOM_PDF_DIR = path.join(BASE_DATA_DIR, "uploads");
const PREBUILT_PDF_DIR = path.join(process.cwd(), "src", "lib", "pdf", "prebuilt");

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

  // F1 = Helvetica, F2 = Helvetica-Bold, F3 = Times-Roman, F4 = Times-Bold
  // Page 1: Editorial Cover with Deep Navy top band, Crimson bar, RR crest, SCQA framing & Scope notice
  let page1 = "";
  page1 += "0.078 0.145 0.227 rg 0 808 595 34 re f\n";
  page1 += "0.078 0.145 0.227 rg 54 734 36 36 re f\n";
  page1 += "0.62 0.106 0.106 rg 54 734 36 3.5 re f\n";
  page1 += "0.078 0.145 0.227 RG 1 w 54 720 m 541 720 l S\n";
  page1 += "0.62 0.106 0.106 rg 54 534 115 2.5 re f\n";
  // SCQA Executive Framing Box
  page1 += "0.988 0.984 0.973 rg 54 345 487 125 re f\n";
  page1 += "0.078 0.145 0.227 rg 54 467 487 3 re f\n";
  page1 += "0.831 0.808 0.761 RG 0.8 w 54 345 487 125 re S\n";
  // Transparency Notice Box
  page1 += "0.965 0.957 0.933 rg 54 215 487 98 re f\n";
  page1 += "0.62 0.106 0.106 rg 54 215 3 98 re f\n";
  page1 += "0.078 0.145 0.227 RG 0.8 w 54 90 m 541 90 l S\n";

  page1 += "BT\n";
  page1 += "1 1 1 rg /F4 13 Tf 1 0 0 1 62 748 Tm (RR) Tj\n";
  page1 += "0.078 0.145 0.227 rg /F4 13.5 Tf 1 0 0 1 99 755 Tm (Rahmani-Roudes) Tj\n";
  page1 += "0.62 0.106 0.106 rg /F2 8 Tf 1 0 0 1 99 741 Tm (I N S I G H T S) Tj\n";
  page1 += "0.396 0.482 0.553 rg /F2 7.5 Tf 1 0 0 1 358 748 Tm (" +
    (variant === "sample" ? "FREE EXECUTIVE EXCERPT · DEMO" : "INSTITUTIONAL EDITION") +
    ") Tj\n";
  page1 += `0.62 0.106 0.106 rg /F2 8.5 Tf 1 0 0 1 54 670 Tm (COLLECTION ${toAsciiSafe(colLabel.toUpperCase())}) Tj\n`;

  let y1 = 636;
  for (const line of wrapLines(report.title, 32)) {
    page1 += `0.078 0.145 0.227 rg /F4 25 Tf 1 0 0 1 54 ${y1} Tm (${line}) Tj\n`;
    y1 -= 30;
  }
  y1 -= 6;
  for (const line of wrapLines(report.subtitle, 68)) {
    page1 += `0.208 0.263 0.314 rg /F3 12 Tf 1 0 0 1 54 ${y1} Tm (${line}) Tj\n`;
    y1 -= 16;
  }

  page1 += "0.62 0.106 0.106 rg /F2 7.5 Tf 1 0 0 1 66 450 Tm (PYRAMID SYNTHESIS - EXECUTIVE FRAMING (SCQA)) Tj\n";
  page1 += "0.078 0.145 0.227 rg /F2 8 Tf 1 0 0 1 66 430 Tm (01. SITUATION) Tj\n";
  page1 += "0.208 0.263 0.314 rg /F1 8 Tf 1 0 0 1 66 416 Tm (Operating velocity is accelerating faster) Tj\n";
  page1 += "0.208 0.263 0.314 rg /F1 8 Tf 1 0 0 1 66 404 Tm (than multi-tier annual approval cycles.) Tj\n";
  page1 += "0.078 0.145 0.227 rg /F2 8 Tf 1 0 0 1 226 430 Tm (02. COMPLICATION) Tj\n";
  page1 += "0.208 0.263 0.314 rg /F1 8 Tf 1 0 0 1 226 416 Tm (Legacy pyramids accumulate latency when) Tj\n";
  page1 += "0.208 0.263 0.314 rg /F1 8 Tf 1 0 0 1 226 404 Tm (human and agentic loops run in parallel.) Tj\n";
  page1 += "0.078 0.145 0.227 rg /F2 8 Tf 1 0 0 1 386 430 Tm (03. RESOLUTION) Tj\n";
  page1 += "0.208 0.263 0.314 rg /F1 8 Tf 1 0 0 1 386 416 Tm (Establish polycentric governance, bounded) Tj\n";
  page1 += "0.208 0.263 0.314 rg /F1 8 Tf 1 0 0 1 386 404 Tm (delegation, and real-time audit telemetry.) Tj\n";

  page1 += "0.078 0.145 0.227 rg /F2 8.5 Tf 1 0 0 1 68 292 Tm (INSTITUTIONAL SCOPE & TRANSPARENCY NOTICE) Tj\n";
  page1 += "0.188 0.204 0.231 rg /F1 9 Tf 1 0 0 1 68 272 Tm (Structured to the 11-section Rahmani-Roudes Insights monograph standard.) Tj\n";
  page1 += "0.188 0.204 0.231 rg /F1 9 Tf 1 0 0 1 68 256 Tm (No fabricated enterprise statistics or unverified case study figures are included.) Tj\n";
  page1 += `0.396 0.482 0.553 rg /F1 8.5 Tf 1 0 0 1 68 232 Tm (Format: ${toAsciiSafe(report.format)}) Tj\n`;
  page1 += "0.396 0.482 0.553 rg /F1 8 Tf 1 0 0 1 54 70 Tm (Rahmani-Roudes Insights - Published by Jerome M. Rahmani-Roudes) Tj\n";
  page1 += "ET\n";

  // Page 2: Executive Synthesis & Zoom-In Questions
  let page2 = "0.078 0.145 0.227 RG 0.8 w 54 790 m 541 790 l S\n";
  page2 += "0.62 0.106 0.106 rg 54 750 487 1.5 re f\n";
  page2 += "0.918 0.933 0.949 rg 54 460 487 145 re f\n";
  page2 += "0.078 0.145 0.227 rg 54 460 3 145 re f\n";
  page2 += "BT\n";
  page2 += "0.396 0.482 0.553 rg /F1 8 Tf 1 0 0 1 54 800 Tm (Rahmani-Roudes Insights) Tj\n";
  page2 += "0.078 0.145 0.227 rg /F4 15.5 Tf 1 0 0 1 54 762 Tm (01. Executive Synthesis: Closing Latency vs Governance Control) Tj\n";
  let y2 = 724;
  for (const line of wrapLines(report.editorialPresentation, 82)) {
    page2 += `0.188 0.204 0.231 rg /F3 10.5 Tf 1 0 0 1 54 ${y2} Tm (${line}) Tj\n`;
    y2 -= 15;
  }
  y2 -= 12;
  page2 += "0.078 0.145 0.227 rg /F2 9.5 Tf 1 0 0 1 68 586 Tm (ZOOM-IN: CORE STRATEGIC QUESTIONS ADDRESSED) Tj\n";
  let yq = 566;
  for (const q of report.questionsAnswered) {
    for (const line of wrapLines(`- ${q}`, 78)) {
      if (yq < 470) break;
      page2 += `0.188 0.204 0.231 rg /F1 9.5 Tf 1 0 0 1 68 ${yq} Tm (${line}) Tj\n`;
      yq -= 13;
    }
    yq -= 4;
  }
  page2 += "0.078 0.145 0.227 rg /F4 11.5 Tf 1 0 0 1 54 430 Tm (RRI Five-Stage Methodology (Scan to Translate)) Tj\n";
  let yf = 408;
  for (const s of RRI_FRAMEWORK_STAGES) {
    for (const line of wrapLines(`${s.code} ${s.step} (${s.verb}): ${s.description}`, 82)) {
      if (yf < 80) break;
      page2 += `0.188 0.204 0.231 rg /F1 9.5 Tf 1 0 0 1 58 ${yf} Tm (${line}) Tj\n`;
      yf -= 13;
    }
    yf -= 5;
  }
  page2 += "0.396 0.482 0.553 rg /F1 8 Tf 1 0 0 1 54 48 Tm (Page 2 - Published by Jerome M. Rahmani-Roudes - Rahmani-Roudes Insights) Tj\nET\n";

  // Page 3: Exhibit 1 (2x2 Quadrant Matrix Vector Diagram) & Comparative Benchmark Table
  let page3 = "0.078 0.145 0.227 RG 0.8 w 54 790 m 541 790 l S\n";
  page3 += "0.62 0.106 0.106 rg 54 750 487 1.5 re f\n";
  // Exhibit 1 frame & quadrant crosshair
  page3 += "0.988 0.984 0.973 rg 54 510 487 210 re f\n";
  page3 += "0.831 0.808 0.761 RG 1 w 54 510 487 210 re S\n";
  page3 += "0.72 0.69 0.63 RG 0.8 w 297 525 m 297 685 l S 85 605 m 520 605 l S\n";
  // Quadrant nodes
  page3 += "0.396 0.482 0.553 rg 160 645 10 10 re f\n";
  page3 += "0.078 0.145 0.227 rg 360 622 10 10 re f\n";
  page3 += "0.62 0.106 0.106 rg 445 658 13 13 re f\n";
  // Exhibit 2 Table header bar
  page3 += "0.078 0.145 0.227 rg 54 420 487 24 re f\n";
  page3 += "0.831 0.808 0.761 RG 0.7 w 54 320 487 124 re S\n";

  page3 += "BT\n";
  page3 += "0.396 0.482 0.553 rg /F1 8 Tf 1 0 0 1 54 800 Tm (Rahmani-Roudes Insights) Tj\n";
  page3 += "0.078 0.145 0.227 rg /F4 15.5 Tf 1 0 0 1 54 762 Tm (02. Structural Exhibits: Operating-Model Matrix) Tj\n";
  page3 += "0.62 0.106 0.106 rg /F2 8 Tf 1 0 0 1 68 702 Tm (EXHIBIT 1 - DECISION AUTONOMY VS GOVERNANCE AUDITABILITY) Tj\n";
  page3 += "0.078 0.145 0.227 rg /F1 8.5 Tf 1 0 0 1 176 647 Tm (Classical Pyramid) Tj\n";
  page3 += "0.078 0.145 0.227 rg /F1 8.5 Tf 1 0 0 1 376 624 Tm (Modular Streams) Tj\n";
  page3 += "0.62 0.106 0.106 rg /F2 8.5 Tf 1 0 0 1 372 674 Tm (TARGET: Guarded AI-Native Pod) Tj\n";
  page3 += "0.396 0.482 0.553 rg /F1 7.5 Tf 1 0 0 1 68 518 Tm (Conceptual Schema - Rahmani-Roudes Insights Analytical Framework) Tj\n";

  page3 += "0.62 0.106 0.106 rg /F2 8 Tf 1 0 0 1 54 456 Tm (EXHIBIT 2 - COMPARATIVE OPERATING ARCHETYPES) Tj\n";
  page3 += "1 1 1 rg /F2 8 Tf 1 0 0 1 64 429 Tm (Dimension) Tj\n";
  page3 += "1 1 1 rg /F2 8 Tf 1 0 0 1 190 429 Tm (Classical Hierarchy) Tj\n";
  page3 += "1 1 1 rg /F2 8 Tf 1 0 0 1 355 429 Tm (Guarded AI-Native Pod) Tj\n";
  page3 += "0.188 0.204 0.231 rg /F2 8 Tf 1 0 0 1 64 402 Tm (Coord. Unit) Tj /F1 8 Tf 1 0 0 1 190 402 Tm (Functional silo) Tj 1 0 0 1 355 402 Tm (Human-supervised pod) Tj\n";
  page3 += "0.188 0.204 0.231 rg /F2 8 Tf 1 0 0 1 64 378 Tm (Decision Latency) Tj /F1 8 Tf 1 0 0 1 190 378 Tm (High multi-tier wait) Tj 1 0 0 1 355 378 Tm (Low bounded execution) Tj\n";
  page3 += "0.188 0.204 0.231 rg /F2 8 Tf 1 0 0 1 64 354 Tm (Governance) Tj /F1 8 Tf 1 0 0 1 190 354 Tm (Supervisory control) Tj 1 0 0 1 355 354 Tm (Policy gates + audit logs) Tj\n";
  page3 += "0.188 0.204 0.231 rg /F2 8 Tf 1 0 0 1 64 330 Tm (Risk Mode) Tj /F1 8 Tf 1 0 0 1 190 330 Tm (Operating entropy) Tj 1 0 0 1 355 330 Tm (Silenced errors if ungated) Tj\n";

  let y3 = 278;
  page3 += "0.078 0.145 0.227 rg /F4 11.5 Tf 1 0 0 1 54 298 Tm (Executive Takeaways & Recommendations) Tj\n";
  const recs = report.customSections?.recommendations || report.keyTakeaways;
  for (const r of recs) {
    for (const line of wrapLines(`- ${r}`, 82)) {
      if (y3 < 72) break;
      page3 += `0.188 0.204 0.231 rg /F1 9.5 Tf 1 0 0 1 58 ${y3} Tm (${line}) Tj\n`;
      y3 -= 13;
    }
    y3 -= 4;
  }
  page3 += "0.396 0.482 0.553 rg /F1 8 Tf 1 0 0 1 54 48 Tm (Page 3 - Published by Jerome M. Rahmani-Roudes - Rahmani-Roudes Insights) Tj\nET\n";

  const objects: string[] = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n",
    "2 0 obj << /Type /Pages /Kids [3 0 R 4 0 R 5 0 R] /Count 3 >> endobj\n",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 6 0 R /F2 7 0 R /F3 8 0 R /F4 9 0 R >> >> /Contents 10 0 R >> endobj\n",
    "4 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 6 0 R /F2 7 0 R /F3 8 0 R /F4 9 0 R >> >> /Contents 11 0 R >> endobj\n",
    "5 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 6 0 R /F2 7 0 R /F3 8 0 R /F4 9 0 R >> >> /Contents 12 0 R >> endobj\n",
    "6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n",
    "7 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj\n",
    "8 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >> endobj\n",
    "9 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >> endobj\n",
    `10 0 obj << /Length ${Buffer.byteLength(page1, "utf8")} >> stream\n${page1}endstream\nendobj\n`,
    `11 0 obj << /Length ${Buffer.byteLength(page2, "utf8")} >> stream\n${page2}endstream\nendobj\n`,
    `12 0 obj << /Length ${Buffer.byteLength(page3, "utf8")} >> stream\n${page3}endstream\nendobj\n`,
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
      /* fall through to prebuilt or vector fallback */
    }
  }

  // Serve pre-rendered full-fidelity HTML-to-PDF editions for untouched catalog titles in serverless runtimes
  if (!report.aiGeneratedProvider) {
    const prebuiltPath = path.join(PREBUILT_PDF_DIR, `${report.slug}-${variant}.pdf`);
    if (fs.existsSync(/*turbopackIgnore: true*/ prebuiltPath)) {
      return {
        filePath: prebuiltPath,
        filename: outFilename,
        mimeType: "application/pdf",
      };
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
