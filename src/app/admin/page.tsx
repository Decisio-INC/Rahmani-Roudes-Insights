import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth/session";
import { getAdminMetrics, readStore } from "@/lib/db/store";
import { getConfiguredProviders } from "@/lib/ai/router";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role !== "admin") {
    redirect("/account");
  }

  const store = readStore();
  const initialData = {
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
    llmProviders: getConfiguredProviders(),
  };

  return (
    <div className="rri-wrap py-12">
      <AdminDashboard initialData={initialData} />
    </div>
  );
}
