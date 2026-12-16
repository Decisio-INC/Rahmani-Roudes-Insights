import type { Collection, Report } from "@/lib/types";

interface ReportCoverProps {
  report: Report;
  collection?: Collection | null;
  size?: "hero" | "card";
}

export function ReportCover({ report, collection, size = "card" }: ReportCoverProps) {
  const accent = report.coverTheme || collection?.colorHex || "#14253A";
  const isHero = size === "hero";

  return (
    <div
      className={`relative aspect-[16/10] w-full bg-white border border-[#DCD6CA] flex flex-col justify-between overflow-hidden ${
        isHero ? "p-6 sm:p-8 shadow-[0_24px_48px_rgba(20,37,58,0.14)]" : "p-4 sm:p-5"
      }`}
      style={{ borderTopWidth: isHero ? "8px" : "6px", borderTopColor: accent }}
    >
      <div className="flex items-start justify-between gap-3 border-b border-[#EAE5DA] pb-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-6 h-6 bg-[#14253A] text-white flex items-center justify-center font-serif-rri font-bold text-[10px]"
          >
            RR
          </span>
          <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#14253A]">
            Rahmani-Roudès Insights
          </span>
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-[0.08em] px-2 py-0.5 bg-[#EAE5DA] text-[#14253A] shrink-0">
          {report.isExecutiveOnly
            ? "Executive Dossier"
            : report.hasFreeSample
            ? "Demo Sample"
            : "In Preparation"}
        </span>
      </div>

      <div className="my-auto py-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#657B8D] mb-1.5">
          {collection ? `${collection.code} · ${collection.title}` : report.collectionSlug}
        </p>
        <h3
          className={`font-serif-rri font-bold text-[#14253A] leading-tight ${
            isHero ? "text-xl sm:text-2xl" : "text-base sm:text-lg rri-clamp-2"
          }`}
        >
          {report.title}
        </h3>
        {isHero && (
          <p className="text-xs sm:text-sm text-[#30343B] mt-2 line-clamp-2">
            {report.subtitle}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#EAE5DA] pt-2.5 text-[10px] text-[#657B8D] uppercase tracking-wider">
        <span>{report.pageCount ? `${report.pageCount} pages · PDF` : "Strategic Report"}</span>
        <span className="font-semibold text-[#14253A]">
          {report.publishedAt ? report.publishedAt.slice(0, 4) : "Forthcoming"}
        </span>
      </div>
    </div>
  );
}
