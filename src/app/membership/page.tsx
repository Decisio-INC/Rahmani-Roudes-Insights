import type { Metadata } from "next";
import { getOffers } from "@/lib/db/store";
import { OffersGrid } from "@/components/OffersGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Membership & Offers",
  description:
    "Compare the five standardized offers of Rahmani-Roudès INSIGHTS: Free Research, Research Reports (€79), Individual Membership (€299/yr), Corporate Membership (€1,490/yr), and Executive Intelligence (€3,900/yr).",
};

export default function MembershipPage() {
  const offers = getOffers();

  return (
    <div className="rri-wrap py-12">
      <div className="max-w-3xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
          Institutional Licensing &amp; Access
        </p>
        <h1 className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A] mt-2">
          Commercial Offers &amp; Licensing
        </h1>
        <p className="text-base text-[#30343B] mt-3 leading-relaxed">
          Standardized institutional intelligence delivered with zero sales friction—from instant
          Stripe Checkout and automated VAT invoicing to self-serve corporate seat provisioning. No
          bespoke consulting retainers, custom scoping calls, or manual delivery bottlenecks.
        </p>
      </div>

      <OffersGrid offers={offers} />

      <section className="mt-14 border border-[#DCD6CA] bg-[#F6F4EE] p-6 sm:p-8">
        <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mb-3">
          Standardized Scope &amp; VAT Governance
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#30343B] leading-relaxed">
          <p>
            <strong>Zero-touch provisioning:</strong> Single report purchases unlock permanent
            access in your personal library immediately upon payment confirmation. Corporate
            Membership (up to 10 named seats) and Executive Intelligence (up to 25 named seats)
            include an instant self-serve portal to add or remove colleagues.
          </p>
          <p>
            <strong>International billing &amp; VAT:</strong> Operated from France. Stripe Tax
            calculates applicable French/EU VAT and reverse-charge rules automatically at checkout
            based on customer jurisdiction and VAT number.
          </p>
        </div>
      </section>
    </div>
  );
}
