import Link from "next/link";
import type { Metadata } from "next";
import { getCollections, getPublishedReports } from "@/lib/db/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Six Research Collections",
  description:
    "Explore the six core editorial domains of Rahmani-Roudès Insights: Organization Design, AI-Native Organizations, Future of Leadership, Strategic Foresight, Organizational Transformation, and Organization Intelligence.",
};

export default function CollectionsPage() {
  const collections = getCollections();
  const reports = getPublishedReports(false);

  return (
    <div className="rri-wrap py-12">
      <div className="max-w-4xl mb-12">
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-block w-8 h-[2px] bg-[#9E1B1B]" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
            Editorial Taxonomy
          </p>
        </div>
        <h1 className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A]">
          Six Strategic Research Collections
        </h1>
        <p className="font-editorial-body text-lg text-[#14253A] mt-4 leading-relaxed">
          Every publication in Rahmani-Roudès Insights is anchored within one of six enduring
          research pillars engineered to decode how complex enterprises design authority, deploy
          autonomous intelligence, and preserve institutional adaptability.
        </p>
        <p className="text-sm sm:text-base text-[#30343B] mt-3 leading-relaxed">
          Rather than reacting to fragmented news cycles or vendor marketing narratives, our
          taxonomy isolates the foundational structural forces reshaping global organizations over
          24-to-60-month horizons: operating-model topology, bounded human-AI execution loops,
          distributed executive judgment, weak-signal foresight, enterprise transformation
          sequencing, and cross-company organizational benchmarks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {collections.map((col) => {
          const colReports = reports.filter((r) => r.collectionSlug === col.slug);
          return (
            <article
              key={col.slug}
              className="border border-[#DCD6CA] bg-white flex flex-col justify-between rri-editorial-card"
              style={{ borderTopWidth: "6px", borderTopColor: col.colorHex }}
            >
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#657B8D] font-semibold">
                  <span>Collection {col.code}</span>
                  <span>
                    {colReports.length} cataloged {colReports.length === 1 ? "monograph" : "monographs"}
                  </span>
                </div>

                <h2 className="font-serif-rri text-2xl font-bold text-[#14253A] mt-2">
                  <Link href={`/collections/${col.slug}`} className="no-underline hover:underline text-[#14253A]">
                    {col.title}
                  </Link>
                </h2>

                <p className="text-sm text-[#30343B] mt-3 leading-relaxed">{col.summary}</p>

                <div className="mt-5 pt-4 border-t border-[#EAE5DA]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#657B8D] mb-2">
                    Core Research Topics
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {col.topics.map((topic) => (
                      <span
                        key={topic}
                        className="text-xs px-2.5 py-1 bg-[#F6F4EE] border border-[#DCD6CA] text-[#30343B]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F6F4EE] border-t border-[#DCD6CA] flex items-center justify-between">
                <Link
                  href={`/collections/${col.slug}`}
                  className="inline-flex items-center min-h-[44px] md:min-h-0 text-sm font-semibold text-[#14253A] hover:text-[#9E1B1B]"
                >
                  Open collection dossier →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
