import Link from "next/link";
import { BRAND, RRI_FRAMEWORK_STAGES } from "@/lib/data/seed";
import { getCollections, getOffers, getPublishedReports } from "@/lib/db/store";
import { getSiteUrl } from "@/lib/env";
import { ReportCover } from "@/components/ReportCover";
import { FreeSampleModal } from "@/components/FreeSampleModal";
import { OffersGrid } from "@/components/OffersGrid";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const collections = getCollections();
  const reports = getPublishedReports(false);
  const offers = getOffers();

  const heroReport = reports[0];
  const heroCollection = collections.find((c) => c.slug === heroReport?.collectionSlug) ?? null;
  const featuredReports = reports.slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: BRAND.name,
        url: getSiteUrl(),
        description: BRAND.positioning,
      },
      {
        "@type": "WebSite",
        name: BRAND.name,
        url: getSiteUrl(),
        publisher: {
          "@type": "Organization",
          name: BRAND.name,
        },
      },
      {
        "@type": "ItemList",
        name: "Strategic Research Reports",
        itemListElement: reports.map((r, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${getSiteUrl()}/reports/${r.slug}`,
          name: r.title,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Editorial Hero */}
      <section className="rri-wrap py-14 sm:py-20">
        <div className="rri-hero-grid">
          <div className="min-w-0">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block w-8 h-[2px] bg-[#9E1B1B]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E1B1B]">
                {BRAND.positioning}
              </p>
            </div>
            <h1 className="font-serif-rri text-3xl sm:text-5xl font-bold text-[#14253A] leading-[1.1] tracking-tight mb-6">
              {BRAND.tagline}
            </h1>
            <p className="text-base sm:text-lg text-[#30343B] leading-relaxed max-w-xl mb-8">
              Rahmani-Roudès Insights is an independent research institution producing analytical
              monographs on organizational design, AI-native operating models, leadership
              architecture, and corporate transformation.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {heroReport && heroReport.hasFreeSample ? (
                <FreeSampleModal
                  reportSlug={heroReport.slug}
                  reportTitle={heroReport.title}
                  triggerLabel="Get the free sample"
                  triggerClassName="rri-btn-crimson"
                />
              ) : (
                <Link href="/library" className="rri-btn-crimson">
                  Explore free research
                </Link>
              )}
              <Link href="/library" className="rri-btn-outline">
                Browse the library
              </Link>
            </div>
          </div>

          {heroReport && (
            <div className="min-w-0">
              <Link href={`/reports/${heroReport.slug}`} className="block no-underline group">
                <ReportCover report={heroReport} collection={heroCollection} size="hero" />
              </Link>
              <p className="text-xs text-[#657B8D] mt-3">
                Featured template edition:{" "}
                <Link
                  href={`/reports/${heroReport.slug}`}
                  className="text-[#14253A] font-medium underline"
                >
                  {heroReport.title}
                </Link>{" "}
                — {heroReport.format}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 2. Institutional Metrics Strip */}
      <section aria-label="Platform scope" className="rri-wrap">
        <hr className="rri-hair" />
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#DCD6CA] py-8">
          <div className="py-3 sm:py-0 sm:pr-8">
            <p className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A]">
              {collections.length} Collections
            </p>
            <p className="text-xs uppercase tracking-[0.12em] text-[#657B8D] mt-1">
              Core Domains of Organizational Intelligence
            </p>
          </div>
          <div className="py-3 sm:py-0 sm:px-8">
            <p className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A]">
              {reports.length} Studies
            </p>
            <p className="text-xs uppercase tracking-[0.12em] text-[#657B8D] mt-1">
              Initial Editorial Catalog &amp; Demo Templates
            </p>
          </div>
          <div className="py-3 sm:py-0 sm:pl-8">
            <p className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A]">
              5 Stages
            </p>
            <p className="text-xs uppercase tracking-[0.12em] text-[#657B8D] mt-1">
              Proprietary RRI Research Framework
            </p>
          </div>
        </div>
        <hr className="rri-hair" />
      </section>

      {/* 3. Featured Research Catalog (4-Column Grid) */}
      <section className="rri-wrap py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#657B8D]">
              Research Library
            </p>
            <h2 className="font-serif-rri text-2xl sm:text-3xl font-bold text-[#14253A] mt-1">
              Flagship Publications &amp; Catalog
            </h2>
          </div>
          <Link href="/library" className="text-sm font-semibold text-[#14253A] underline hover:text-[#9E1B1B]">
            View all {reports.length} publications →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredReports.map((report) => {
            const col = collections.find((c) => c.slug === report.collectionSlug) ?? null;
            return (
              <article key={report.id} className="flex flex-col justify-between border-b border-[#DCD6CA] pb-5">
                <div>
                  <Link href={`/reports/${report.slug}`} className="block no-underline mb-3">
                    <ReportCover report={report} collection={col} />
                  </Link>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657B8D]">
                    {col?.title || report.collectionSlug}
                  </p>
                  <h3 className="font-serif-rri text-lg font-bold text-[#14253A] mt-1 leading-snug rri-clamp-2">
                    <Link href={`/reports/${report.slug}`} className="no-underline hover:underline text-[#14253A]">
                      {report.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-[#30343B] mt-2 line-clamp-2">{report.subtitle}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EAE5DA] flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#14253A]">
                    €{report.priceEur}{" "}
                    <span className="font-normal text-[#657B8D]">
                      {report.hasFreeSample ? "· Sample PDF" : "· Forthcoming"}
                    </span>
                  </span>
                  <Link href={`/reports/${report.slug}`} className="font-semibold text-[#9E1B1B] hover:underline">
                    Read brief →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. About & RRI Research Framework Band */}
      <section className="bg-[#F6F4EE] border-y border-[#DCD6CA] py-14">
        <div className="rri-wrap grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B] mb-2">
              {BRAND.secondaryTagline}
            </p>
            <h2 className="font-serif-rri text-2xl sm:text-3xl font-bold text-[#14253A] mb-4">
              {BRAND.frameworkName}
            </h2>
            <p className="text-sm text-[#30343B] leading-relaxed mb-5">
              We operate strictly as a digital strategic research house — never custom consulting or
              hourly advisory. Every report applies our five-stage analytical method to turn complex
              organizational shifts into structured executive clarity.
            </p>
            <Link href="/methodology" className="text-sm font-semibold text-[#14253A] underline hover:text-[#9E1B1B]">
              Explore the full methodology →
            </Link>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 min-w-0">
            {RRI_FRAMEWORK_STAGES.map((stage) => (
              <div key={stage.code} className="bg-white border border-[#DCD6CA] p-4 min-w-0">
                <p className="text-[11px] font-bold tracking-[0.14em] text-[#657B8D]">
                  {stage.code}
                </p>
                <h3 className="font-serif-rri text-base font-bold text-[#14253A] mt-1">
                  {stage.step}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9E1B1B] mb-2">
                  {stage.verb}
                </p>
                <p className="text-xs text-[#30343B] leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Six Research Collections (Color-Coded Institutional Tiles) */}
      <section className="rri-wrap py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#657B8D]">
              Editorial Architecture
            </p>
            <h2 className="font-serif-rri text-2xl sm:text-3xl font-bold text-[#14253A] mt-1">
              Six Strategic Research Collections
            </h2>
          </div>
          <Link href="/collections" className="text-sm font-semibold text-[#14253A] underline hover:text-[#9E1B1B]">
            Explore collections →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {collections.map((col) => {
            const count = reports.filter((r) => r.collectionSlug === col.slug).length;
            return (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className="p-5 text-white no-underline flex flex-col justify-between min-h-[170px] transition-opacity hover:opacity-95"
                style={{ backgroundColor: col.colorHex }}
              >
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.14em] uppercase opacity-80">
                    Collection {col.code}
                  </span>
                  <h3 className="font-serif-rri text-lg font-bold text-white mt-2 leading-snug">
                    {col.title}
                  </h3>
                </div>
                <div className="pt-4 border-t border-white/25 flex items-center justify-between text-xs opacity-90">
                  <span>{count} {count === 1 ? "report" : "reports"}</span>
                  <span>→</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. Five Commercial Offers */}
      <section id="offers" className="rri-wrap pb-8 pt-6">
        <hr className="rri-hair mb-12" />
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
            Access &amp; Licensing
          </p>
          <h2 className="font-serif-rri text-2xl sm:text-3xl font-bold text-[#14253A] mt-1">
            Five Standardized Commercial Offers
          </h2>
          <p className="text-sm text-[#30343B] mt-2">
            Purchase a single publication or subscribe for continuous institutional access. Fully
            automated delivery and billing—no advisory calls required.
          </p>
        </div>

        <OffersGrid offers={offers} />
      </section>
    </>
  );
}
