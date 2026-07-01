import { Check, CircleDashed, Route } from "lucide-react";
import { getCollaborateurs } from "@/lib/data";
import { ONBOARDING_JOURNEY } from "@/lib/constants";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Reveal } from "@/components/gsap/Reveal";

export default async function IntegrationPage() {
  const list = await getCollaborateurs();
  const done = list.filter((c) => c.onboarding >= 100).length;
  const inProgress = list.filter((c) => c.onboarding < 100);
  const avg = Math.round(list.reduce((a, c) => a + c.onboarding, 0) / (list.length || 1));

  const stats = [
    { label: "Intégrations complétées", value: `${done}` },
    { label: "Intégrations en cours", value: `${inProgress.length}` },
    { label: "Progression moyenne", value: `${avg}%` },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Intégration"
        description="Suivi du parcours d'intégration Hireflex et de la progression des nouveaux collaborateurs."
      />

      <Reveal className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} hover className="p-6">
            <p className="display-tight text-[38px] leading-none text-ink">{s.value}</p>
            <p className="mt-3 text-[14px] font-semibold text-ink-soft">{s.label}</p>
          </Card>
        ))}
      </Reveal>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* In progress */}
        <Card className="p-6 sm:p-8 lg:col-span-2">
          <SectionHeading
            title="Intégrations en cours"
            subtitle="Collaborateurs en cours de parcours Hireflex"
          />
          <div className="mt-6 space-y-4">
            {inProgress.map((c) => (
              <div key={c.id} className="rounded-2xl bg-chip/60 p-5">
                <div className="flex items-center gap-3">
                  <Avatar initials={c.initiales} bg={c.avatarBg} size={42} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[14.5px] font-bold text-ink">{c.name}</p>
                    <p className="text-[12.5px] text-muted">{c.fonction} · {c.pays}</p>
                  </div>
                  <Badge variant="peach">{c.onboarding}%</Badge>
                </div>
                <ProgressBar value={c.onboarding} tone="sky" className="mt-4" />
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                  {c.checklist.map((step) => (
                    <span
                      key={step.label}
                      className="inline-flex items-center gap-1.5 text-[12px] font-medium"
                    >
                      {step.done ? (
                        <Check size={13} className="text-mint" strokeWidth={2.6} />
                      ) : (
                        <CircleDashed size={13} className="text-faint" strokeWidth={2} />
                      )}
                      <span className={step.done ? "text-ink-soft" : "text-muted"}>
                        {step.label}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
            {inProgress.length === 0 && (
              <p className="py-8 text-center text-[14px] text-muted">
                Toutes les intégrations sont complétées.
              </p>
            )}
          </div>
        </Card>

        {/* Journey */}
        <Card className="p-6 sm:p-8">
          <SectionHeading title="Parcours Hireflex" subtitle="7 étapes d'intégration" />
          <ol className="relative mt-6 space-y-4 pl-1">
            <span className="absolute bottom-3 left-[13px] top-3 w-px bg-line" />
            {ONBOARDING_JOURNEY.map((step, i) => (
              <li key={step} className="relative flex items-center gap-3 pl-9">
                <span className="absolute left-0 top-1/2 grid h-[26px] w-[26px] -translate-y-1/2 place-items-center rounded-full bg-ink text-[11px] font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-[13.5px] font-medium text-ink-soft">{step}</span>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      {/* Team progression */}
      <Card className="p-6 sm:p-8">
        <SectionHeading title="Progression de l'équipe" subtitle="Onboarding de tous les collaborateurs" />
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3.5 md:grid-cols-2">
          {list.map((c) => (
            <div key={c.id} className="flex items-center gap-3">
              <span className="w-40 shrink-0 truncate text-[13px] font-semibold text-ink-soft">
                {c.name}
              </span>
              <ProgressBar
                value={c.onboarding}
                tone={c.onboarding >= 100 ? "mint" : "sky"}
              />
              <span className="w-9 shrink-0 text-right text-[12px] font-semibold text-muted tabular-nums">
                {c.onboarding}%
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
