import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { createSignedFileToken } from "@/lib/auth/crypto";
import { getReportBySlug, hasUserAccessToReport, recordAnalyticsEvent } from "@/lib/db/store";

export async function GET(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const url = new URL(req.url);
  const kind = url.searchParams.get("kind") === "sample" ? "sample" : "full";

  const user = await getCurrentUser();
  const report = getReportBySlug(slug, user?.role === "admin");

  if (!report) {
    return NextResponse.json({ error: "Report not found." }, { status: 404 });
  }

  if (kind === "sample") {
    if (!report.hasFreeSample) {
      return NextResponse.json({ error: "No free sample available for this report." }, { status: 404 });
    }
    const token = createSignedFileToken({ reportSlug: report.slug, kind: "sample", userId: user?.id ?? null }, 300);
    return NextResponse.json({
      downloadUrl: `/api/files/download?token=${encodeURIComponent(token)}`,
      expiresInSeconds: 300,
    });
  }

  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  if (!hasUserAccessToReport(user, report)) {
    return NextResponse.json(
      { error: "Access denied. Purchase this report or activate an eligible membership." },
      { status: 403 }
    );
  }

  recordAnalyticsEvent({
    eventType: "report_download",
    path: `/reports/${report.slug}`,
    reportSlug: report.slug,
    metadata: { userId: user.id },
  });

  const token = createSignedFileToken({ reportSlug: report.slug, kind: "full", userId: user.id }, 300);
  return NextResponse.json({
    downloadUrl: `/api/files/download?token=${encodeURIComponent(token)}`,
    expiresInSeconds: 300,
  });
}
