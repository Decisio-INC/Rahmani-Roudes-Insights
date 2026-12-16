interface BrandMarkProps {
  size?: number;
  variant?: "dark" | "light";
}

export function BrandMark({ size = 44, variant = "dark" }: BrandMarkProps) {
  const bg = variant === "dark" ? "#14253A" : "#FFFFFF";
  const fg = variant === "dark" ? "#FFFFFF" : "#14253A";
  const innerBorder = variant === "dark" ? "rgba(234, 229, 218, 0.28)" : "rgba(20, 37, 58, 0.22)";
  const accent = "#9E1B1B";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className="shrink-0 block"
    >
      {/* Outer architectural square */}
      <rect x="0.5" y="0.5" width="43" height="43" fill={bg} stroke={innerBorder} />
      <rect x="3" y="3" width="38" height="38" stroke={innerBorder} strokeWidth="0.75" />

      {/* Central shared geometric spine */}
      <line x1="22" y1="9" x2="22" y2="35" stroke={fg} strokeWidth="2.2" />

      {/* Left reversed geometric R (mirrored horizontally against central spine) */}
      <path
        d="M22 10.5 H14.5 C11.4 10.5 9.5 12.4 9.5 15.2 C9.5 18 11.4 19.9 14.5 19.9 H22"
        stroke={fg}
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M17.2 19.9 L9.8 33.5"
        stroke={fg}
        strokeWidth="2.1"
        strokeLinecap="square"
      />

      {/* Right forward geometric R (interlocked on shared central spine) */}
      <path
        d="M22 10.5 H29.5 C32.6 10.5 34.5 12.4 34.5 15.2 C34.5 18 32.6 19.9 29.5 19.9 H22"
        stroke={fg}
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M26.8 19.9 L34.2 33.5"
        stroke={fg}
        strokeWidth="2.1"
        strokeLinecap="square"
      />

      {/* Subtle crimson architectural keystone at base of spine */}
      <rect x="20.5" y="31.5" width="3" height="3" fill={accent} />
    </svg>
  );
}
