import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { renderReportPdfHtml } from "@/lib/pdf/template";
import type { Collection, Report } from "@/lib/types";

const execFileAsync = promisify(execFile);

const PRIVATE_PDF_DIR = path.join(process.cwd(), ".data", "private-pdfs");
const CUSTOM_PDF_DIR = path.join(process.cwd(), ".data", "uploads");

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

  const html = renderReportPdfHtml(report, collection, variant);
  fs.writeFileSync(htmlPath, html, "utf8");

  const browser = findHeadlessBrowserExecutable();
  if (!browser) {
    throw new Error(
      "No headless Chromium/Edge binary available on this host to render PDFs."
    );
  }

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

  if (!fs.existsSync(pdfPath)) {
    throw new Error("PDF rendering completed without producing output file.");
  }

  return {
    filePath: pdfPath,
    filename: `${report.slug}-${variant === "sample" ? "free-sample" : "edition"}.pdf`,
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
