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

      {/* 1. Executive Editorial Hero */}
      <section className="rri-wrap py-14 sm:py-20">
        <div className="rri-hero-grid">
          <div className="min-w-0">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block w-8 h-[2px] bg-[#9E1B1B]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E1B1B]">
                {BRAND.positioning}
              </p>
            </div>
            <h1 className="font-serif-rri text-3xl sm:text-[46px] font-bold text-[#14253A] leading-[1.09] tracking-tight mb-6">
              Decisive Organizational Intelligence for Leaders Reshaping How Enterprises Work.
            </h1>
            <p className="font-editorial-body text-lg sm:text-xl text-[#14253A] italic mb-4">
              “{BRAND.tagline}”
            </p>
            <p className="text-base text-[#30343B] leading-relaxed max-w-xl mb-8">
              As bounded agentic delegation, polycentric governance, and compressed capital velocity
              redraw institutional moats every quarter, executive committees cannot rely on
              ephemeral commentary or protracted advisory retainers. Acquire structured, comparative
              PDF monographs engineered to diagnose operating-model entropy, cut decision latency,
              and anchor board-level capital reallocation across 24-to-60-month horizons.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {heroReport && heroReport.hasFreeSample ? (
                <FreeSampleModal
                  reportSlug={heroReport.slug}
                  reportTitle={heroReport.title}
                  triggerLabel="Download Free Executive Sample"
                  triggerClassName="rri-btn-crimson"
                />
              ) : (
                <Link href="/library" className="rri-btn-crimson">
                  Explore Free Research
                </Link>
              )}
              <Link href="/membership" className="rri-btn-primary">
                View Membership Plans
              </Link>
              <Link href="/library" className="rri-btn-outline">
                Browse Library ({reports.length})
              </Link>
            </div>
          </div>

          {heroReport && (
            <div className="min-w-0">
              <Link href={`/reports/${heroReport.slug}`} className="block no-underline group">
                <ReportCover report={heroReport} collection={heroCollection} size="hero" />
              </Link>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#657B8D]">
                <span>
                  Flagship monograph:{" "}
                  <Link
                    href={`/reports/${heroReport.slug}`}
                    className="text-[#14253A] font-semibold underline hover:text-[#9E1B1B]"
                  >
                    {heroReport.title}
                  </Link>
                </span>
                <span>{heroReport.format}</span>
              </div>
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
              From AI-Native Operating Models to Post-Hierarchical Design
            </p>
          </div>
          <div className="py-3 sm:py-0 sm:px-8">
            <p className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A]">
              {reports.length} Monographs
            </p>
            <p className="text-xs uppercase tracking-[0.12em] text-[#657B8D] mt-1">
              Instant PDF Sample Excerpts &amp; Standardized Research Editions
            </p>
          </div>
          <div className="py-3 sm:py-0 sm:pl-8">
            <p className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A]">
              Zero Retainers
            </p>
            <p className="text-xs uppercase tracking-[0.12em] text-[#657B8D] mt-1">
              Self-Serve Licensing · Instant Digital Delivery · Automated VAT Invoicing
            </p>
          </div>
        </div>
        <hr className="rri-hair" />
      </section>

      {/* 3. Featured Research Catalog (4-Column Grid) */}
      <section className="rri-wrap py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
              Featured Publications
            </p>
            <h2 className="font-serif-rri text-2xl sm:text-3xl font-bold text-[#14253A] mt-1">
              Essential Monographs for Strategy &amp; Transformation Leaders
            </h2>
          </div>
          <Link href="/library" className="inline-flex items-center min-h-[44px] md:min-h-0 text-sm font-semibold text-[#14253A] underline hover:text-[#9E1B1B]">
            Explore full library ({reports.length} studies) →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredReports.map((report) => {
            const col = collections.find((c) => c.slug === report.collectionSlug) ?? null;
            return (
              <article key={report.id} className="flex flex-col justify-between border-b border-[#DCD6CA] pb-5">
                <div>
                  <Link href={`/reports/${report.slug}`} className="block no-underline mb-3.5 group">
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
                  <p className="text-xs text-[#30343B] mt-2 line-clamp-2 leading-relaxed">
                    {report.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EAE5DA] flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#14253A]">
                    €{report.priceEur}{" "}
                    <span className="font-normal text-[#657B8D]">· Free PDF sample</span>
                  </span>
                  <Link href={`/reports/${report.slug}`} className="inline-flex items-center min-h-[44px] md:min-h-0 font-semibold text-[#9E1B1B] hover:underline">
                    Read brief →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Editorial Value Proposition: Why Leaders Subscribe */}
      <section className="border-y border-[#DCD6CA] bg-[#FCFBF8] py-16">
        <div className="rri-wrap grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B] mb-2">
              The Institutional Advantage
            </p>
            <h2 className="font-serif-rri text-2xl sm:text-3xl font-bold text-[#14253A] leading-tight mb-4">
              Why Executive Committees Replace Bespoke Advisory with Standardized Foresight
            </h2>
            <p className="font-editorial-body text-base text-[#30343B] leading-relaxed mb-4">
              Legacy advisory engagements lock capital into six-figure retainers that materialize
              after structural discontinuities have already shifted competitive parity. Conversely,
              unverified commentary dilutes causal organizational signal with ephemeral noise.
            </p>
            <p className="text-sm text-[#30343B] leading-relaxed mb-6">
              <strong>Rahmani-Roudès Insights</strong> resolves that asymmetry: disciplined,
              prospective organizational intelligence distilled into repeatable 11-section PDF
              monographs, available immediately at €79 per report or €299/year for full institutional
              archive access.
            </p>
            <Link href="/membership" className="rri-btn-primary">
              Compare Individual &amp; Corporate Plans
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="border border-[#DCD6CA] bg-white p-6 rri-editorial-card">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9E1B1B] mb-2">
                01 · Causal Architecture
              </p>
              <h3 className="font-serif-rri text-lg font-bold text-[#14253A] mb-2">
                11-Section Monograph Standard
              </h3>
              <p className="text-sm text-[#30343B] leading-relaxed">
                Every edition progresses rigorously from weak-signal sensing and comparative matrices
                to 24–60 month strategic scenarios and structural capital reallocation choices.
              </p>
            </div>

            <div className="border border-[#DCD6CA] bg-white p-6 rri-editorial-card">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9E1B1B] mb-2">
                02 · Zero Friction
              </p>
              <h3 className="font-serif-rri text-lg font-bold text-[#14253A] mb-2">
                Instant Access, No Sales Calls
              </h3>
              <p className="text-sm text-[#30343B] leading-relaxed">
                Purchase online in seconds, download via temporary secured links, receive automatic
                VAT-compliant invoices, and provision up to 10 colleagues on Corporate licenses.
              </p>
            </div>

            <div className="border border-[#DCD6CA] bg-white p-6 rri-editorial-card">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9E1B1B] mb-2">
                03 · Analytical Independence
              </p>
              <h3 className="font-serif-rri text-lg font-bold text-[#14253A] mb-2">
                Built for Decision-Makers
              </h3>
              <p className="text-sm text-[#30343B] leading-relaxed">
                Written explicitly for CEOs, CSOs, COOs, CHROs, and transformation architects, free
                from vendor hype, implementation upsells, or superficial trend lists.
              </p>
            </div>

            <div className="border border-[#DCD6CA] bg-white p-6 rri-editorial-card">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9E1B1B] mb-2">
                04 · Continuous Foresight
              </p>
              <h3 className="font-serif-rri text-lg font-bold text-[#14253A] mb-2">
                One Subscription, Full Archive
              </h3>
              <p className="text-sm text-[#30343B] leading-relaxed">
                Annual members unlock the complete catalog across all six collections plus every new
                publication released throughout their subscription year.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RRI Research Framework Band */}
      <section className="bg-[#F6F4EE] border-b border-[#DCD6CA] py-16">
        <div className="rri-wrap grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B] mb-2">
              {BRAND.secondaryTagline}
            </p>
            <h2 className="font-serif-rri text-2xl sm:text-3xl font-bold text-[#14253A] mb-4">
              {BRAND.frameworkName}
            </h2>
            <p className="text-sm text-[#30343B] leading-relaxed mb-5">
              Every study follows a disciplined five-stage analytical method designed to isolate
              causal organizational mechanics rather than surface commentary.
            </p>
            <Link href="/methodology" className="text-sm font-semibold text-[#14253A] underline hover:text-[#9E1B1B]">
              Read full methodology →
            </Link>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 min-w-0">
            {RRI_FRAMEWORK_STAGES.map((stage) => (
              <div key={stage.code} className="bg-white border border-[#DCD6CA] p-4 min-w-0 rri-editorial-card">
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

      {/* 6. Six Research Collections */}
      <section className="rri-wrap py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#657B8D]">
              Editorial Architecture
            </p>
            <h2 className="font-serif-rri text-2xl sm:text-3xl font-bold text-[#14253A] mt-1">
              Six Strategic Research Collections
            </h2>
          </div>
          <Link href="/collections" className="inline-flex items-center min-h-[44px] md:min-h-0 text-sm font-semibold text-[#14253A] underline hover:text-[#9E1B1B]">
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
                className="p-5 text-white no-underline flex flex-col justify-between min-h-[175px] rri-editorial-card border border-transparent"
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

      {/* 7. Five Commercial Offers */}
      <section id="offers" className="rri-wrap pb-8 pt-6">
        <hr className="rri-hair mb-12" />
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
            Access &amp; Licensing
          </p>
          <h2 className="font-serif-rri text-2xl sm:text-3xl font-bold text-[#14253A] mt-1">
            Five Standardized Commercial Offers
          </h2>
          <p className="text-sm text-[#30343B] mt-2 leading-relaxed">
            Begin with a free executive PDF excerpt, acquire a single study on demand, or equip
            your leadership team with annual institutional access.
          </p>
        </div>

        <OffersGrid offers={offers} />
      </section>
    </>
  );
}
