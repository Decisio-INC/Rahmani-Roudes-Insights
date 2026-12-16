interface BrandMarkProps {
  size?: number;
  variant?: "dark" | "light";
}

export function BrandMark({ size = 44, variant = "dark" }: BrandMarkProps) {
  const bg = variant === "dark" ? "#14253A" : "#FFFFFF";
  const fg = variant === "dark" ? "#FFFFFF" : "#14253A";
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
      {/* Clean solid editorial square with zero inner white border */}
      <rect x="0" y="0" width="44" height="44" fill={bg} />
      {/* Subtle crimson editorial spine accent along the bottom edge */}
      <rect x="0" y="40" width="44" height="4" fill={accent} />
      {/* Crisp high-contrast Didone/editorial serif RR monogram */}
      <text
        x="22"
        y="27"
        textAnchor="middle"
        fill={fg}
        fontFamily="var(--font-rri-display), Georgia, 'Times New Roman', serif"
        fontWeight="700"
        fontSize="19"
        letterSpacing="-1.2"
      >
        RR
      </text>
    </svg>
  );
}

interface BrandLockupProps {
  size?: "lg" | "md" | "sm" | "xs";
  variant?: "dark" | "light";
}

const LOCKUP_TOKENS: Record<
  NonNullable<BrandLockupProps["size"]>,
  {
    mark: number;
    gap: string;
    title: string;
    sub: string;
  }
> = {
  lg: {
    mark: 44,
    gap: "gap-3.5",
    title: "text-xl sm:text-[22px]",
    sub: "text-[10px] tracking-[0.28em] mt-1.5",
  },
  md: {
    mark: 40,
    gap: "gap-3",
    title: "text-lg sm:text-[19px]",
    sub: "text-[9.5px] tracking-[0.26em] mt-1",
  },
  sm: {
    mark: 30,
    gap: "gap-2.5",
    title: "text-[14px]",
    sub: "text-[8px] tracking-[0.24em] mt-1",
  },
  xs: {
    mark: 24,
    gap: "gap-2",
    title: "text-[11.5px]",
    sub: "text-[7px] tracking-[0.22em] mt-0.5",
  },
};

export function BrandLockup({ size = "lg", variant = "dark" }: BrandLockupProps) {
  const token = LOCKUP_TOKENS[size];
  const titleColor = variant === "dark" ? "text-[#14253A]" : "text-white";

  return (
    <span className={`inline-flex items-center ${token.gap}`}>
      <BrandMark size={token.mark} variant={variant} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif-rri font-bold tracking-tight ${token.title} ${titleColor}`}>
          Rahmani-Roudès
        </span>
        <span className={`font-sans font-bold uppercase text-[#9E1B1B] ${token.sub}`}>
          INSIGHTS
        </span>
      </span>
    </span>
  );
}
