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
    stackGap: string;
    title: string;
    sub: string;
  }
> = {
  lg: {
    mark: 44,
    gap: "gap-3.5",
    stackGap: "gap-[5px]",
    title: "text-[21px] sm:text-[22px] leading-[0.9]",
    sub: "text-[9.5px] leading-none tracking-[0.28em]",
  },
  md: {
    mark: 40,
    gap: "gap-3",
    stackGap: "gap-[4px]",
    title: "text-[18px] sm:text-[19px] leading-[0.9]",
    sub: "text-[8.5px] leading-none tracking-[0.26em]",
  },
  sm: {
    mark: 32,
    gap: "gap-2.5",
    stackGap: "gap-[3px]",
    title: "text-[15px] leading-[0.9]",
    sub: "text-[7.5px] leading-none tracking-[0.24em]",
  },
  xs: {
    mark: 26,
    gap: "gap-2",
    stackGap: "gap-[3px]",
    title: "text-[12.5px] leading-[0.9]",
    sub: "text-[6.5px] leading-none tracking-[0.22em]",
  },
};

export function BrandLockup({ size = "lg", variant = "dark" }: BrandLockupProps) {
  const token = LOCKUP_TOKENS[size];
  const titleColor = variant === "dark" ? "text-[#14253A]" : "text-white";

  return (
    <span className={`inline-flex items-center ${token.gap}`}>
      <BrandMark size={token.mark} variant={variant} />
      <span className={`flex flex-col justify-center -translate-y-[1px] ${token.stackGap}`}>
        <span className={`font-serif-rri font-bold tracking-tight ${token.title} ${titleColor}`}>
          Rahmani-Roudès
        </span>
        <span className={`font-sans font-bold uppercase text-[#9E1B1B] pl-[0.5px] ${token.sub}`}>
          INSIGHTS
        </span>
      </span>
    </span>
  );
}
