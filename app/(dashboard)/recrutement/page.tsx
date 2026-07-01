import { AlertTriangle, ArrowRight } from "lucide-react";
import {
  ONBOARDING_JOURNEY,
  RECRUITMENT_PIPELINE,
  VIGILANCE_POINTS,
} from "@/lib/constants";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GrowBar } from "@/components/gsap/GrowBar";
import { Reveal } from "@/components/gsap/Reveal";

export default function RecrutementPage() {
  const max = RECRUITMENT_PIPELINE[0].value;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Recrutement & intégration"
        description="Du premier contact à la période d'essai — suivi du pipeline et du parcours d'accueil des nouveaux collaborateurs."
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Pipeline */}
        <Card className="p-6 sm:p-8 lg:col-span-2">
          <SectionHeading
            title="Pipeline de recrutement"
            subtitle="Conversion des candidatures vers l'intégration"
          />
          <div className="mt-7 space-y-5">
            {RECRUITMENT_PIPELINE.map((stage, i) => (
              <div key={stage.label} className="flex items-center gap-4">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-chip text-[12px] font-bold text-ink-soft">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[13.5px] font-semibold text-ink-soft">
                      {stage.label}
                    </span>
                    <span className="display text-[17px] text-ink tabular-nums">
                      {stage.value}
                    </span>
                  </div>
                  <GrowBar
                    value={(stage.value / max) * 100}
                    tone={i >= RECRUITMENT_PIPELINE.length - 2 ? "mint" : "ink"}
                    height={10}
                    delay={0.1 + i * 0.07}
                    className="mt-2"
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Vigilance */}
        <Card className="p-6 sm:p-8">
          <SectionHeading title="Points de vigilance" subtitle="À surveiller au recrutement" />
          <ul className="mt-6 space-y-3">
            {VIGILANCE_POINTS.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 rounded-2xl bg-peach-soft/60 px-4 py-3.5"
              >
                <AlertTriangle size={16} className="mt-0.5 shrink-0 text-peach" strokeWidth={1.9} />
                <span className="text-[13.5px] font-medium leading-snug text-ink-soft">{p}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Onboarding journey */}
      <Card className="p-6 sm:p-8">
        <SectionHeading
          title="Parcours d'intégration"
          subtitle="Étapes standard de l'accueil d'un nouveau collaborateur"
        />
        <Reveal className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {ONBOARDING_JOURNEY.map((step, i) => (
            <div
              key={step}
              className="relative rounded-2xl bg-chip/60 p-4 transition-colors hover:bg-chip"
            >
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-[12px] font-bold text-white">
                  {i + 1}
                </span>
                {i < ONBOARDING_JOURNEY.length - 1 && (
                  <ArrowRight size={14} className="hidden text-faint xl:block" />
                )}
              </div>
              <p className="mt-3 text-[13px] font-semibold leading-snug text-ink-soft">
                {step}
              </p>
            </div>
          ))}
        </Reveal>
      </Card>
    </div>
  );
}
