import { ShieldCheck } from "lucide-react";
import {
  FORMATION_METRICS,
  GUIDELINES_TAGS,
  QUALITY_REVIEW,
} from "@/lib/constants";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GrowBar } from "@/components/gsap/GrowBar";
import { AnimatedNumber } from "@/components/gsap/AnimatedNumber";
import { Reveal } from "@/components/gsap/Reveal";

export default function FormationPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Formation & qualité"
        description="Suivi des réunions de formation, des feedbacks qualité et du respect des guidelines pédagogiques."
      />

      <Reveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {FORMATION_METRICS.map((m) => (
          <Card key={m.label} hover className="p-6">
            <p className="display-tight text-[38px] leading-none text-ink">{m.value}</p>
            <p className="mt-3 text-[14px] font-semibold text-ink-soft">{m.label}</p>
          </Card>
        ))}
      </Reveal>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Quality review */}
        <Card className="p-6 sm:p-8 lg:col-span-2">
          <SectionHeading
            title="Revue qualité"
            subtitle="Critères évalués lors des feedbacks pédagogiques"
          />
          <div className="mt-7 space-y-5">
            {QUALITY_REVIEW.map((row, i) => (
              <div key={row.label}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[14px] font-semibold text-ink-soft">{row.label}</span>
                  <span className="display text-[15px] text-ink tabular-nums">
                    <AnimatedNumber value={row.value} suffix=" %" />
                  </span>
                </div>
                <GrowBar
                  value={row.value}
                  tone={row.value >= 88 ? "mint" : "ink"}
                  height={8}
                  delay={0.1 + i * 0.07}
                  className="mt-2.5"
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Guidelines */}
        <Card className="p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-chip text-ink">
              <ShieldCheck size={18} strokeWidth={1.8} />
            </span>
            <div>
              <h2 className="display text-lg text-ink">Guidelines enseignants</h2>
              <p className="text-[13px] text-muted">Standards de qualité à respecter</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {GUIDELINES_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-mint-soft px-3.5 py-2 text-[13px] font-semibold text-mint"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-6 rounded-2xl bg-chip px-4 py-3.5 text-[13px] leading-relaxed text-ink-soft">
            Ces règles cadrent chaque séance : ponctualité, préparation, présence
            caméra et confidentialité des données étudiantes.
          </p>
        </Card>
      </div>
    </div>
  );
}
