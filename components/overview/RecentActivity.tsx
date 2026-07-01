"use client";

import { useOptimistic, useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { addActivite } from "@/lib/actions";
import { relFr } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Activite } from "@/lib/types";

const TYPE_DOT: Record<string, string> = {
  feedback: "bg-mint",
  onboarding: "bg-sky",
  alerte: "bg-peach",
  livraison: "bg-ink",
  formation: "bg-chip-ink",
  note: "bg-ink",
};

export function RecentActivity({ activites }: { activites: Activite[] }) {
  const [pending, startTransition] = useTransition();
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [optimistic, addOptimistic] = useOptimistic(
    activites,
    (state, texte: string) => [
      { id: `tmp-${Date.now()}`, texte, type: "note", createdAt: new Date().toISOString() },
      ...state,
    ],
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const val = text.trim();
    if (!val) return;
    setError(null);
    setText("");
    startTransition(async () => {
      addOptimistic(val);
      try {
        await addActivite(val);
      } catch (err) {
        setError((err as Error).message);
      }
    });
  }

  return (
    <Card className="p-6 sm:p-8">
      <SectionHeading title="Activité récente" subtitle="Derniers évènements de l'équipe" />

      <form onSubmit={handleSubmit} className="mt-6 flex items-center gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ajouter une activité…"
          className="h-11 flex-1 rounded-2xl bg-chip px-4 text-[14px] text-ink placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-ink/10"
        />
        <button
          type="submit"
          disabled={pending || !text.trim()}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink text-white transition-opacity hover:opacity-90 disabled:opacity-40"
          aria-label="Ajouter"
        >
          <Plus size={18} />
        </button>
      </form>
      {error && <p className="mt-2 text-[12px] font-medium text-peach">{error}</p>}

      <ol className="relative mt-6 space-y-5 pl-1">
        <span className="absolute bottom-2 left-[5px] top-2 w-px bg-line" />
        {optimistic.map((a) => (
          <li key={a.id} className="relative flex gap-4 pl-5">
            <span
              className={cn(
                "absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full ring-4 ring-card",
                TYPE_DOT[a.type] ?? "bg-ink",
              )}
            />
            <div className="min-w-0">
              <p className="text-[14px] leading-snug text-ink">{a.texte}</p>
              <p className="mt-0.5 text-[12px] text-muted">{relFr(a.createdAt)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
}
