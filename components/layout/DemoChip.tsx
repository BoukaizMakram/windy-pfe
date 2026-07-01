import { DATA_NOTICE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function DemoChip({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-peach-soft px-3 py-1.5 text-xs font-semibold text-peach",
        className,
      )}
      title="Prototype de fin d'études — les personnes et métriques sont fictives."
    >
      <span className="h-1.5 w-1.5 rounded-full bg-peach" />
      {DATA_NOTICE}
    </span>
  );
}
