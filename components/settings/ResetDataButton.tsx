"use client";

import { useState, useTransition } from "react";
import { RotateCcw, Check } from "lucide-react";
import { resetData } from "@/lib/actions";

export function ResetDataButton() {
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  function run() {
    if (!window.confirm("Réinitialiser toutes les données au jeu initial ?")) return;
    setMsg(null);
    startTransition(async () => {
      try {
        await resetData();
        setOk(true);
        setMsg("Données réinitialisées avec succès.");
      } catch (err) {
        setOk(false);
        setMsg((err as Error).message);
      }
    });
  }

  return (
    <div>
      <button
        onClick={run}
        disabled={pending}
        className="inline-flex h-11 items-center gap-2 rounded-2xl bg-ink px-5 text-[14px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-40"
      >
        <RotateCcw size={16} />
        {pending ? "Réinitialisation…" : "Réinitialiser les données"}
      </button>
      {msg && (
        <p
          className={`mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium ${
            ok ? "text-mint" : "text-peach"
          }`}
        >
          {ok && <Check size={14} strokeWidth={2.6} />}
          {msg}
        </p>
      )}
    </div>
  );
}
