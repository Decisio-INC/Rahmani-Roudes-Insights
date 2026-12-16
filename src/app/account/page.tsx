import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth/session";
import {
  getActiveSubscriptionForUser,
  getCorporateAccessForUser,
  getOffers,
  getUserAccessibleReports,
  readStore,
} from "@/lib/db/store";
import { AccountPortal } from "@/components/AccountPortal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Customer Account & Library",
};

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const sp = await searchParams;
  const store = readStore();
  const orders = store.orders.filter(
    (o) => o.userId === user.id || o.email.toLowerCase() === user.email.toLowerCase()
  );
  const activeSubscription = getActiveSubscriptionForUser(user.id);
  const corporateLicense = getCorporateAccessForUser(user);
  const accessibleReports = getUserAccessibleReports(user);

  const safeUser = {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    organization: user.organization,
    role: user.role,
    createdAt: user.createdAt,
  };

  return (
    <div className="rri-wrap py-12">
      <AccountPortal
        user={safeUser}
        orders={orders}
        activeSubscription={activeSubscription}
        offers={getOffers()}
        corporateLicense={corporateLicense}
        accessibleReports={accessibleReports}
        checkoutBanner={sp.checkout}
      />
    </div>
  );
}
