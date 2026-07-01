import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedNumber } from "@/components/gsap/AnimatedNumber";
import { GrowBar } from "@/components/gsap/GrowBar";
import { TEAM_HEALTH, TEAM_HEALTH_NOTE } from "@/lib/constants";

export function TeamHealth() {
  return (
    <Card className="p-6 sm:p-8">
      <SectionHeading
        title="Santé de l'équipe"
        subtitle="Indicateurs qualitatifs agrégés (auto-évaluation)"
      />
      <div className="mt-7 space-y-5">
        {TEAM_HEALTH.map((row, i) => (
          <div key={row.label}>
            <div className="flex items-baseline justify-between">
              <span className="text-[14px] font-semibold text-ink-soft">
                {row.label}
              </span>
              <span className="display text-[15px] text-ink tabular-nums">
                <AnimatedNumber value={row.value} suffix=" %" />
              </span>
            </div>
            <GrowBar
              value={row.value}
              tone="ink"
              height={8}
              delay={0.1 + i * 0.08}
              className="mt-2.5"
            />
          </div>
        ))}
      </div>
      <p className="mt-7 rounded-2xl bg-chip px-5 py-4 text-[13.5px] leading-relaxed text-ink-soft">
        {TEAM_HEALTH_NOTE}
      </p>
    </Card>
  );
}
