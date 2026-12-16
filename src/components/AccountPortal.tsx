"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { CorporateLicense, Offer, Order, Report, Subscription, UserProfile } from "@/lib/types";
import { SecureDownloadButton } from "@/components/SecureDownloadButton";

interface AccountPortalProps {
  user: Omit<UserProfile, "passwordHash">;
  orders: Order[];
  activeSubscription: Subscription | null;
  offers: Offer[];
  corporateLicense: CorporateLicense | null;
  accessibleReports: Report[];
  checkoutBanner?: string;
}

export function AccountPortal({
  user: initialUser,
  orders,
  activeSubscription: initialSub,
  offers,
  corporateLicense: initialLicense,
  accessibleReports,
  checkoutBanner,
}: AccountPortalProps) {
  const router = useRouter();
  const [user, setUser] = useState(initialUser);
  const [subscription, setSubscription] = useState(initialSub);
  const [license, setLicense] = useState(initialLicense);

  const [fullName, setFullName] = useState(initialUser.fullName);
  const [organization, setOrganization] = useState(initialUser.organization);
  const [profileStatus, setProfileStatus] = useState<string | null>(null);

  const [seatEmail, setSeatEmail] = useState("");
  const [seatName, setSeatName] = useState("");
  const [seatError, setSeatError] = useState<string | null>(null);
  const [seatLoading, setSeatLoading] = useState(false);

  const activeOffer = subscription
    ? offers.find((o) => o.id === subscription.offerId)
    : null;

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileStatus(null);
    const res = await fetch("/api/account", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update_profile", fullName, organization }),
    });
    const data = (await res.json()) as { user?: Omit<UserProfile, "passwordHash"> };
    if (res.ok && data.user) {
      setUser(data.user);
      setProfileStatus("Account profile saved.");
    }
  }

  async function handleCancelSubscription() {
    if (!subscription) return;
    const res = await fetch("/api/account", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "cancel_subscription",
        subscriptionId: subscription.id,
      }),
    });
    const data = (await res.json()) as { subscription?: Subscription };
    if (res.ok && data.subscription) {
      setSubscription(data.subscription);
    }
  }

  async function handleAddSeat(e: React.FormEvent) {
    e.preventDefault();
    if (!license) return;
    setSeatError(null);
    setSeatLoading(true);
    try {
      const res = await fetch("/api/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_seat",
          licenseId: license.id,
          email: seatEmail,
          fullName: seatName,
        }),
      });
      const data = (await res.json()) as { license?: CorporateLicense; error?: string };
      if (!res.ok || !data.license) {
        setSeatError(data.error || "Unable to assign seat.");
      } else {
        setLicense(data.license);
        setSeatEmail("");
        setSeatName("");
      }
    } finally {
      setSeatLoading(false);
    }
  }

  async function handleRemoveSeat(seatId: string) {
    if (!license) return;
    const res = await fetch("/api/account", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "remove_seat",
        licenseId: license.id,
        seatId,
      }),
    });
    const data = (await res.json()) as { license?: CorporateLicense };
    if (res.ok && data.license) {
      setLicense(data.license);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <div className="space-y-10">
      {checkoutBanner && (
        <div role="status" className="bg-[#EAE5DA] border-l-4 border-[#14253A] p-4 text-sm text-[#14253A]">
          {checkoutBanner === "sandbox_success"
            ? "Sandbox checkout completed. Entitlements and test invoice have been provisioned below."
            : "Payment confirmed. Your research entitlements are now active."}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCD6CA] pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
            Personal &amp; Institutional Workspace
          </p>
          <h1 className="font-serif-rri text-3xl font-bold text-[#14253A] mt-1">
            {user.fullName || user.email}
          </h1>
          <p className="text-sm text-[#657B8D] mt-1">
            {user.email} {user.organization ? `· ${user.organization}` : ""} · Role:{" "}
            <strong className="text-[#14253A]">{user.role}</strong>
          </p>
        </div>
        <div className="flex gap-3">
          {user.role === "admin" && (
            <Link href="/admin" className="rri-btn-crimson">
              Open Admin Dashboard
            </Link>
          )}
          <button type="button" onClick={handleLogout} className="rri-btn-outline">
            Sign out
          </button>
        </div>
      </div>

      {/* 1. Accessible PDF Library */}
      <section>
        <h2 className="font-serif-rri text-2xl font-bold text-[#14253A] mb-4">
          Your Research Library ({accessibleReports.length})
        </h2>
        {accessibleReports.length === 0 ? (
          <div className="border border-[#DCD6CA] bg-[#F6F4EE] p-6 text-sm text-[#30343B]">
            You do not have full report entitlements yet.{" "}
            <Link href="/library" className="text-[#9E1B1B] font-semibold underline">
              Explore the Research Library
            </Link>{" "}
            or{" "}
            <Link href="/membership" className="text-[#9E1B1B] font-semibold underline">
              compare annual memberships
            </Link>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {accessibleReports.map((report) => (
              <article
                key={report.id}
                className="border border-[#DCD6CA] bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#657B8D]">
                    {report.isDemo ? "Demo Template Edition" : "Commercial Edition"}
                  </p>
                  <h3 className="font-serif-rri text-lg font-bold text-[#14253A] mt-1">
                    <Link href={`/reports/${report.slug}`} className="no-underline hover:underline text-[#14253A]">
                      {report.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-[#30343B] mt-2 mb-4">{report.subtitle}</p>
                </div>
                <SecureDownloadButton reportSlug={report.slug} />
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 2. Active Membership & Corporate Seats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="border border-[#DCD6CA] bg-white p-6">
          <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mb-4">
            Subscription &amp; Renewal
          </h2>
          {subscription ? (
            <div className="space-y-3 text-sm">
              <p>
                <strong>Active Plan:</strong> {activeOffer?.name || subscription.offerId} (€
                {activeOffer?.priceEur}/year)
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span className="uppercase text-xs font-bold px-2 py-0.5 bg-[#EAE5DA] text-[#14253A]">
                  {subscription.cancelAtPeriodEnd ? "Canceled at period end" : subscription.status}
                </span>
              </p>
              <p>
                <strong>Current Period Ends:</strong>{" "}
                {new Date(subscription.currentPeriodEnd).toLocaleDateString("en-GB")}
              </p>
              {!subscription.cancelAtPeriodEnd && (
                <button
                  type="button"
                  onClick={handleCancelSubscription}
                  className="rri-btn-outline mt-2"
                >
                  Cancel Auto-Renewal
                </button>
              )}
            </div>
          ) : (
            <div className="text-sm text-[#30343B] space-y-3">
              <p>No active annual membership on this account.</p>
              <Link href="/membership" className="rri-btn-primary">
                View Membership Offers
              </Link>
            </div>
          )}
        </section>

        <section className="border border-[#DCD6CA] bg-white p-6">
          <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mb-4">
            Account Information
          </h2>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label htmlFor="acc-name" className="block text-xs font-bold uppercase tracking-wider text-[#14253A] mb-1">
                Full Name
              </label>
              <input
                id="acc-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="rri-input"
              />
            </div>
            <div>
              <label htmlFor="acc-org" className="block text-xs font-bold uppercase tracking-wider text-[#14253A] mb-1">
                Organization
              </label>
              <input
                id="acc-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="rri-input"
              />
            </div>
            {profileStatus && (
              <p role="status" className="text-xs font-semibold text-[#14253A]">
                {profileStatus}
              </p>
            )}
            <button type="submit" className="rri-btn-primary">
              Save Account Details
            </button>
          </form>
        </section>
      </div>

      {/* 3. Corporate Seat Management */}
      {license && (
        <section className="border border-[#14253A] bg-[#F6F4EE] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-serif-rri text-xl font-bold text-[#14253A]">
                Corporate Seat Management — {license.organizationName}
              </h2>
              <p className="text-xs text-[#657B8D] mt-1">
                Using <strong>{license.seats.length}</strong> of{" "}
                <strong>{license.maxSeats}</strong> named user seats.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto bg-white border border-[#DCD6CA] mb-5">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Named corporate users</caption>
              <thead className="bg-[#14253A] text-white text-xs uppercase tracking-wider">
                <tr>
                  <th scope="col" className="p-3">Full Name</th>
                  <th scope="col" className="p-3">Email</th>
                  <th scope="col" className="p-3">Assigned</th>
                  <th scope="col" className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE5DA]">
                {license.seats.map((seat) => (
                  <tr key={seat.id}>
                    <td className="p-3 font-medium text-[#14253A]">{seat.fullName}</td>
                    <td className="p-3">{seat.email}</td>
                    <td className="p-3 text-xs text-[#657B8D]">
                      {new Date(seat.assignedAt).toLocaleDateString("en-GB")}
                    </td>
                    <td className="p-3">
                      <button
                        type="button"
                        onClick={() => handleRemoveSeat(seat.id)}
                        className="text-xs font-semibold text-[#9E1B1B] hover:underline cursor-pointer"
                      >
                        Remove seat
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {license.ownerUserId === user.id && (
            <form onSubmit={handleAddSeat} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-5">
                <label htmlFor="seat-email" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                  Colleague Email
                </label>
                <input
                  id="seat-email"
                  type="email"
                  required
                  value={seatEmail}
                  onChange={(e) => setSeatEmail(e.target.value)}
                  className="rri-input"
                  placeholder="colleague@company.com"
                />
              </div>
              <div className="sm:col-span-4">
                <label htmlFor="seat-name" className="block text-xs font-bold uppercase text-[#14253A] mb-1">
                  Full Name
                </label>
                <input
                  id="seat-name"
                  type="text"
                  value={seatName}
                  onChange={(e) => setSeatName(e.target.value)}
                  className="rri-input"
                />
              </div>
              <div className="sm:col-span-3">
                <button
                  type="submit"
                  disabled={seatLoading || license.seats.length >= license.maxSeats}
                  className="rri-btn-primary w-full"
                >
                  {seatLoading ? "Adding..." : "Add Named User"}
                </button>
              </div>
              {seatError && (
                <p role="alert" className="sm:col-span-12 text-xs text-[#9E1B1B] font-semibold">
                  {seatError}
                </p>
              )}
            </form>
          )}
        </section>
      )}

      {/* 4. Orders & Invoices */}
      <section>
        <h2 className="font-serif-rri text-2xl font-bold text-[#14253A] mb-4">
          Purchases &amp; Invoices ({orders.length})
        </h2>
        {orders.length === 0 ? (
          <p className="text-sm text-[#657B8D]">No orders recorded yet.</p>
        ) : (
          <div className="overflow-x-auto border border-[#DCD6CA] bg-white">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Order and invoice history</caption>
              <thead className="bg-[#14253A] text-white text-xs uppercase tracking-wider">
                <tr>
                  <th scope="col" className="p-3">Invoice</th>
                  <th scope="col" className="p-3">Offer / Item</th>
                  <th scope="col" className="p-3">Amount (excl. VAT)</th>
                  <th scope="col" className="p-3">Status</th>
                  <th scope="col" className="p-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE5DA]">
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td className="p-3 font-mono text-xs font-semibold text-[#14253A]">
                      {order.invoiceNumber}
                      {order.isSandbox && (
                        <span className="ml-2 text-[10px] px-1.5 py-0.5 bg-[#EAE5DA] font-sans">
                          SANDBOX
                        </span>
                      )}
                    </td>
                    <td className="p-3">
                      {order.reportSlug ? order.reportSlug : order.offerId}
                    </td>
                    <td className="p-3 font-semibold">€{order.amountEur}</td>
                    <td className="p-3 uppercase text-xs font-semibold">{order.status}</td>
                    <td className="p-3 text-xs text-[#657B8D]">
                      {new Date(order.createdAt).toLocaleDateString("en-GB")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
