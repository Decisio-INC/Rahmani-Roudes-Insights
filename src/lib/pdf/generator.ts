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

function wrapLines(text: string, maxChars = 82): string[] {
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
  const lines: { text: string; size: number; bold?: boolean }[] = [
    { text: "RAHMANI-ROUDES INSIGHTS", size: 11, bold: true },
    { text: BRAND.positioning, size: 9 },
    {
      text:
        variant === "sample"
          ? "FREE SAMPLE EXCERPT - DEMO TEMPLATE"
          : "INSTITUTIONAL 11-SECTION TEMPLATE EDITION",
      size: 9,
      bold: true,
    },
    { text: "--------------------------------------------------------------------------------", size: 9 },
    { text: `${collection ? `${collection.code} - ${collection.title}` : report.collectionSlug}`, size: 10, bold: true },
    ...wrapLines(report.title, 48).map((l) => ({ text: l, size: 18, bold: true })),
    ...wrapLines(report.subtitle, 74).map((l) => ({ text: l, size: 11 })),
    { text: "", size: 10 },
    { text: "1. EXECUTIVE SUMMARY", size: 12, bold: true },
    ...wrapLines(report.editorialPresentation, 84).map((l) => ({ text: l, size: 10 })),
    { text: "", size: 10 },
    { text: "2. STRATEGIC QUESTIONS ADDRESSED", size: 12, bold: true },
    ...report.questionsAnswered.flatMap((q) =>
      wrapLines(`- ${q}`, 84).map((l) => ({ text: l, size: 10 }))
    ),
    { text: "", size: 10 },
    { text: "3. RRI RESEARCH FRAMEWORK", size: 12, bold: true },
    ...RRI_FRAMEWORK_STAGES.flatMap((s) =>
      wrapLines(`${s.code} ${s.step} (${s.verb}): ${s.description}`, 84).map((l) => ({
        text: l,
        size: 9,
      }))
    ),
  ];

  let stream = "BT\n";
  let y = 780;
  for (const line of lines) {
    if (y < 60) break;
    const font = line.bold ? "/F2" : "/F1";
    stream += `${font} ${line.size} Tf\n1 0 0 1 54 ${y} Tm\n(${line.text}) Tj\n`;
    y -= line.size + 6;
  }
  stream += "ET\n";

  const objects: string[] = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj\n",
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n",
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj\n",
    `6 0 obj << /Length ${Buffer.byteLength(stream, "utf8")} >> stream\n${stream}endstream\nendobj\n`,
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
      /* fall through to pure-JS PDF fallback */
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
