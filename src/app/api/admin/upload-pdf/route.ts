import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { getReportBySlug, upsertReport } from "@/lib/db/store";
import { saveUploadedPdf } from "@/lib/pdf/generator";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin privileges required." }, { status: 403 });
  }

  try {
    const formData = await req.formData();
    const reportSlug = String(formData.get("reportSlug") || "").trim();
    const file = formData.get("file");

    if (!reportSlug || !(file instanceof File)) {
      return NextResponse.json(
        { error: "reportSlug and PDF file are required." },
        { status: 400 }
      );
    }

    const report = getReportBySlug(reportSlug, true);
    if (!report) {
      return NextResponse.json({ error: "Target report not found." }, { status: 404 });
    }

    if (file.size > 25 * 1024 * 1024) {
      return NextResponse.json({ error: "PDF exceeds 25MB limit." }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (buffer.subarray(0, 4).toString("utf8") !== "%PDF") {
      return NextResponse.json(
        { error: "Invalid file format: uploaded file must be a valid PDF (%PDF header)." },
        { status: 400 }
      );
    }

    const storedFilename = saveUploadedPdf(report.slug, buffer);
    const updated = upsertReport({
      ...report,
      customPdfFilename: storedFilename,
      fullAvailableNow: true,
      isDemo: false,
    });

    return NextResponse.json({ ok: true, report: updated });
  } catch {
    return NextResponse.json({ error: "PDF upload failed." }, { status: 400 });
  }
}
