"use client";

import { useState, useTransition } from "react";
import { Check, ChevronDown, Clock } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { updateEntretien } from "@/lib/actions";
import { cn } from "@/lib/utils";
import type { Entretien, EntretienStatut } from "@/lib/types";

const STATUTS: EntretienStatut[] = ["Prévu", "Réalisé", "À valider"];

const STATUT_STYLE: Record<EntretienStatut, string> = {
  Prévu: "bg-sky-soft text-sky",
  Réalisé: "bg-mint-soft text-mint",
  "À valider": "bg-peach-soft text-peach",
};

function ParticipantCard({ entretien: e }: { entretien: Entretien }) {
  const [notes, setNotes] = useState(e.notes);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const dirty = notes !== e.notes;

  function setStatut(statut: EntretienStatut) {
    setError(null);
    startTransition(async () => {
      try {
        await updateEntretien(e.id, { statut });
      } catch (err) {
        setError((err as Error).message);
      }
    });
  }

  function saveNotes() {
    setError(null);
    startTransition(async () => {
      try {
        await updateEntretien(e.id, { notes });
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      } catch (err) {
        setError((err as Error).message);
      }
    });
  }

  return (
    <Card className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-[13px] font-bold text-white">
            {e.code}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[14px] font-bold text-ink">{e.participant}</p>
            <p className="truncate text-[12px] text-muted">{e.role}</p>
          </div>
        </div>
        <div className="relative">
          <select
            value={e.statut}
            onChange={(ev) => setStatut(ev.target.value as EntretienStatut)}
            className={cn(
              "appearance-none rounded-full py-1.5 pl-3 pr-7 text-[12px] font-semibold focus:outline-none",
              STATUT_STYLE[e.statut],
            )}
          >
            {STATUTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <ChevronDown
            size={13}
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 opacity-70"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {e.themes.map((t) => (
          <span
            key={t}
            className="rounded-full bg-chip px-2.5 py-1 text-[11.5px] font-medium text-chip-ink"
          >
            {t}
          </span>
        ))}
      </div>

      <textarea
        value={notes}
        onChange={(ev) => setNotes(ev.target.value)}
        rows={3}
        className="mt-4 w-full resize-none rounded-2xl bg-chip px-3.5 py-3 text-[13px] leading-relaxed text-ink-soft focus:outline-none focus:ring-2 focus:ring-ink/10"
      />

      <div className="mt-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
          <Clock size={13} /> {e.duree} min
        </span>
        {error ? (
          <span className="text-[12px] font-medium text-peach">{error}</span>
        ) : dirty ? (
          <button
            onClick={saveNotes}
            disabled={pending}
            className="rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            Enregistrer
          </button>
        ) : saved ? (
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-mint">
            <Check size={13} strokeWidth={2.6} /> Enregistré
          </span>
        ) : null}
      </div>
    </Card>
  );
}

export function EntretiensBoard({ entretiens }: { entretiens: Entretien[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {entretiens.map((e) => (
        <ParticipantCard key={e.id} entretien={e} />
      ))}
    </div>
  );
}
