import { Repeat } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { OverviewMetrics } from "@/lib/types";

export function InternationalTeam({ data }: { data: OverviewMetrics["parPays"] }) {
  return (
    <Card className="p-6 sm:p-8">
      <SectionHeading
        title="Équipe internationale"
        subtitle={`${data.length} pays · ${data.reduce((a, c) => a + c.count, 0)} collaborateurs`}
      />
      <div className="mt-7 grid grid-cols-2 gap-3">
        {data.map((row) => (
          <div
            key={row.pays}
            className="rounded-2xl bg-chip/70 p-4 transition-colors hover:bg-chip"
          >
            <div className="flex items-center justify-between">
              <span
                className="grid h-9 w-11 place-items-center rounded-lg text-xs font-bold tracking-wide text-ink-soft"
                style={{ background: row.tint }}
              >
                {row.code}
              </span>
              <span className="text-[11px] font-semibold text-muted">
                {row.fuseau}
              </span>
            </div>
            <p className="mt-3 text-[14px] font-bold text-ink">{row.pays}</p>
            <p className="text-[12.5px] text-muted">
              {row.count} collaborateur{row.count > 1 ? "s" : ""}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-start gap-3 rounded-2xl bg-peach-soft px-5 py-4">
        <Repeat size={18} className="mt-0.5 shrink-0 text-peach" strokeWidth={1.9} />
        <p className="text-[13.5px] font-medium leading-snug text-peach">
          3 demandes ont nécessité un relais à cause du décalage horaire.
        </p>
      </div>
    </Card>
  );
}
