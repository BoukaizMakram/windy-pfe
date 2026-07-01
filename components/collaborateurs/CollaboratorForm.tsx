"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { CATEGORIE_LABEL, COUNTRY_META } from "@/lib/constants";
import type { CollaborateurInput } from "@/lib/seed-data";
import type { Categorie, Collaborateur, Statut, Workload } from "@/lib/types";

const CATS = Object.keys(CATEGORIE_LABEL) as Categorie[];
const PAYS = Object.keys(COUNTRY_META);
const STATUTS: Statut[] = ["Active", "En formation"];
const WORKLOADS: Workload[] = ["Faible", "Modéré", "Élevé"];

const inputClass =
  "h-11 w-full rounded-2xl bg-chip px-4 text-[14px] text-ink placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-ink/10";

function Labeled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12.5px] font-semibold text-ink-soft">
        {label}
      </span>
      {children}
    </label>
  );
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} appearance-none pr-10`}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
      />
    </div>
  );
}

interface Props {
  initial?: Collaborateur | null;
  onCancel: () => void;
  onSubmit: (input: CollaborateurInput) => Promise<void>;
}

export function CollaboratorForm({ initial, onCancel, onSubmit }: Props) {
  const isEdit = Boolean(initial);
  const [name, setName] = useState(initial?.name ?? "");
  const [fonction, setFonction] = useState(initial?.fonction ?? "");
  const [categorie, setCategorie] = useState<Categorie>(initial?.categorie ?? "enseignant");
  const [pays, setPays] = useState(initial?.pays ?? "Maroc");
  const [statut, setStatut] = useState<Statut>(initial?.statut ?? "Active");
  const [onboarding, setOnboarding] = useState(initial?.onboarding ?? 100);
  const [score, setScore] = useState(initial?.score ?? 4.5);
  const [workload, setWorkload] = useState<Workload>(initial?.workload ?? "Modéré");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !fonction.trim()) {
      setError("Le nom et la fonction sont requis.");
      return;
    }
    setError(null);
    setPending(true);
    try {
      await onSubmit({
        name: name.trim(),
        fonction: fonction.trim(),
        categorie,
        pays,
        statut,
        onboarding,
        score,
        workload,
      });
      onCancel();
    } catch (err) {
      setError((err as Error).message);
      setPending(false);
    }
  }

  return (
    <Drawer
      title={isEdit ? "Modifier le collaborateur" : "Nouveau collaborateur"}
      subtitle={isEdit ? initial?.name : "Ajouter un membre à l'équipe"}
      onClose={onCancel}
      footer={
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="h-11 flex-1 rounded-2xl bg-chip text-[14px] font-semibold text-ink-soft transition-colors hover:bg-line"
          >
            Annuler
          </button>
          <button
            type="submit"
            form="collab-form"
            disabled={pending}
            className="h-11 flex-1 rounded-2xl bg-ink text-[14px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            {pending ? "Enregistrement…" : isEdit ? "Enregistrer" : "Ajouter"}
          </button>
        </div>
      }
    >
      <form id="collab-form" onSubmit={handleSubmit} className="space-y-4">
        <Labeled label="Nom complet">
          <input
            className={inputClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex. Sofia Alaoui"
          />
        </Labeled>
        <Labeled label="Fonction (intitulé)">
          <input
            className={inputClass}
            value={fonction}
            onChange={(e) => setFonction(e.target.value)}
            placeholder="Ex. Enseignante TEF/TCF"
          />
        </Labeled>
        <div className="grid grid-cols-2 gap-3">
          <Labeled label="Catégorie">
            <Select
              value={categorie}
              onChange={(v) => setCategorie(v as Categorie)}
              options={CATS.map((c) => ({ value: c, label: CATEGORIE_LABEL[c] }))}
            />
          </Labeled>
          <Labeled label="Pays">
            <Select
              value={pays}
              onChange={setPays}
              options={PAYS.map((p) => ({ value: p, label: p }))}
            />
          </Labeled>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Labeled label="Statut">
            <Select
              value={statut}
              onChange={(v) => setStatut(v as Statut)}
              options={STATUTS.map((s) => ({ value: s, label: s }))}
            />
          </Labeled>
          <Labeled label="Charge de travail">
            <Select
              value={workload}
              onChange={(v) => setWorkload(v as Workload)}
              options={WORKLOADS.map((w) => ({ value: w, label: w }))}
            />
          </Labeled>
        </div>
        <Labeled label={`Onboarding · ${onboarding}%`}>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={onboarding}
            onChange={(e) => setOnboarding(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-line accent-ink"
          />
        </Labeled>
        <Labeled label="Score qualité (sur 5)">
          <input
            type="number"
            min={0}
            max={5}
            step={0.1}
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
            className={inputClass}
          />
        </Labeled>
        {error && <p className="text-[13px] font-medium text-peach">{error}</p>}
      </form>
    </Drawer>
  );
}
