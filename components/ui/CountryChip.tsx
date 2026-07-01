import { codeFor, COUNTRY_META } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface CountryChipProps {
  pays: string;
  className?: string;
  showLabel?: boolean;
}

/** Small country chip (2-letter code) — renders consistently across platforms. */
export function CountryChip({ pays, className, showLabel = true }: CountryChipProps) {
  const tint = COUNTRY_META[pays]?.tint ?? "#eeeeec";
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className="grid h-6 w-8 place-items-center rounded-md text-[10px] font-bold tracking-wide text-ink-soft"
        style={{ background: tint }}
      >
        {codeFor(pays)}
      </span>
      {showLabel && <span className="text-sm text-ink-soft">{pays}</span>}
    </span>
  );
}
