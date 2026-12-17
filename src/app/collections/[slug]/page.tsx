import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCollectionBySlug, getPublishedReports } from "@/lib/db/store";
import { ReportCover } from "@/components/ReportCover";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) return { title: "Collection Not Found" };
  return {
    title: `${col.title} · Collection ${col.code}`,
    description: col.summary,
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const reports = getPublishedReports(false).filter(
    (r) => r.collectionSlug === collection.slug
  );

  return (
    <div className="rri-wrap py-12">
      <nav aria-label="Breadcrumb" className="text-xs text-[#657B8D] mb-6">
        <Link href="/collections" className="hover:underline">
          Collections
        </Link>{" "}
        / <span className="text-[#14253A] font-semibold">{collection.title}</span>
      </nav>

      <div
        className="p-8 sm:p-10 text-white mb-12"
        style={{ backgroundColor: collection.colorHex }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-80">
          Collection {collection.code}
        </p>
        <h1 className="font-serif-rri text-3xl sm:text-4xl font-bold text-white mt-2">
          {collection.title}
        </h1>
        <p className="text-base opacity-90 max-w-2xl mt-3 leading-relaxed">
          {collection.summary}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {collection.topics.map((topic) => (
            <span
              key={topic}
              className="text-xs px-3 py-1 border border-white/30 bg-white/10 text-white"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      <h2 className="font-serif-rri text-2xl font-bold text-[#14253A] mb-6">
        Publications in {collection.title} ({reports.length})
      </h2>

      {reports.length === 0 ? (
        <div className="border border-[#DCD6CA] p-8 bg-[#F6F4EE]">
          <p className="text-sm text-[#30343B]">
            No published reports are currently assigned to this collection.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {reports.map((report) => (
            <article
              key={report.id}
              className="border border-[#DCD6CA] bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <Link href={`/reports/${report.slug}`} className="block no-underline mb-4">
                  <ReportCover report={report} collection={collection} />
                </Link>
                <h3 className="font-serif-rri text-xl font-bold text-[#14253A]">
                  <Link href={`/reports/${report.slug}`} className="no-underline hover:underline text-[#14253A]">
                    {report.title}
                  </Link>
                </h3>
                <p className="text-sm text-[#30343B] mt-2">{report.subtitle}</p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#EAE5DA] flex items-center justify-between text-xs">
                <span className="font-bold text-[#14253A]">€{report.priceEur}</span>
                <Link href={`/reports/${report.slug}`} className="font-semibold text-[#9E1B1B] hover:underline">
                  View report brief →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
