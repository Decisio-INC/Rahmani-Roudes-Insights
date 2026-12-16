import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { recordAnalyticsEvent } from "@/lib/db/store";
import { createCheckoutUrl } from "@/lib/stripe/service";
import type { OfferId } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      offerId?: OfferId;
      reportSlug?: string;
      email?: string;
      fullName?: string;
      organization?: string;
    };

    const offerId = body.offerId;
    if (!offerId) {
      return NextResponse.json({ error: "offerId is required." }, { status: 400 });
    }
    if (offerId === "free_research") {
      return NextResponse.json({ error: "Use /api/samples for free research excerpts." }, { status: 400 });
    }

    const user = await getCurrentUser();
    const result = await createCheckoutUrl({
      offerId,
      reportSlug: body.reportSlug || null,
      customerEmail: body.email || user?.email,
      fullName: body.fullName || user?.fullName,
      organization: body.organization || user?.organization,
    });

    recordAnalyticsEvent({
      eventType: "checkout_started",
      path: "/api/checkout",
      reportSlug: body.reportSlug,
      metadata: { offerId, mode: result.mode },
    });

    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unable to initiate checkout.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
