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
      <div className="max-w-3xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
          Central Catalog
        </p>
        <h1 className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A] mt-2">
          Research Library
        </h1>
        <p className="text-base text-[#30343B] mt-3 leading-relaxed">
          Search and filter prospective monographs across six core domains of strategic
          organizational intelligence, from bounded agentic operating models to polycentric
          governance. Entries marked as Demo Template or In Preparation reflect our initial
          editorial catalog transparently.
        </p>
      </div>

      <LibraryExplorer reports={reports} collections={collections} />
    </div>
  );
}
