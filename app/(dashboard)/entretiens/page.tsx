import { FlaskConical, Info } from "lucide-react";
import { getEntretiens } from "@/lib/data";
import {
  AVG_INTERVIEW_DURATION,
  INTERVIEW_DISCLAIMER,
  PROPOSITIONS,
  RESEARCH_THEMES,
} from "@/lib/constants";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedNumber } from "@/components/gsap/AnimatedNumber";
import { Reveal } from "@/components/gsap/Reveal";
import { EntretiensBoard } from "@/components/entretiens/EntretiensBoard";

const LABEL_VARIANT: Record<string, BadgeVariant> = {
  "Tendance observée": "mint",
  "À explorer": "sky",
  "À confirmer par entretiens": "peach",
};

export default async function EntretiensPage() {
  const list = await getEntretiens();
  const realises = list.filter((e) => e.statut === "Réalisé").length;
  const aValider = list.filter((e) => e.statut === "À valider").length;

  const stats: { label: string; value: number | string; decimals?: number }[] = [
    { label: "Entretiens prévus", value: list.length },
    { label: "Entretiens réalisés", value: realises },
    { label: "Entretiens à valider", value: aValider },
    { label: "Durée moyenne", value: AVG_INTERVIEW_DURATION },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Suivi des entretiens qualitatifs"
        description="Dispositif de recherche du PFE — entretiens semi-directifs auprès des collaborateurs d'Enprico."
      />

      <Reveal className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} hover className="p-6">
            <p className="display-tight text-[38px] leading-none text-ink tabular-nums">
              {typeof s.value === "number" ? (
                <AnimatedNumber value={s.value} />
              ) : (
                s.value
              )}
            </p>
            <p className="mt-3 text-[13.5px] font-semibold text-ink-soft">{s.label}</p>
          </Card>
        ))}
      </Reveal>

      <Card className="flex items-start gap-3 border border-peach/15 bg-peach-soft/50 p-5">
        <Info size={18} className="mt-0.5 shrink-0 text-peach" strokeWidth={2} />
        <p className="text-[13.5px] font-medium leading-relaxed text-ink-soft">
          {INTERVIEW_DISCLAIMER}
        </p>
      </Card>

      <div>
        <SectionHeading
          title="Participants"
          subtitle="9 entretiens · modifiez le statut et la synthèse de chaque entretien"
          className="mb-4"
        />
        <EntretiensBoard entretiens={list} />
      </div>

      <Card className="p-6 sm:p-8">
        <SectionHeading title="Thèmes de recherche" subtitle="Grille thématique des entretiens" />
        <div className="mt-6 flex flex-wrap gap-2">
          {RESEARCH_THEMES.map((t) => (
            <span
              key={t}
              className="rounded-full bg-chip px-3.5 py-2 text-[13px] font-semibold text-chip-ink"
            >
              {t}
            </span>
          ))}
        </div>
      </Card>

      {/* PFE analysis */}
      <div className="pt-2">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-white">
            <FlaskConical size={18} strokeWidth={1.9} />
          </span>
          <div>
            <h2 className="display-tight text-xl text-ink sm:text-2xl">
              Analyse qualitative du cas Enprico
            </h2>
            <p className="text-[13.5px] text-muted">
              Propositions de recherche et thèmes observés
            </p>
          </div>
        </div>

        <Reveal className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PROPOSITIONS.map((p) => (
            <Card key={p.code} className="flex flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="display text-[22px] text-ink">{p.code}</span>
                <Badge variant={LABEL_VARIANT[p.label] ?? "neutral"}>{p.label}</Badge>
              </div>
              <p className="mt-4 text-[14.5px] font-semibold leading-snug text-ink">
                {p.titre}
              </p>
              <div className="mt-5 border-t border-line pt-4">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-wide text-muted">
                  Thèmes observés
                </p>
                <ul className="space-y-2">
                  {p.themes.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-[13px] text-ink-soft">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </Reveal>
      </div>
    </div>
  );
}
