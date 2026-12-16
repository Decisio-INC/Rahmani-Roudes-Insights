import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import {
  getAdminMetrics,
  readStore,
  revokeSubscriptionByStripeIdOrId,
  updateEditorialPage,
  updateOfferPrice,
  updateOrderStatus,
  upsertReport,
} from "@/lib/db/store";
import type { OfferId, Order, ReportStatus } from "@/lib/types";

async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return null;
  }
  return user;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin privileges required." }, { status: 403 });
  }

  const store = readStore();
  return NextResponse.json({
    metrics: getAdminMetrics(),
    reports: store.reports,
    collections: store.collections,
    offers: store.offers,
    orders: store.orders,
    subscriptions: store.subscriptions,
    corporateLicenses: store.corporateLicenses,
    users: store.users.map((u) => ({
      id: u.id,
      email: u.email,
      fullName: u.fullName,
      organization: u.organization,
      role: u.role,
      createdAt: u.createdAt,
    })),
    freeSampleRequests: store.freeSampleRequests.slice(0, 50),
    editorialPages: store.editorialPages,
    recentEvents: store.analyticsEvents.slice(0, 40),
  });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin privileges required." }, { status: 403 });
  }

  try {
    const body = (await req.json()) as {
      type?: "upsert_report" | "update_offer" | "update_order" | "revoke_subscription" | "update_page";
      report?: {
        id?: string;
        slug: string;
        title: string;
        subtitle: string;
        collectionSlug: string;
        status: ReportStatus;
        isDemo: boolean;
        isExecutiveOnly: boolean;
        editorialPresentation: string;
        questionsAnswered: string[];
        keyTakeaways: string[];
        targetAudience: string[];
        topics: string[];
        format: string;
        pageCount: number | null;
        priceEur: number;
        hasFreeSample: boolean;
        coverTheme: string;
      };
      offer?: { id: OfferId; priceEur: number; tagline?: string };
      order?: { id: string; status: Order["status"] };
      subscriptionId?: string;
      page?: { slug: string; title: string; subtitle: string; bodyMarkdown: string };
    };

    if (body.type === "upsert_report" && body.report) {
      if (!body.report.slug || !body.report.title) {
        return NextResponse.json({ error: "Report slug and title are required." }, { status: 400 });
      }
      const saved = upsertReport(body.report);
      return NextResponse.json({ report: saved });
    }

    if (body.type === "update_offer" && body.offer) {
      const updated = updateOfferPrice(body.offer.id, body.offer.priceEur, body.offer.tagline);
      if (!updated) return NextResponse.json({ error: "Offer not found." }, { status: 404 });
      return NextResponse.json({ offer: updated });
    }

    if (body.type === "update_order" && body.order) {
      const updated = updateOrderStatus(body.order.id, body.order.status);
      if (!updated) return NextResponse.json({ error: "Order not found." }, { status: 404 });
      return NextResponse.json({ order: updated });
    }

    if (body.type === "revoke_subscription" && body.subscriptionId) {
      const updated = revokeSubscriptionByStripeIdOrId({
        subscriptionId: body.subscriptionId,
        immediateExpire: true,
      });
      if (!updated) return NextResponse.json({ error: "Subscription not found." }, { status: 404 });
      return NextResponse.json({ subscription: updated });
    }

    if (body.type === "update_page" && body.page) {
      const updated = updateEditorialPage(body.page.slug, body.page);
      if (!updated) return NextResponse.json({ error: "Page not found." }, { status: 404 });
      return NextResponse.json({ page: updated });
    }

    return NextResponse.json({ error: "Unsupported admin mutation." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
