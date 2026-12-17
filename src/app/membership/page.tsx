import type { Metadata } from "next";
import { getOffers } from "@/lib/db/store";
import { OffersGrid } from "@/components/OffersGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Membership & Offers",
  description:
    "Compare the five standardized offers of Rahmani-Roudès Insights: Free Research, Research Reports (€79), Individual Membership (€299/yr), Corporate Membership (€1,490/yr), and Executive Intelligence (€3,900/yr).",
};

export default function MembershipPage() {
  const offers = getOffers();

  return (
    <div className="rri-wrap py-12">
      <div className="max-w-4xl mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-block w-8 h-[2px] bg-[#9E1B1B]" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
            Institutional Licensing &amp; Access
          </p>
        </div>
        <h1 className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A]">
          Commercial Offers &amp; Executive Licensing
        </h1>
        <p className="font-editorial-body text-lg text-[#14253A] mt-4 leading-relaxed">
          Acquire decision-grade organizational intelligence on demand, replacing six-figure
          advisory retainers and six-month scoping cycles with immediate institutional clarity.
        </p>
        <p className="text-sm sm:text-base text-[#30343B] mt-3 leading-relaxed">
          Executive committees face a recurring capital and timing dilemma: legacy consulting firms
          deliver custom decks long after operating assumptions shift, while fragmented media
          streams dilute signal with superficial noise. <strong className="text-[#14253A]">Rahmani-Roudès Insights</strong> resolves
          this problem through standardized, self-serve research licenses delivering causal analysis,
          comparative benchmarks, and 60-month foresight directly to your leadership desk in seconds.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          <div className="border border-[#DCD6CA] bg-[#FCFBF8] p-5 rri-editorial-card">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9E1B1B] mb-1.5">
              01 · Problem Solved
            </p>
            <h2 className="font-serif-rri text-base font-bold text-[#14253A] mb-2">
              Eliminate Retainer Delay
            </h2>
            <p className="text-xs text-[#30343B] leading-relaxed">
              Access board-ready SCQA synthesis, structural matrices, and governance checklists
              immediately before quarterly committee reviews, without procurement bottlenecks.
            </p>
          </div>
          <div className="border border-[#DCD6CA] bg-[#FCFBF8] p-5 rri-editorial-card">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9E1B1B] mb-1.5">
              02 · Quantifiable Value
            </p>
            <h2 className="font-serif-rri text-base font-bold text-[#14253A] mb-2">
              Predictable Economics
            </h2>
            <p className="text-xs text-[#30343B] leading-relaxed">
              Unlock full individual archive access for less than a single consulting hour (€299/yr),
              or align 10 to 25 leadership seats on shared institutional intelligence.
            </p>
          </div>
          <div className="border border-[#DCD6CA] bg-[#FCFBF8] p-5 rri-editorial-card">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9E1B1B] mb-1.5">
              03 · Direct Outcomes
            </p>
            <h2 className="font-serif-rri text-base font-bold text-[#14253A] mb-2">
              Alignment Across Teams
            </h2>
            <p className="text-xs text-[#30343B] leading-relaxed">
              Equip Strategy, Operations, HR, and AI Transformation leads with a shared vocabulary for
              decision rights, operating models, and transformation sequencing.
            </p>
          </div>
        </div>
      </div>

      <OffersGrid offers={offers} />

      <section className="mt-14 border border-[#DCD6CA] bg-[#F6F4EE] p-6 sm:p-8">
        <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mb-3">
          Standardized Provisioning &amp; International VAT Governance
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#30343B] leading-relaxed">
          <p>
            <strong className="text-[#14253A]">Zero-friction seat governance:</strong> Single report
            purchases unlock permanent access in your personal library immediately upon confirmation.
            Corporate Membership (up to 10 named seats) and Executive Intelligence (up to 25 named
            seats) include an instant self-serve portal to add or revoke colleague access anytime.
          </p>
          <p>
            <strong className="text-[#14253A]">Compliant EU &amp; international billing:</strong>{" "}
            Operated from France with Stripe Checkout. Applicable French/EU VAT and B2B
            reverse-charge rules are computed automatically at checkout alongside instant PDF
            invoicing.
          </p>
        </div>
      </section>
    </div>
  );
}
