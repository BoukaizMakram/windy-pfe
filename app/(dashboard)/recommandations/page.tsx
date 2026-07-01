import { getRecommandations } from "@/lib/data";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/gsap/Reveal";
import { RecommandationsTable } from "@/components/recommandations/RecommandationsTable";

export default async function RecommandationsPage() {
  const list = await getRecommandations();
  const haute = list.filter((r) => r.priorite === "Haute").length;
  const enCours = list.filter((r) => r.statut === "En cours").length;

  const stats = [
    { label: "Actions au total", value: list.length },
    { label: "Priorité haute", value: haute },
    { label: "En cours", value: enCours },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Plan d'amélioration RH"
        description="Suivi des actions issues de l'analyse — ajustez la priorité et le statut de chaque recommandation."
      />

      <Reveal className="grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card key={s.label} hover className="p-5 sm:p-6">
            <p className="display-tight text-[34px] leading-none text-ink tabular-nums">
              {s.value}
            </p>
            <p className="mt-2 text-[13px] font-semibold text-ink-soft">{s.label}</p>
          </Card>
        ))}
      </Reveal>

      <RecommandationsTable recommandations={list} />
    </div>
  );
}
