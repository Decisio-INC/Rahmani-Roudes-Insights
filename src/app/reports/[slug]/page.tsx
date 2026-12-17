import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth/session";
import {
  getCollectionBySlug,
  getReportBySlug,
  hasUserAccessToReport,
} from "@/lib/db/store";
import { getSiteUrl } from "@/lib/env";
import { ReportCover } from "@/components/ReportCover";
import { FreeSampleModal } from "@/components/FreeSampleModal";
import { CheckoutButton } from "@/components/CheckoutButton";
import { SecureDownloadButton } from "@/components/SecureDownloadButton";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const report = getReportBySlug(slug, false);
  if (!report) return { title: "Report Not Found" };
  return {
    title: report.title,
    description: report.subtitle,
    openGraph: {
      title: `${report.title} | Rahmani-Roudès Insights`,
      description: report.subtitle,
      url: `${getSiteUrl()}/reports/${report.slug}`,
    },
  };
}

export default async function ReportDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getCurrentUser();
  const report = getReportBySlug(slug, user?.role === "admin");
  if (!report) notFound();

  const collection = getCollectionBySlug(report.collectionSlug);
  const hasAccess = hasUserAccessToReport(user, report);

  return (
    <div className="rri-wrap py-12">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#657B8D] mb-6">
        <Link href="/library" className="inline-flex items-center min-h-[44px] md:min-h-0 hover:underline">
          Library
        </Link>{" "}
        /{" "}
        {collection && (
          <>
            <Link href={`/collections/${collection.slug}`} className="inline-flex items-center min-h-[44px] md:min-h-0 hover:underline">
              {collection.title}
            </Link>{" "}
            /{" "}
          </>
        )}
        <span className="text-[#14253A] font-semibold">{report.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9E1B1B]">
                {collection ? `Collection ${collection.code} · ${collection.title}` : report.collectionSlug}
              </span>
              {report.isDemo && (
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 bg-[#EAE5DA] text-[#14253A] border border-[#14253A]">
                  {report.hasFreeSample ? "Demo Template Preview" : "In Preparation · Demo Entry"}
                </span>
              )}
              {report.isExecutiveOnly && (
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 bg-[#14253A] text-white">
                  Executive Intelligence Dossier
                </span>
              )}
            </div>

            <h1 className="font-serif-rri text-3xl sm:text-4xl font-bold text-[#14253A] leading-tight">
              {report.title}
            </h1>
            <p className="text-lg text-[#30343B] mt-3 leading-relaxed">{report.subtitle}</p>
          </div>

          <ReportCover report={report} collection={collection} size="hero" />

          {!report.fullAvailableNow && (
            <div className="bg-[#F6F4EE] border-l-4 border-[#14253A] p-4 text-sm text-[#30343B]">
              <strong className="text-[#14253A]">Publication Transparency Notice:</strong>{" "}
              {report.hasFreeSample
                ? "This catalog entry is currently a Demo Template Preview generated with the 11-section RRI layout. No fabricated research data or unverified corporate case metrics are presented."
                : "This report is currently in editorial preparation under the RRI Research Framework. A complete commercial edition has not yet been published."}
            </div>
          )}

          <section className="space-y-4">
            <h2 className="font-serif-rri text-2xl font-bold text-[#14253A] border-b border-[#DCD6CA] pb-2">
              Executive Brief &amp; Editorial Presentation
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#30343B] leading-[1.72] whitespace-pre-line">
              {report.editorialPresentation}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif-rri text-2xl font-bold text-[#14253A] border-b border-[#DCD6CA] pb-2">
              Strategic Questions Addressed
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#30343B]">
              {report.questionsAnswered.map((q, idx) => (
                <li key={q} className="flex items-start gap-3">
                  <span
                    className="font-sans text-xs font-bold text-[#9E1B1B] mt-1 shrink-0"
                    aria-hidden="true"
                  >
                    0{idx + 1}
                  </span>
                  <span className="leading-relaxed">{q}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif-rri text-2xl font-bold text-[#14253A] border-b border-[#DCD6CA] pb-2">
              Key Structural Insights &amp; Decision Frameworks
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#30343B]">
              {report.keyTakeaways.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="font-bold text-[#14253A] shrink-0" aria-hidden="true">
                    ✓
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border border-[#DCD6CA] bg-[#FCFBF8] p-6 space-y-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
                Monograph Architecture
              </p>
              <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mt-1">
                What This Edition Delivers ({report.pageCount ? `${report.pageCount} Pages Target` : "25–50 pp."})
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#30343B] leading-relaxed">
              <div className="border-t border-[#DCD6CA] pt-3">
                <p className="font-bold uppercase tracking-wider text-[#14253A] mb-1">
                  01 · SCQA Pyramid Synthesis &amp; Core Brief
                </p>
                <p>
                  Two-column executive brief framing Situation, Complication, and Strategic
                  Resolution so leadership aligns in minutes before deep-diving.
                </p>
              </div>
              <div className="border-t border-[#DCD6CA] pt-3">
                <p className="font-bold uppercase tracking-wider text-[#14253A] mb-1">
                  02 · Exhibit 1: Operating-Model Matrix
                </p>
                <p>
                  Visual trade-off plot mapping operational decision velocity against fiduciary
                  auditability across classical, modular, and guarded AI-native models.
                </p>
              </div>
              <div className="border-t border-[#DCD6CA] pt-3">
                <p className="font-bold uppercase tracking-wider text-[#14253A] mb-1">
                  03 · Exhibit 2 &amp; 3: Benchmarks &amp; 60m Trajectories
                </p>
                <p>
                  Comparative dimension table alongside 0–60 month strategic inflection scenarios to
                  stress-test organizational resilience early.
                </p>
              </div>
              <div className="border-t border-[#DCD6CA] pt-3">
                <p className="font-bold uppercase tracking-wider text-[#14253A] mb-1">
                  04 · Exhibit 4: Executive Governance Sequencing
                </p>
                <p>
                  Actionable board &amp; C-suite decision-rights gates, ownership assignments, and
                  concrete capital-reallocation priorities.
                </p>
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="border-2 border-[#14253A] bg-white p-6 sm:p-7 space-y-5">
            <div className="flex items-baseline justify-between border-b border-[#EAE5DA] pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#657B8D]">
                  Single Report Edition
                </p>
                <p className="font-serif-rri text-3xl font-bold text-[#14253A] mt-1">
                  €{report.priceEur}
                </p>
              </div>
              <span className="text-xs text-[#657B8D]">Excl. VAT</span>
            </div>

            <dl className="grid grid-cols-2 gap-y-3 text-xs border-b border-[#EAE5DA] pb-4">
              <dt className="text-[#657B8D] uppercase tracking-wider">Format</dt>
              <dd className="font-medium text-[#14253A]">{report.format}</dd>

              <dt className="text-[#657B8D] uppercase tracking-wider">Length</dt>
              <dd className="font-medium text-[#14253A]">
                {report.pageCount ? `${report.pageCount} pages` : "25–50 pp. target"}
              </dd>

              <dt className="text-[#657B8D] uppercase tracking-wider">Status</dt>
              <dd className="font-medium text-[#14253A]">
                {report.fullAvailableNow
                  ? "Published Full PDF"
                  : report.hasFreeSample
                  ? "Demo Sample Ready"
                  : "In Preparation"}
              </dd>
            </dl>

            <div id="free-sample" className="space-y-3">
              {hasAccess ? (
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#14253A] bg-[#F6F4EE] p-3 border border-[#DCD6CA]">
                    You have active library access to this edition.
                  </p>
                  <SecureDownloadButton reportSlug={report.slug} />
                </div>
              ) : (
                <CheckoutButton
                  offerId="research_report"
                  reportSlug={report.slug}
                  label={`Acquire Report (€${report.priceEur})`}
                  className="rri-btn-primary w-full"
                />
              )}

              {report.hasFreeSample && (
                <FreeSampleModal
                  reportSlug={report.slug}
                  reportTitle={report.title}
                  triggerLabel="Download Free Sample Excerpt (PDF)"
                  triggerClassName="rri-btn-crimson w-full"
                />
              )}

              <div className="pt-3 border-t border-[#EAE5DA] text-xs text-[#30343B]">
                <p className="font-semibold text-[#14253A] mb-1">
                  Need full library access for yourself or your organization?
                </p>
                <Link href="/membership" className="inline-flex items-center min-h-[44px] md:min-h-0 text-[#9E1B1B] font-semibold underline">
                  Compare Individual (€299/yr), Corporate (€1,490/yr) &amp; Executive (€3,900/yr) →
                </Link>
              </div>
            </div>
          </div>

          <div className="border border-[#DCD6CA] bg-[#F6F4EE] p-6 space-y-4">
            <h3 className="font-serif-rri text-lg font-bold text-[#14253A]">Target Audience</h3>
            <ul className="space-y-1.5 text-sm text-[#30343B]">
              {report.targetAudience.map((aud) => (
                <li key={aud}>· {aud}</li>
              ))}
            </ul>

            <div className="pt-3 border-t border-[#DCD6CA]">
              <h3 className="font-serif-rri text-sm font-bold text-[#14253A] mb-2">
                Research Topics
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {report.topics.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 bg-white border border-[#DCD6CA] text-[#30343B]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
