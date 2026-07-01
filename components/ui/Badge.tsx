import { cn } from "@/lib/utils";

export type BadgeVariant = "mint" | "peach" | "neutral" | "sky" | "ink";

const VARIANTS: Record<BadgeVariant, string> = {
  mint: "bg-mint-soft text-mint",
  peach: "bg-peach-soft text-peach",
  neutral: "bg-chip text-chip-ink",
  sky: "bg-sky-soft text-sky",
  ink: "bg-ink text-white",
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "neutral",
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold leading-none",
        VARIANTS[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
