import fs from "node:fs";
import { NextResponse } from "next/server";
import { verifySignedFileToken } from "@/lib/auth/crypto";
import { findUserById, getCollectionBySlug, getReportBySlug, hasUserAccessToReport } from "@/lib/db/store";
import { generateOrGetReportPdf } from "@/lib/pdf/generator";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get("token");
  const payload = verifySignedFileToken(token);

  if (!payload) {
    return NextResponse.json(
      { error: "Download link expired or invalid. Please request a fresh secure link." },
      { status: 403 }
    );
  }

  const user = payload.userId ? findUserById(payload.userId) : null;
  const report = getReportBySlug(payload.reportSlug, user?.role === "admin");
  if (!report) {
    return NextResponse.json({ error: "Report not found." }, { status: 404 });
  }

  if (payload.kind === "full" && !hasUserAccessToReport(user, report)) {
    return NextResponse.json({ error: "Entitlement revoked or missing." }, { status: 403 });
  }

  try {
    const collection = getCollectionBySlug(report.collectionSlug);
    const { filePath, filename, mimeType } = await generateOrGetReportPdf(
      report,
      collection,
      payload.kind
    );
    const fileBytes = fs.readFileSync(filePath);

    return new NextResponse(fileBytes, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "private, no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "PDF generation failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
