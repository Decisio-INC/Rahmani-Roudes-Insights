import type { Metadata } from "next";
import { getCollections, getPublishedReports } from "@/lib/db/store";
import { LibraryExplorer } from "@/components/LibraryExplorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Research Library",
  description:
    "Browse the Rahmani-Roudès Insights catalog across six collections: Organization Design, AI-Native Organizations, Future of Leadership, Strategic Foresight, Transformation, and Organization Intelligence.",
};

export default function LibraryPage() {
  const reports = getPublishedReports(false);
  const collections = getCollections();

  return (
    <div className="rri-wrap py-12">
      <div className="max-w-4xl mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-block w-8 h-[2px] bg-[#9E1B1B]" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
            Central Catalog
          </p>
        </div>
        <h1 className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A]">
          Research Library
        </h1>
        <p className="font-editorial-body text-lg text-[#14253A] mt-4 leading-relaxed">
          Explore comparative, decision-grade monographs spanning bounded agentic workflows,
          post-hierarchical enterprise topologies, executive accountability, and multi-horizon
          strategic transformation.
        </p>
        <p className="text-sm sm:text-base text-[#30343B] mt-3 leading-relaxed">
          Built for Chief Strategy Officers, Chief Operating Officers, CHROs, founders, and board
          committees, each publication replaces protracted bespoke retainers with immediate
          structural clarity: SCQA pyramid synthesis, comparative operating-model exhibits,
          24-to-60-month scenario trajectories, and concrete governance sequencing. Entries marked
          as Demo Template or In Preparation transparently distinguish our baseline catalog
          architecture prior to primary empirical release.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7">
          <div className="border border-[#DCD6CA] bg-[#FCFBF8] p-4 rri-editorial-card">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9E1B1B]">
              Monograph Architecture
            </p>
            <p className="text-sm font-semibold text-[#14253A] mt-1">
              11-Section Institutional Standard
            </p>
            <p className="text-xs text-[#30343B] mt-1 leading-relaxed">
              Every study applies the five-stage RRI Research Framework (Scan, Analyze, Decode,
              Anticipate, Translate) in repeatable A4 PDF format.
            </p>
          </div>
          <div className="border border-[#DCD6CA] bg-[#FCFBF8] p-4 rri-editorial-card">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9E1B1B]">
              Comparative Exhibits
            </p>
            <p className="text-sm font-semibold text-[#14253A] mt-1">
              Causal Mechanics Over Hype
            </p>
            <p className="text-xs text-[#30343B] mt-1 leading-relaxed">
              Includes decision-rights matrices, operating-model trade-offs, and actionable
              governance gates with zero fabricated client data.
            </p>
          </div>
          <div className="border border-[#DCD6CA] bg-[#FCFBF8] p-4 rri-editorial-card">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9E1B1B]">
              Direct Digital Licensing
            </p>
            <p className="text-sm font-semibold text-[#14253A] mt-1">
              Instant Sample &amp; Full PDF Delivery
            </p>
            <p className="text-xs text-[#30343B] mt-1 leading-relaxed">
              Preview every monograph via instant PDF sample excerpts before acquiring single €79
              editions or full Individual and Corporate archive access.
            </p>
          </div>
        </div>
      </div>

      <LibraryExplorer reports={reports} collections={collections} />
    </div>
  );
}
