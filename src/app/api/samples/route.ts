import { NextResponse } from "next/server";
import { getReportBySlug, recordFreeSampleRequest } from "@/lib/db/store";
import { createSignedFileToken } from "@/lib/auth/crypto";
import { dispatchAutomation } from "@/lib/automations/dispatcher";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      email?: string;
      fullName?: string;
      organization?: string;
      reportSlug?: string;
    };

    const email = (body.email || "").trim();
    const reportSlug = (body.reportSlug || "").trim();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Please enter a valid work email." }, { status: 400 });
    }
    const report = getReportBySlug(reportSlug, false);
    if (!report) {
      return NextResponse.json({ error: "Report not found." }, { status: 404 });
    }
    if (!report.hasFreeSample) {
      return NextResponse.json(
        { error: "This publication does not currently have a free sample excerpt." },
        { status: 400 }
      );
    }

    const requestRecord = recordFreeSampleRequest({
      email,
      fullName: body.fullName,
      organization: body.organization,
      reportSlug: report.slug,
    });

    const token = createSignedFileToken(
      {
        reportSlug: report.slug,
        kind: "sample",
        userId: null,
      },
      600
    );
    const downloadUrl = `/api/files/download?token=${encodeURIComponent(token)}`;

    const automation = await dispatchAutomation({
      event: "free_sample_requested",
      email: requestRecord.email,
      data: {
        reportTitle: report.title,
        reportSlug: report.slug,
        downloadUrl,
      },
    });

    return NextResponse.json({
      ok: true,
      reportTitle: report.title,
      downloadUrl,
      expiresInSeconds: 600,
      automationMode: automation.mode,
    });
  } catch {
    return NextResponse.json({ error: "Unable to process sample request." }, { status: 400 });
  }
}
