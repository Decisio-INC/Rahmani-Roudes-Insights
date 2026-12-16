"use client";

import { Suspense, useId, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { INITIAL_OFFERS, INITIAL_REPORTS } from "@/lib/data/seed";
import type { OfferId } from "@/lib/types";

function SandboxCheckoutForm() {
  const router = useRouter();
  const params = useSearchParams();
  const offerId = (params.get("offerId") || "individual_membership") as OfferId;
  const reportSlug = params.get("reportSlug") || "";

  const offer = INITIAL_OFFERS.find((o) => o.id === offerId) || INITIAL_OFFERS[2];
  const report = reportSlug ? INITIAL_REPORTS.find((r) => r.slug === reportSlug) : null;

  const emailId = useId();
  const nameId = useId();
  const orgId = useId();

  const [email, setEmail] = useState(params.get("email") || "");
  const [fullName, setFullName] = useState(params.get("fullName") || "");
  const [organization, setOrganization] = useState(params.get("organization") || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const subtotal = offer.id === "research_report" && report ? report.priceEur : offer.priceEur;
  const vatAmount = Math.round(subtotal * 0.2 * 100) / 100;
  const totalInclVat = Math.round((subtotal + vatAmount) * 100) / 100;

  async function handleComplete(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout/sandbox/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          offerId: offer.id,
          reportSlug: report?.slug || null,
          email,
          fullName,
          organization,
        }),
      });
      const data = (await res.json()) as { redirectUrl?: string; error?: string };
      if (!res.ok || !data.redirectUrl) {
        setError(data.error || "Unable to complete test order.");
        setLoading(false);
        return;
      }
      router.push(data.redirectUrl);
      router.refresh();
    } catch {
      setError("Network error during sandbox checkout.");
      setLoading(false);
    }
  }

  return (
    <div className="rri-wrap py-12 max-w-2xl">
      <div className="bg-[#EAE5DA] border-l-4 border-[#9E1B1B] p-4 mb-8 text-sm text-[#14253A]">
        <strong>SANDBOX TEST CHECKOUT — NO REAL PAYMENT PROCESSED:</strong> Stripe secret keys are
        not configured in <code>.env.local</code>. Completing this form tests the automated
        provisioning pipeline (account creation, entitlements, corporate seats, and sandbox invoice
        generation) without charging any card.
      </div>

      <div className="border border-[#DCD6CA] bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#657B8D]">
          Order Summary (Test Mode)
        </p>
        <h1 className="font-serif-rri text-2xl font-bold text-[#14253A] mt-1 mb-4">
          {offer.id === "research_report" && report
            ? `${offer.name} — ${report.title}`
            : offer.name}
        </h1>

        <dl className="text-sm border-y border-[#EAE5DA] py-4 space-y-2 mb-6">
          <div className="flex justify-between">
            <dt className="text-[#657B8D]">Subtotal (excl. VAT)</dt>
            <dd className="font-semibold text-[#14253A]">€{subtotal.toFixed(2)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#657B8D]">Estimated French/EU VAT (20%)</dt>
            <dd className="text-[#30343B]">€{vatAmount.toFixed(2)}</dd>
          </div>
          <div className="flex justify-between pt-2 border-t border-[#EAE5DA] font-bold text-[#14253A]">
            <dt>Total (Sandbox Simulation)</dt>
            <dd>€{totalInclVat.toFixed(2)}</dd>
          </div>
        </dl>

        <form onSubmit={handleComplete} className="space-y-4">
          <div>
            <label htmlFor={emailId} className="block text-sm font-semibold text-[#14253A] mb-1">
              Customer Email <span aria-hidden="true">*</span>
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rri-input"
              placeholder="executive@organization.com"
            />
          </div>

          <div>
            <label htmlFor={nameId} className="block text-sm font-semibold text-[#14253A] mb-1">
              Full Name
            </label>
            <input
              id={nameId}
              name="fullName"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="rri-input"
            />
          </div>

          <div>
            <label htmlFor={orgId} className="block text-sm font-semibold text-[#14253A] mb-1">
              Organization Name
            </label>
            <input
              id={orgId}
              name="organization"
              type="text"
              autoComplete="organization"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="rri-input"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-[#9E1B1B] font-medium">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button type="submit" disabled={loading} className="rri-btn-crimson">
              {loading ? "Provisioning..." : "Simulate Test Payment & Provision Access"}
            </button>
            <Link href="/membership" className="rri-btn-outline">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function SandboxCheckoutPage() {
  return (
    <Suspense fallback={<div className="rri-wrap py-12 text-sm">Loading test checkout...</div>}>
      <SandboxCheckoutForm />
    </Suspense>
  );
}
