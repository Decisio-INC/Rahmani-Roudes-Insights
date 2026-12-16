import { NextResponse } from "next/server";
import { isStripeConfigured } from "@/lib/env";
import { fulfillPurchaseIdempotently } from "@/lib/db/store";
import { setSessionCookie } from "@/lib/auth/session";
import { dispatchAutomation } from "@/lib/automations/dispatcher";
import type { OfferId } from "@/lib/types";

export async function POST(req: Request) {
  if (isStripeConfigured()) {
    return NextResponse.json(
      { error: "Sandbox completion is disabled when live Stripe credentials are configured." },
      { status: 403 }
    );
  }

  try {
    const body = (await req.json()) as {
      email?: string;
      fullName?: string;
      organization?: string;
      offerId?: OfferId;
      reportSlug?: string | null;
    };

    const email = (body.email || "").trim().toLowerCase();
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!body.offerId || body.offerId === "free_research") {
      return NextResponse.json({ error: "Invalid paid offer selected." }, { status: 400 });
    }

    const sessionId = `sandbox_cs_${Date.now()}`;
    const result = fulfillPurchaseIdempotently({
      email,
      fullName: body.fullName,
      organization: body.organization,
      offerId: body.offerId,
      reportSlug: body.reportSlug || null,
      stripeSessionId: sessionId,
      stripeSubscriptionId:
        body.offerId === "research_report" ? null : `sandbox_sub_${Date.now()}`,
      isSandbox: true,
    });

    await setSessionCookie(result.user);

    await dispatchAutomation({
      event: body.offerId === "research_report" ? "order_paid" : "subscription_activated",
      email: result.user.email,
      data: {
        invoiceNumber: result.order.invoiceNumber,
        offerId: body.offerId,
        reportSlug: body.reportSlug || null,
        isSandbox: true,
      },
    });

    return NextResponse.json({
      ok: true,
      isSandbox: true,
      invoiceNumber: result.order.invoiceNumber,
      redirectUrl: "/account?checkout=sandbox_success",
    });
  } catch {
    return NextResponse.json({ error: "Sandbox checkout failed." }, { status: 400 });
  }
}
