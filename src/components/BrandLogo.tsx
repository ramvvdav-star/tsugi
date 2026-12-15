interface BrandLogoProps {
  variant?: "light" | "dark" | "auto";
  size?: "header" | "footer" | "md" | "sm";
  showTagline?: boolean;
  className?: string;
}

export default function BrandLogo({
  variant = "auto",
  size = "header",
  showTagline,
  className = "",
}: BrandLogoProps) {
  const shouldShowTagline = showTagline ?? size !== "sm";

  const textColorClass =
    variant === "dark"
      ? "text-white"
      : variant === "light"
        ? "text-[#2B2B2B]"
        : "text-[#2B2B2B] dark:text-white";

  const taglineColorClass =
    variant === "dark"
      ? "text-gray-300"
      : variant === "light"
        ? "text-[#374151]"
        : "text-[#374151] dark:text-gray-300";

  const sizeStyles = {
    header: {
      wordmark: "text-2xl sm:text-3xl md:text-[34px] tracking-[0.08em]",
      dot: "w-2 h-2 sm:w-2.5 sm:h-2.5",
      chevron: "w-3.5 h-5 sm:w-4 sm:h-6",
      tagline: "text-[9px] sm:text-[10px] tracking-[0.38em] mt-0.5",
    },
    footer: {
      wordmark: "text-3xl md:text-4xl tracking-[0.08em]",
      dot: "w-2.5 h-2.5",
      chevron: "w-4 h-6",
      tagline: "text-[11px] tracking-[0.4em] mt-1",
    },
    md: {
      wordmark: "text-2xl md:text-3xl tracking-[0.08em]",
      dot: "w-2 h-2",
      chevron: "w-3.5 h-5",
      tagline: "text-[9px] tracking-[0.35em] mt-0.5",
    },
    sm: {
      wordmark: "text-lg tracking-[0.08em]",
      dot: "w-1.5 h-1.5",
      chevron: "w-2.5 h-3.5",
      tagline: "text-[8px] tracking-[0.3em]",
    },
  }[size];

  return (
    <div
      className={`inline-flex flex-col items-center justify-center select-none leading-none ${className}`}
      aria-label="Demo - The Future Of AI"
    >
      <div className={`inline-flex items-center font-black uppercase ${textColorClass} ${sizeStyles.wordmark}`}>
        <span>DE</span>
        <svg
          viewBox="0 0 18 24"
          fill="none"
          aria-hidden="true"
          className={`${sizeStyles.chevron} mx-0.5 shrink-0`}
        >
          <path
            d="M2 2L11 12L2 22H7.5L16.5 12L7.5 2H2Z"
            fill="#84CC16"
          />
        </svg>
        <span>MO</span>
        <span
          aria-hidden="true"
          className={`inline-block rounded-full bg-[#84CC16] ml-1 self-end mb-1 ${sizeStyles.dot}`}
        />
      </div>
      {shouldShowTagline && (
        <span className={`font-medium whitespace-nowrap ${taglineColorClass} ${sizeStyles.tagline}`}>
          The Future Of Ai
        </span>
      )}
    </div>
  );
}
