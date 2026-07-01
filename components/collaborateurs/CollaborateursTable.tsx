"use client";

import { useMemo, useState, useTransition } from "react";
import { ChevronDown, Plus, Search, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { CountryChip } from "@/components/ui/CountryChip";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CollaboratorPanel } from "./CollaboratorPanel";
import { CollaboratorForm } from "./CollaboratorForm";
import { CATEGORIE_LABEL, COUNTRY_META } from "@/lib/constants";
import {
  createCollaborateur,
  deleteCollaborateur,
  updateCollaborateur,
} from "@/lib/actions";
import type { CollaborateurInput } from "@/lib/seed-data";
import { cn, fr } from "@/lib/utils";
import type { Categorie, Collaborateur } from "@/lib/types";

const filterSelect =
  "h-10 appearance-none rounded-xl bg-card px-3.5 pr-9 text-[13px] font-semibold text-ink-soft shadow-soft focus:outline-none focus:ring-2 focus:ring-ink/10";

function FilterSelect({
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
      <select value={value} onChange={(e) => onChange(e.target.value)} className={filterSelect}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={15}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
      />
    </div>
  );
}

export function CollaborateursTable({
  collaborateurs,
}: {
  collaborateurs: Collaborateur[];
}) {
  const [query, setQuery] = useState("");
  const [fCat, setFCat] = useState("all");
  const [fPays, setFPays] = useState("all");
  const [fStatut, setFStatut] = useState("all");
  const [fInteg, setFInteg] = useState("all");

  const [selected, setSelected] = useState<Collaborateur | null>(null);
  const [formMode, setFormMode] = useState<
    { mode: "create" } | { mode: "edit"; c: Collaborateur } | null
  >(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  function toast(text: string) {
    setMsg(text);
    setTimeout(() => setMsg(null), 3200);
  }

  const filtered = useMemo(() => {
    return collaborateurs.filter((c) => {
      if (query && !c.name.toLowerCase().includes(query.toLowerCase()) &&
        !c.fonction.toLowerCase().includes(query.toLowerCase())) return false;
      if (fCat !== "all" && c.categorie !== fCat) return false;
      if (fPays !== "all" && c.pays !== fPays) return false;
      if (fStatut !== "all" && c.statut !== fStatut) return false;
      if (fInteg === "done" && c.onboarding < 100) return false;
      if (fInteg === "progress" && c.onboarding >= 100) return false;
      return true;
    });
  }, [collaborateurs, query, fCat, fPays, fStatut, fInteg]);

  async function handleCreate(input: CollaborateurInput) {
    await createCollaborateur(input);
    toast("Collaborateur ajouté.");
  }

  async function handleUpdate(id: string, input: CollaborateurInput) {
    await updateCollaborateur(id, input);
    toast("Modifications enregistrées.");
  }

  function handleDelete(c: Collaborateur) {
    if (!window.confirm(`Supprimer ${c.name} ?`)) return;
    startTransition(async () => {
      try {
        await deleteCollaborateur(c.id);
        setSelected(null);
        toast("Collaborateur supprimé.");
      } catch (err) {
        toast((err as Error).message);
      }
    });
  }

  return (
    <>
      <div className="space-y-5">
      {/* Filter bar */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un collaborateur…"
              className="h-11 w-full rounded-2xl bg-chip pl-11 pr-4 text-[14px] text-ink placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-ink/10"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <FilterSelect
              value={fCat}
              onChange={setFCat}
              options={[
                { value: "all", label: "Toutes les fonctions" },
                ...(Object.keys(CATEGORIE_LABEL) as Categorie[]).map((c) => ({
                  value: c,
                  label: CATEGORIE_LABEL[c],
                })),
              ]}
            />
            <FilterSelect
              value={fPays}
              onChange={setFPays}
              options={[
                { value: "all", label: "Tous les pays" },
                ...Object.keys(COUNTRY_META).map((p) => ({ value: p, label: p })),
              ]}
            />
            <FilterSelect
              value={fStatut}
              onChange={setFStatut}
              options={[
                { value: "all", label: "Statut" },
                { value: "Active", label: "Active" },
                { value: "En formation", label: "En formation" },
              ]}
            />
            <FilterSelect
              value={fInteg}
              onChange={setFInteg}
              options={[
                { value: "all", label: "Niveau d'intégration" },
                { value: "done", label: "Complété" },
                { value: "progress", label: "En cours" },
              ]}
            />
            <button
              onClick={() => setFormMode({ mode: "create" })}
              className="flex h-10 items-center gap-1.5 rounded-xl bg-ink px-4 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Plus size={16} /> Ajouter
            </button>
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse">
            <thead>
              <tr className="text-left text-[11px] font-bold uppercase tracking-wide text-muted">
                <th className="px-6 py-4 font-bold">Collaborateur</th>
                <th className="px-3 py-4 font-bold">Fonction</th>
                <th className="px-3 py-4 font-bold">Pays</th>
                <th className="px-3 py-4 font-bold">Fuseau</th>
                <th className="px-3 py-4 font-bold">Statut</th>
                <th className="px-3 py-4 font-bold">Onboarding</th>
                <th className="px-3 py-4 font-bold">Score</th>
                <th className="px-3 py-4 font-bold">Activité</th>
                <th className="px-6 py-4" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => setSelected(c)}
                  className="cursor-pointer border-t border-line transition-colors hover:bg-chip/50"
                >
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar initials={c.initiales} bg={c.avatarBg} size={38} />
                      <span className="text-[14px] font-semibold text-ink">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-[13px] text-ink-soft">{c.fonction}</td>
                  <td className="px-3 py-3.5">
                    <CountryChip pays={c.pays} showLabel={false} />
                  </td>
                  <td className="px-3 py-3.5 text-[13px] text-muted">{c.fuseau}</td>
                  <td className="px-3 py-3.5">
                    <Badge variant={c.statut === "Active" ? "mint" : "peach"}>
                      {c.statut}
                    </Badge>
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-2">
                      <ProgressBar
                        value={c.onboarding}
                        tone={c.onboarding >= 100 ? "mint" : "sky"}
                        className="w-16"
                      />
                      <span className="text-[12px] font-semibold text-ink-soft tabular-nums">
                        {c.onboarding}%
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-[13px] font-semibold text-ink tabular-nums">
                    {fr(c.score)}
                  </td>
                  <td className="px-3 py-3.5 text-[12.5px] text-muted">{c.derniereActivite}</td>
                  <td className="px-6 py-3.5 text-right">
                    <ChevronRight size={16} className="ml-auto text-faint" />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-6 py-16 text-center text-[14px] text-muted">
                    Aucun collaborateur ne correspond à ces filtres.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      </div>

      {/* Side panel */}
      {selected && (
        <CollaboratorPanel
          collaborateur={selected}
          onClose={() => setSelected(null)}
          onEdit={() => {
            setFormMode({ mode: "edit", c: selected });
            setSelected(null);
          }}
          onDelete={() => handleDelete(selected)}
        />
      )}

      {/* Create / edit form */}
      {formMode && (
        <CollaboratorForm
          initial={formMode.mode === "edit" ? formMode.c : null}
          onCancel={() => setFormMode(null)}
          onSubmit={(input) =>
            formMode.mode === "edit"
              ? handleUpdate(formMode.c.id, input)
              : handleCreate(input)
          }
        />
      )}

      {/* Toast */}
      {msg && (
        <div className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-white shadow-lift">
          {msg}
        </div>
      )}
    </>
  );
}
