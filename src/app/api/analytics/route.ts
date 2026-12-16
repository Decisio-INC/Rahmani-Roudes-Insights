import { NextResponse } from "next/server";
import { recordAnalyticsEvent } from "@/lib/db/store";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      path?: string;
      reportSlug?: string;
      referrer?: string;
    };
    if (!body.path) {
      return NextResponse.json({ error: "path is required." }, { status: 400 });
    }
    recordAnalyticsEvent({
      eventType: "page_view",
      path: String(body.path).slice(0, 200),
      reportSlug: body.reportSlug ? String(body.reportSlug).slice(0, 120) : undefined,
      referrer: body.referrer ? String(body.referrer).slice(0, 200) : undefined,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
