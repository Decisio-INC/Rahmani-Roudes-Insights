import type { Collection, Report } from "@/lib/types";
import { BrandLockup } from "@/components/BrandMark";

interface ReportCoverProps {
  report: Report;
  collection?: Collection | null;
  size?: "hero" | "card";
}

function ArchitecturalIllustration({ color, slug }: { color: string; slug: string }) {
  if (slug.includes("ai-native")) {
    return (
      <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
        <circle
          cx="90"
          cy="60"
          r="46"
          stroke={color}
          strokeOpacity="0.22"
          strokeWidth="1.2"
          fill="none"
          className="rri-svg-layer rri-svg-layer-1"
        />
        <circle
          cx="90"
          cy="60"
          r="30"
          stroke={color}
          strokeOpacity="0.34"
          strokeWidth="1.3"
          fill="none"
          className="rri-svg-layer rri-svg-layer-2"
        />
        <circle
          cx="90"
          cy="60"
          r="14"
          stroke="#9E1B1B"
          strokeOpacity="0.6"
          strokeWidth="1.7"
          fill="none"
          className="rri-svg-layer rri-svg-layer-3"
        />
        <line x1="20" y1="60" x2="160" y2="60" stroke={color} strokeOpacity="0.18" strokeWidth="1" />
        <line x1="90" y1="8" x2="90" y2="112" stroke={color} strokeOpacity="0.18" strokeWidth="1" />
        <g className="rri-svg-layer rri-svg-layer-4">
          <circle cx="136" cy="60" r="3.5" fill={color} fillOpacity="0.7" />
          <circle cx="90" cy="30" r="3.5" fill={color} fillOpacity="0.7" />
          <rect x="87" y="57" width="6" height="6" fill="#9E1B1B" fillOpacity="0.88" />
        </g>
      </svg>
    );
  }
  if (slug.includes("leadership")) {
    return (
      <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
        <polygon
          points="90,12 152,104 28,104"
          stroke={color}
          strokeOpacity="0.24"
          strokeWidth="1.2"
          fill="none"
          className="rri-svg-layer rri-svg-layer-1"
        />
        <polygon
          points="90,32 132,96 48,96"
          stroke={color}
          strokeOpacity="0.38"
          strokeWidth="1.4"
          fill="none"
          className="rri-svg-layer rri-svg-layer-2"
        />
        <line
          x1="90"
          y1="12"
          x2="90"
          y2="104"
          stroke="#9E1B1B"
          strokeOpacity="0.55"
          strokeWidth="1.5"
          className="rri-svg-layer rri-svg-layer-3"
        />
        <g className="rri-svg-layer rri-svg-layer-4">
          <circle cx="90" cy="32" r="3.5" fill="#9E1B1B" fillOpacity="0.85" />
          <circle cx="48" cy="96" r="3" fill={color} fillOpacity="0.65" />
          <circle cx="132" cy="96" r="3" fill={color} fillOpacity="0.65" />
        </g>
      </svg>
    );
  }
  if (slug.includes("foresight")) {
    return (
      <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
        <path
          d="M14 96 Q 68 88, 166 20"
          stroke="#9E1B1B"
          strokeOpacity="0.6"
          strokeWidth="1.8"
          fill="none"
          className="rri-svg-layer rri-svg-layer-3"
        />
        <path
          d="M14 96 Q 82 72, 166 52"
          stroke={color}
          strokeOpacity="0.36"
          strokeWidth="1.4"
          fill="none"
          className="rri-svg-layer rri-svg-layer-2"
        />
        <path
          d="M14 96 Q 94 94, 166 86"
          stroke={color}
          strokeOpacity="0.22"
          strokeWidth="1.1"
          fill="none"
          className="rri-svg-layer rri-svg-layer-1"
        />
        <line x1="14" y1="96" x2="166" y2="96" stroke={color} strokeOpacity="0.25" strokeWidth="1" />
        <g className="rri-svg-layer rri-svg-layer-4">
          <circle cx="166" cy="20" r="3.8" fill="#9E1B1B" fillOpacity="0.88" />
          <circle cx="166" cy="52" r="3" fill={color} fillOpacity="0.65" />
        </g>
      </svg>
    );
  }
  if (slug.includes("transformation")) {
    return (
      <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
        <rect
          x="22"
          y="36"
          width="48"
          height="48"
          stroke={color}
          strokeOpacity="0.24"
          strokeWidth="1.2"
          fill="none"
          className="rri-svg-layer rri-svg-layer-1"
        />
        <polygon
          points="78,24 126,60 78,96"
          stroke={color}
          strokeOpacity="0.38"
          strokeWidth="1.4"
          fill="none"
          className="rri-svg-layer rri-svg-layer-2"
        />
        <rect
          x="114"
          y="30"
          width="44"
          height="60"
          stroke="#9E1B1B"
          strokeOpacity="0.6"
          strokeWidth="1.6"
          fill="none"
          className="rri-svg-layer rri-svg-layer-3"
        />
        <line
          x1="46"
          y1="60"
          x2="136"
          y2="60"
          stroke="#9E1B1B"
          strokeOpacity="0.45"
          strokeWidth="1.3"
          className="rri-svg-layer rri-svg-layer-4"
        />
      </svg>
    );
  }
  if (slug.includes("intelligence")) {
    return (
      <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
        <g className="rri-svg-layer rri-svg-layer-1" stroke={color} strokeOpacity="0.22" strokeWidth="1">
          <line x1="24" y1="30" x2="156" y2="30" />
          <line x1="24" y1="60" x2="156" y2="60" />
          <line x1="24" y1="90" x2="156" y2="90" />
          <line x1="54" y1="14" x2="54" y2="106" />
          <line x1="90" y1="14" x2="90" y2="106" />
          <line x1="126" y1="14" x2="126" y2="106" />
        </g>
        <polyline
          points="32,88 54,60 90,66 126,30 152,22"
          stroke="#9E1B1B"
          strokeOpacity="0.68"
          strokeWidth="1.8"
          fill="none"
          className="rri-svg-layer rri-svg-layer-2"
        />
        <g className="rri-svg-layer rri-svg-layer-3">
          <circle cx="54" cy="60" r="3.5" fill={color} fillOpacity="0.7" />
          <circle cx="90" cy="66" r="3.5" fill={color} fillOpacity="0.7" />
          <circle cx="126" cy="30" r="4" fill="#9E1B1B" fillOpacity="0.9" />
        </g>
        <rect
          x="120"
          y="24"
          width="12"
          height="12"
          stroke="#9E1B1B"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          fill="none"
          className="rri-svg-layer rri-svg-layer-4"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
      <rect
        x="24"
        y="18"
        width="54"
        height="84"
        stroke={color}
        strokeOpacity="0.24"
        strokeWidth="1.2"
        fill="none"
        className="rri-svg-layer rri-svg-layer-1"
      />
      <rect
        x="64"
        y="30"
        width="54"
        height="72"
        stroke={color}
        strokeOpacity="0.36"
        strokeWidth="1.3"
        fill="none"
        className="rri-svg-layer rri-svg-layer-2"
      />
      <rect
        x="104"
        y="42"
        width="54"
        height="60"
        stroke="#9E1B1B"
        strokeOpacity="0.58"
        strokeWidth="1.6"
        fill="none"
        className="rri-svg-layer rri-svg-layer-3"
      />
      <g className="rri-svg-layer rri-svg-layer-4">
        <line x1="16" y1="102" x2="164" y2="102" stroke={color} strokeOpacity="0.3" strokeWidth="1.2" />
        <rect x="128" y="69" width="6" height="6" fill="#9E1B1B" fillOpacity="0.82" />
      </g>
    </svg>
  );
}

export function ReportCover({ report, collection, size = "card" }: ReportCoverProps) {
  const accent = report.coverTheme || collection?.colorHex || "#14253A";
  const isHero = size === "hero";

  return (
    <div
      className={`group relative w-full bg-[#FCFBF8] border border-[#D4CEC2] flex flex-col justify-between overflow-hidden rri-editorial-card ${
        isHero
          ? "min-h-[270px] p-6 sm:p-8 shadow-[0_28px_56px_rgba(20,37,58,0.14)]"
          : "min-h-[218px] p-4 sm:p-5"
      }`}
      style={{ borderTopWidth: isHero ? "8px" : "6px", borderTopColor: accent }}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 bottom-7 sm:right-4 sm:bottom-8 ${
          isHero
            ? "w-36 h-24 opacity-45 sm:w-52 sm:h-36 sm:opacity-90"
            : "w-24 h-16 opacity-40 sm:w-36 sm:h-24 sm:opacity-90"
        }`}
      >
        <ArchitecturalIllustration color={accent} slug={report.collectionSlug} />
      </div>

      <div className="relative flex items-center justify-between gap-3 border-b border-[#EAE5DA] pb-3">
        <BrandLockup size={isHero ? "sm" : "xs"} variant="dark" />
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
        <span>
          {report.pageCount ? `${report.pageCount} pages · Digital PDF` : "Strategic Monograph · PDF"}
        </span>
        <span className="font-semibold text-[#14253A]">
          {report.publishedAt ? report.publishedAt.slice(0, 4) : "2026 Edition"}
        </span>
      </div>
    </div>
  );
}
