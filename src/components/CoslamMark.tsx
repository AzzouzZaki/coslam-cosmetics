export function CoslamMark({
  inverted = false,
  compact = false,
}: {
  inverted?: boolean;
  compact?: boolean;
}) {
  const inkColor = inverted ? "oklch(1 0 0)" : "oklch(0.175 0.022 348)";
  const subColor = inverted ? "oklch(1 0 0 / 0.72)" : "oklch(0.415 0.024 348)";
  const accentColor = inverted ? "oklch(0.84 0.075 352)" : "oklch(0.395 0.148 352)";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Geometric C + Hair Droplet Monogram matching the bottle mark */}
      <svg
        width={compact ? "30" : "36"}
        height={compact ? "30" : "36"}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M9 7.5H15.2V16.5C15.2 20.1 17.8 22.6 21.3 22.6C23.5 22.6 25.4 21.5 26.6 19.7L30.8 22.4C28.7 25.8 25.3 27.8 21.1 27.8C14.3 27.8 9 22.9 9 16.2V7.5Z"
          fill={inkColor}
        />
        <path
          d="M23.5 6.8C23.5 6.8 28.4 11.4 28.4 15.1C28.4 17.8 26.2 20 23.5 20C20.8 20 18.6 17.8 18.6 15.1C18.6 11.4 23.5 6.8 23.5 6.8Z"
          fill={accentColor}
        />
        <circle cx="14.2" cy="30.2" r="2.2" fill={accentColor} />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          style={{ color: inkColor }}
          className={`font-sans font-bold tracking-[0.06em] ${compact ? "text-base" : "text-lg sm:text-xl"}`}
        >
          COSLAM
        </span>
        <span
          style={{ color: subColor }}
          className="mt-0.5 font-sans text-[10px] font-medium tracking-[0.22em]"
        >
          COSMETICS
        </span>
      </span>
    </span>
  );
}
