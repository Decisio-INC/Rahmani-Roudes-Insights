import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, RRI_FRAMEWORK_STAGES } from "@/lib/data/seed";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "RRI Research Framework · Methodology",
  description:
    "Discover the five-stage RRI Research Framework (Scan, Analyze, Decode, Anticipate, Translate) powering Rahmani-Roudès Insights.",
};

export default function MethodologyPage() {
  return (
    <div className="rri-wrap py-12">
      <div className="max-w-4xl mb-12">
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-block w-8 h-[2px] bg-[#9E1B1B]" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
            Proprietary Methodology
          </p>
        </div>
        <h1 className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A]">
          {BRAND.frameworkName}
        </h1>
        <p className="font-editorial-body text-lg sm:text-xl text-[#14253A] mt-4 leading-relaxed">
          A five-stage analytical discipline built to isolate causal organizational mechanics,
          diagnose operating-model entropy, and turn structural foresight into boardroom execution.
        </p>
        <p className="text-sm sm:text-base text-[#30343B] mt-3 leading-relaxed">
          Most executive research fails at one of two extremes: fast commentary that recycles
          headline consensus without explaining how governance actually works, or academic models
          detached from capital allocation and decision latency. Every study produced under{" "}
          <strong className="text-[#14253A]">Rahmani-Roudès Insights</strong> resolves that gap by
          moving systematically through five non-negotiable analytical stages:{" "}
          <strong className="text-[#14253A]">
            Scan, Analyze, Decode, Anticipate, and Translate
          </strong>
          .
        </p>
        <p className="text-sm sm:text-base text-[#30343B] mt-3 leading-relaxed">
          Instead of stopping at descriptive observation, each stage audits incentive structures,
          decision-rights boundaries, coordination trade-offs, and 24-to-60-month scenario
          trajectories so Chief Strategy Officers, Chief Operating Officers, CHROs, and boards can
          govern structural transitions with institutional precision.
        </p>
      </div>

      <div className="space-y-4 mb-14">
        {RRI_FRAMEWORK_STAGES.map((stage) => (
          <div
            key={stage.code}
            className="border border-[#DCD6CA] bg-white p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center rri-editorial-card"
          >
            <div className="md:col-span-3">
              <span className="text-xs font-bold tracking-[0.16em] text-[#657B8D]">
                STAGE {stage.code}
              </span>
              <h2 className="font-serif-rri text-2xl font-bold text-[#14253A] mt-1">
                {stage.step} <span className="text-[#9E1B1B] font-normal">· {stage.verb}</span>
              </h2>
            </div>
            <p className="md:col-span-9 text-sm sm:text-base text-[#30343B] leading-relaxed">
              {stage.description}
            </p>
          </div>
        ))}
      </div>

      <section className="bg-[#F6F4EE] border border-[#DCD6CA] p-7 sm:p-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9E1B1B] mb-1.5">
          Standardized Monograph Blueprint
        </p>
        <h2 className="font-serif-rri text-2xl font-bold text-[#14253A] mb-3">
          11-Section Institutional Report Architecture
        </h2>
        <p className="text-sm text-[#30343B] mb-6 max-w-3xl leading-relaxed">
          Every full publication follows an invariant 11-section blueprint (25–50 pages standard,
          50–80 pages for Executive dossiers), moving from SCQA Pyramid Synthesis and comparative
          exhibits to 60-month scenario trajectories and board governance gates:
        </p>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-[#14253A] font-medium">
          <li>01. Cover Page &amp; SCQA Executive Framing</li>
          <li>02. Two-Column Executive Synthesis</li>
          <li>03. Context &amp; Strategic Weak Signals</li>
          <li>04. Research &amp; Evidence (5-Stage Method)</li>
          <li>05. Emerging Operating Topologies</li>
          <li>06. Corporate Case Studies &amp; Scope</li>
          <li>07. Comparative Structural Benchmark Matrix</li>
          <li>08. C-Suite Strategic Implications</li>
          <li>09. 24-to-60-Month Horizon Scenarios</li>
          <li>10. Executive Governance Recommendations</li>
          <li>11. Sources, Filings &amp; References</li>
        </ol>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/library" className="rri-btn-primary">
            Explore Publications
          </Link>
          <Link href="/membership" className="rri-btn-outline">
            Compare Access Tiers
          </Link>
        </div>
      </section>
    </div>
  );
}
