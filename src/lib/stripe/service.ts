import Stripe from "stripe";
import { getSiteUrl, isStripeConfigured } from "@/lib/env";
import { fulfillPurchaseIdempotently, getOfferById, getReportBySlug, revokeSubscriptionByStripeIdOrId } from "@/lib/db/store";
import { dispatchAutomation } from "@/lib/automations/dispatcher";
import type { OfferId } from "@/lib/types";

export function getStripeClient(): Stripe | null {
  if (!isStripeConfigured()) return null;
  return new Stripe(process.env.STRIPE_SECRET_KEY!);
}

export async function createCheckoutUrl(input: {
  offerId: OfferId;
  reportSlug?: string | null;
  customerEmail?: string;
  fullName?: string;
  organization?: string;
}): Promise<{
  mode: "stripe" | "sandbox";
  checkoutUrl: string;
  sessionId: string;
}> {
  const offer = getOfferById(input.offerId);
  if (!offer) {
    throw new Error(`Unknown offer: ${input.offerId}`);
  }
  const report = input.reportSlug ? getReportBySlug(input.reportSlug, false) : null;
  const siteUrl = getSiteUrl();
  const stripe = getStripeClient();

  if (!stripe) {
    const params = new URLSearchParams({
      offerId: offer.id,
      ...(report ? { reportSlug: report.slug } : {}),
      ...(input.customerEmail ? { email: input.customerEmail } : {}),
      ...(input.fullName ? { fullName: input.fullName } : {}),
      ...(input.organization ? { organization: input.organization } : {}),
    });
    const fakeSessionId = `sandbox_${Date.now()}`;
    return {
      mode: "sandbox",
      sessionId: fakeSessionId,
      checkoutUrl: `/checkout/sandbox?${params.toString()}`,
    };
  }

  const configuredPriceId = offer.stripePriceEnvKey
    ? process.env[offer.stripePriceEnvKey]
    : undefined;

  const isSubscription = offer.billingPeriod === "annual";
  const unitAmountEur =
    offer.id === "research_report" && report ? report.priceEur : offer.priceEur;

  const lineItem: Stripe.Checkout.SessionCreateParams.LineItem = configuredPriceId
    ? { price: configuredPriceId, quantity: 1 }
    : {
        price_data: {
          currency: "eur",
          unit_amount: unitAmountEur * 100,
          product_data: {
            name:
              offer.id === "research_report" && report
                ? `Rahmani-Roudès Insights — ${report.title}`
                : `Rahmani-Roudès Insights — ${offer.name}`,
            description: offer.tagline,
          },
          ...(isSubscription ? { recurring: { interval: "year" } } : {}),
        },
        quantity: 1,
      };

  const session = await stripe.checkout.sessions.create({
    mode: isSubscription ? "subscription" : "payment",
    customer_email: input.customerEmail || undefined,
    automatic_tax: { enabled: true },
    line_items: [lineItem],
    metadata: {
      offerId: offer.id,
      reportSlug: report?.slug || "",
      fullName: input.fullName || "",
      organization: input.organization || "",
    },
    success_url: `${siteUrl}/account?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/membership?checkout=canceled`,
  });

  if (!session.url) {
    throw new Error("Stripe Checkout session created without redirect URL.");
  }

  return {
    mode: "stripe",
    sessionId: session.id,
    checkoutUrl: session.url,
  };
}

export async function handleStripeWebhookEvent(event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const email = session.customer_details?.email || session.customer_email;
      const offerId = (session.metadata?.offerId || "individual_membership") as OfferId;
      const reportSlug = session.metadata?.reportSlug || null;
      if (!email) return { handled: false, reason: "Missing customer email" };

      const result = fulfillPurchaseIdempotently({
        idempotencyKey: event.id,
        email,
        fullName: session.metadata?.fullName || session.customer_details?.name || "",
        organization: session.metadata?.organization || "",
        offerId,
        reportSlug: reportSlug || null,
        stripeSessionId: session.id,
        stripeSubscriptionId:
          typeof session.subscription === "string" ? session.subscription : null,
        isSandbox: !event.livemode,
      });

      if (!result.alreadyProcessed) {
        await dispatchAutomation({
          event: offerId === "research_report" ? "order_paid" : "subscription_activated",
          email,
          data: {
            invoiceNumber: result.order.invoiceNumber,
            offerId,
            reportSlug,
            amountEur: result.order.amountEur,
          },
        });
      }

      return { handled: true, alreadyProcessed: result.alreadyProcessed };
    }

    case "customer.subscription.deleted":
    case "invoice.payment_failed": {
      const obj = event.data.object as { id?: string; subscription?: string };
      const stripeSubId =
        event.type === "customer.subscription.deleted"
          ? obj.id
          : typeof obj.subscription === "string"
          ? obj.subscription
          : undefined;
      if (stripeSubId) {
        revokeSubscriptionByStripeIdOrId({
          stripeSubscriptionId: stripeSubId,
          immediateExpire: true,
        });
      }
      return { handled: true };
    }

    default:
      return { handled: false, reason: `Ignored event ${event.type}` };
  }
}
