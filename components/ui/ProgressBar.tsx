import { cn } from "@/lib/utils";

type Tone = "ink" | "mint" | "peach" | "sky";

const TONES: Record<Tone, string> = {
  ink: "bg-ink",
  mint: "bg-mint",
  peach: "bg-peach",
  sky: "bg-sky",
};

interface ProgressBarProps {
  value: number;
  tone?: Tone;
  className?: string;
  height?: number;
}

export function ProgressBar({
  value,
  tone = "ink",
  className,
  height = 6,
}: ProgressBarProps) {
  return (
    <div
      className={cn("w-full overflow-hidden rounded-full bg-line", className)}
      style={{ height }}
    >
      <div
        className={cn("h-full rounded-full transition-[width] duration-500", TONES[tone])}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
