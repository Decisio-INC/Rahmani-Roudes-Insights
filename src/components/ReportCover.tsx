import type { Collection, Report } from "@/lib/types";
import { BrandMark } from "@/components/BrandMark";

interface ReportCoverProps {
  report: Report;
  collection?: Collection | null;
  size?: "hero" | "card";
}

function ArchitecturalIllustration({ color, slug }: { color: string; slug: string }) {
  // Deterministic minimal architectural vector motif per collection
  if (slug.includes("ai-native")) {
    return (
      <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
        <circle cx="90" cy="60" r="46" stroke={color} strokeOpacity="0.18" strokeWidth="1.2" fill="none" />
        <circle cx="90" cy="60" r="30" stroke={color} strokeOpacity="0.28" strokeWidth="1.2" fill="none" />
        <circle cx="90" cy="60" r="14" stroke="#9E1B1B" strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
        <line x1="20" y1="60" x2="160" y2="60" stroke={color} strokeOpacity="0.16" strokeWidth="1" />
        <line x1="90" y1="8" x2="90" y2="112" stroke={color} strokeOpacity="0.16" strokeWidth="1" />
        <rect x="87" y="57" width="6" height="6" fill="#9E1B1B" fillOpacity="0.65" />
      </svg>
    );
  }
  if (slug.includes("leadership")) {
    return (
      <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
        <polygon points="90,12 152,104 28,104" stroke={color} strokeOpacity="0.2" strokeWidth="1.2" fill="none" />
        <polygon points="90,32 132,96 48,96" stroke={color} strokeOpacity="0.3" strokeWidth="1.2" fill="none" />
        <line x1="90" y1="12" x2="90" y2="104" stroke="#9E1B1B" strokeOpacity="0.35" strokeWidth="1.2" />
      </svg>
    );
  }
  if (slug.includes("foresight")) {
    return (
      <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
        <path d="M14 96 Q 68 88, 166 20" stroke="#9E1B1B" strokeOpacity="0.45" strokeWidth="1.6" fill="none" />
        <path d="M14 96 Q 82 72, 166 52" stroke={color} strokeOpacity="0.25" strokeWidth="1.2" fill="none" />
        <path d="M14 96 Q 94 94, 166 86" stroke={color} strokeOpacity="0.18" strokeWidth="1" fill="none" />
        <line x1="14" y1="96" x2="166" y2="96" stroke={color} strokeOpacity="0.2" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
      <rect x="24" y="18" width="54" height="84" stroke={color} strokeOpacity="0.2" strokeWidth="1.2" fill="none" />
      <rect x="64" y="30" width="54" height="72" stroke={color} strokeOpacity="0.28" strokeWidth="1.2" fill="none" />
      <rect x="104" y="42" width="54" height="60" stroke="#9E1B1B" strokeOpacity="0.4" strokeWidth="1.3" fill="none" />
      <line x1="16" y1="102" x2="164" y2="102" stroke={color} strokeOpacity="0.25" strokeWidth="1" />
    </svg>
  );
}

export function ReportCover({ report, collection, size = "card" }: ReportCoverProps) {
  const accent = report.coverTheme || collection?.colorHex || "#14253A";
  const isHero = size === "hero";

  return (
    <div
      className={`relative w-full bg-[#FCFBF8] border border-[#D4CEC2] flex flex-col justify-between overflow-hidden ${
        isHero
          ? "min-h-[260px] p-6 sm:p-8 shadow-[0_28px_56px_rgba(20,37,58,0.16)]"
          : "min-h-[210px] p-4 sm:p-5 transition-colors hover:border-[#14253A]"
      }`}
      style={{ borderTopWidth: isHero ? "8px" : "6px", borderTopColor: accent }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 border border-[#EAE5DA]"
      />

      {/* Architectural background visual */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-4 bottom-8 opacity-75 ${
          isHero ? "w-48 h-32" : "w-32 h-24"
        }`}
      >
        <ArchitecturalIllustration color={accent} slug={report.collectionSlug} />
      </div>

      <div className="relative flex items-center justify-between gap-3 border-b border-[#EAE5DA] pb-3">
        <div className="flex items-center gap-2.5">
          <BrandMark size={isHero ? 28 : 22} variant="dark" />
          <span className="font-serif-rri text-[11px] font-bold tracking-tight text-[#14253A]">
            Rahmani-Roudès Insights
          </span>
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-[0.1em] px-2 py-0.5 bg-[#EAE5DA] text-[#14253A] shrink-0">
          {report.isExecutiveOnly
            ? "Executive Dossier"
            : report.hasFreeSample
            ? "PDF Excerpt"
            : "In Preparation"}
        </span>
      </div>

      <div className="relative my-auto py-3 max-w-[88%]">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9E1B1B] mb-1.5">
          {collection ? `${collection.code} · ${collection.title}` : report.collectionSlug}
        </p>
        <h3
          className={`font-serif-rri font-bold text-[#14253A] leading-tight ${
            isHero ? "text-2xl sm:text-[26px]" : "text-base sm:text-lg rri-clamp-2"
          }`}
        >
          {report.title}
        </h3>
        {isHero && (
          <p className="text-xs sm:text-sm text-[#30343B] mt-2.5 line-clamp-2 leading-relaxed">
            {report.subtitle}
          </p>
        )}
      </div>

      <div className="relative flex items-center justify-between border-t border-[#EAE5DA] pt-2.5 text-[10px] text-[#657B8D] uppercase tracking-[0.12em]">
        <span>{report.pageCount ? `${report.pageCount} pages · Digital PDF` : "Strategic Monograph · PDF"}</span>
        <span className="font-semibold text-[#14253A]">
          {report.publishedAt ? report.publishedAt.slice(0, 4) : "2026 Edition"}
        </span>
      </div>
    </div>
  );
}
