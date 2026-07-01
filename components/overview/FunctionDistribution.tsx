import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GrowBar } from "@/components/gsap/GrowBar";
import type { OverviewMetrics } from "@/lib/types";

export function FunctionDistribution({ data }: { data: OverviewMetrics["parFonction"] }) {
  const max = Math.max(...data.map((d) => d.count), 1);
  return (
    <Card className="p-6 sm:p-8">
      <SectionHeading
        title="Répartition par fonction"
        subtitle="20 collaborateurs, 6 fonctions"
      />
      <div className="mt-7 space-y-4">
        {data.map((row, i) => (
          <div key={row.categorie} className="flex items-center gap-4">
            <span className="w-[150px] shrink-0 text-[13.5px] font-semibold text-ink-soft">
              {row.label}
            </span>
            <GrowBar
              value={(row.count / max) * 100}
              tone="ink"
              height={10}
              delay={0.1 + i * 0.07}
            />
            <span className="display w-6 shrink-0 text-right text-[15px] text-ink tabular-nums">
              {row.count}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
