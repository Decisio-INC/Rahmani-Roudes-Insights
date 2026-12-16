import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import {
  addCorporateSeat,
  getActiveSubscriptionForUser,
  getCorporateAccessForUser,
  getUserAccessibleReports,
  readStore,
  removeCorporateSeat,
  revokeSubscriptionByStripeIdOrId,
  updateUserProfile,
} from "@/lib/db/store";
import { dispatchAutomation } from "@/lib/automations/dispatcher";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = readStore();
  const orders = store.orders.filter(
    (o) => o.userId === user.id || o.email.toLowerCase() === user.email.toLowerCase()
  );
  const subscription = getActiveSubscriptionForUser(user.id);
  const allSubscriptions = store.subscriptions.filter((s) => s.userId === user.id);
  const corporateLicense = getCorporateAccessForUser(user);
  const accessibleReports = getUserAccessibleReports(user);

  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      organization: user.organization,
      role: user.role,
    },
    orders,
    activeSubscription: subscription,
    subscriptions: allSubscriptions,
    corporateLicense,
    accessibleReports,
  });
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json()) as {
    action?: "update_profile" | "cancel_subscription";
    fullName?: string;
    organization?: string;
    subscriptionId?: string;
  };

  if (body.action === "cancel_subscription") {
    const active = getActiveSubscriptionForUser(user.id);
    if (!active || (body.subscriptionId && active.id !== body.subscriptionId)) {
      return NextResponse.json({ error: "Active subscription not found." }, { status: 404 });
    }
    const updated = revokeSubscriptionByStripeIdOrId({
      subscriptionId: active.id,
      immediateExpire: false,
    });
    await dispatchAutomation({
      event: "subscription_canceled",
      email: user.email,
      data: { subscriptionId: active.id, periodEnd: active.currentPeriodEnd },
    });
    return NextResponse.json({ subscription: updated });
  }

  const updatedUser = updateUserProfile(user.id, {
    fullName: body.fullName,
    organization: body.organization,
  });
  return NextResponse.json({ user: updatedUser });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json()) as {
    action?: "add_seat" | "remove_seat";
    licenseId?: string;
    email?: string;
    fullName?: string;
    seatId?: string;
  };

  if (!body.licenseId) {
    return NextResponse.json({ error: "licenseId is required." }, { status: 400 });
  }

  if (body.action === "add_seat") {
    const res = addCorporateSeat(
      body.licenseId,
      user.id,
      { email: body.email || "", fullName: body.fullName || "" },
      user.role === "admin"
    );
    if (res.error || !res.license) {
      return NextResponse.json({ error: res.error }, { status: 400 });
    }
    await dispatchAutomation({
      event: "corporate_seat_assigned",
      email: (body.email || "").trim().toLowerCase(),
      data: { organizationName: res.license.organizationName },
    });
    return NextResponse.json({ license: res.license });
  }

  if (body.action === "remove_seat" && body.seatId) {
    const res = removeCorporateSeat(
      body.licenseId,
      user.id,
      body.seatId,
      user.role === "admin"
    );
    if (res.error || !res.license) {
      return NextResponse.json({ error: res.error }, { status: 400 });
    }
    return NextResponse.json({ license: res.license });
  }

  return NextResponse.json({ error: "Invalid action." }, { status: 400 });
}
