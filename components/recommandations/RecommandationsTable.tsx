"use client";

import { useState, useTransition } from "react";
import { ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { updateRecommandation } from "@/lib/actions";
import { cn } from "@/lib/utils";
import type { Priorite, RecoStatut, Recommandation } from "@/lib/types";

const STATUTS: RecoStatut[] = [
  "En cours",
  "Planifié",
  "À lancer",
  "À étudier",
  "Terminé",
];
const PRIORITES: Priorite[] = ["Haute", "Moyenne"];

const STATUT_STYLE: Record<RecoStatut, string> = {
  "En cours": "bg-mint-soft text-mint",
  Terminé: "bg-mint-soft text-mint",
  Planifié: "bg-sky-soft text-sky",
  "À lancer": "bg-peach-soft text-peach",
  "À étudier": "bg-peach-soft text-peach",
};

const PRIORITE_STYLE: Record<Priorite, string> = {
  Haute: "bg-peach-soft text-peach",
  Moyenne: "bg-chip text-chip-ink",
};

function PillSelect<T extends string>({
  value,
  options,
  styleMap,
  onChange,
}: {
  value: T;
  options: T[];
  styleMap: Record<T, string>;
  onChange: (v: T) => void;
}) {
  return (
    <div className="relative inline-block">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className={cn(
          "appearance-none rounded-full py-1.5 pl-3 pr-7 text-[12px] font-semibold focus:outline-none focus:ring-2 focus:ring-ink/10",
          styleMap[value],
        )}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown
        size={13}
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 opacity-70"
      />
    </div>
  );
}

function Row({ reco }: { reco: Recommandation }) {
  const [, startTransition] = useTransition();
  const [error, setError] = useState(false);

  function patch(p: { statut?: RecoStatut; priorite?: Priorite }) {
    setError(false);
    startTransition(async () => {
      try {
        await updateRecommandation(reco.id, p);
      } catch {
        setError(true);
      }
    });
  }

  return (
    <tr className="border-t border-line">
      <td className="px-6 py-4 text-[14px] font-medium text-ink">
        {reco.titre}
        {error && (
          <span className="ml-2 text-[11px] font-semibold text-peach">
            (base non configurée)
          </span>
        )}
      </td>
      <td className="px-3 py-4">
        <PillSelect
          value={reco.priorite}
          options={PRIORITES}
          styleMap={PRIORITE_STYLE}
          onChange={(v) => patch({ priorite: v })}
        />
      </td>
      <td className="px-3 py-4 text-[13px] text-ink-soft">{reco.responsable}</td>
      <td className="px-6 py-4">
        <PillSelect
          value={reco.statut}
          options={STATUTS}
          styleMap={STATUT_STYLE}
          onChange={(v) => patch({ statut: v })}
        />
      </td>
    </tr>
  );
}

export function RecommandationsTable({ recommandations }: { recommandations: Recommandation[] }) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse">
          <thead>
            <tr className="text-left text-[11px] font-bold uppercase tracking-wide text-muted">
              <th className="px-6 py-4">Recommandation</th>
              <th className="px-3 py-4">Priorité</th>
              <th className="px-3 py-4">Responsable</th>
              <th className="px-6 py-4">Statut</th>
            </tr>
          </thead>
          <tbody>
            {recommandations.map((r) => (
              <Row key={r.id} reco={r} />
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
