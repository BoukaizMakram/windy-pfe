"use client";

import {
  Check,
  CircleDashed,
  Pencil,
  Trash2,
  Wrench,
  Sparkles,
  MessageSquareQuote,
  LifeBuoy,
  CalendarClock,
  TriangleAlert,
} from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { CountryChip } from "@/components/ui/CountryChip";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn, fr } from "@/lib/utils";
import type { Collaborateur } from "@/lib/types";

const WORKLOAD_LEVEL: Record<string, number> = {
  Faible: 1,
  Modéré: 2,
  Élevé: 3,
};

function WorkloadMeter({ workload }: { workload: string }) {
  const level = WORKLOAD_LEVEL[workload] ?? 2;
  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={cn(
            "h-1.5 w-6 rounded-full",
            n <= level ? (level === 3 ? "bg-peach" : "bg-ink") : "bg-line",
          )}
        />
      ))}
      <span className="ml-1 text-[13px] font-semibold text-ink-soft">{workload}</span>
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span
          key={t}
          className="rounded-full bg-chip px-3 py-1.5 text-[12.5px] font-medium text-chip-ink"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function Field({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-6">
      <div className="mb-2.5 flex items-center gap-2 text-[12px] font-bold uppercase tracking-wide text-muted">
        <Icon size={14} strokeWidth={2} />
        {title}
      </div>
      {children}
    </section>
  );
}

interface Props {
  collaborateur: Collaborateur;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function CollaboratorPanel({ collaborateur: c, onClose, onEdit, onDelete }: Props) {
  return (
    <Drawer title="Profil du collaborateur" onClose={onClose}
      footer={
        <div className="flex items-center gap-3">
          <button
            onClick={onEdit}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl bg-ink text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            <Pencil size={16} /> Modifier
          </button>
          <button
            onClick={onDelete}
            className="flex h-11 items-center justify-center gap-2 rounded-2xl bg-peach-soft px-4 text-[14px] font-semibold text-peach transition-colors hover:bg-peach hover:text-white"
          >
            <Trash2 size={16} /> Supprimer
          </button>
        </div>
      }
    >
      {/* Summary */}
      <div className="flex items-center gap-4">
        <Avatar initials={c.initiales} bg={c.avatarBg} size={56} />
        <div className="min-w-0">
          <h3 className="display text-[18px] leading-tight text-ink">{c.name}</h3>
          <p className="truncate text-[13.5px] text-muted">{c.fonction}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <CountryChip pays={c.pays} />
        <Badge variant={c.statut === "Active" ? "mint" : "peach"}>{c.statut}</Badge>
        <Badge variant="neutral">{c.fuseau}</Badge>
      </div>

      {/* Quick stats */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-chip/70 p-4">
          <p className="text-[12px] font-semibold text-muted">Onboarding</p>
          <p className="display mt-1 text-[20px] text-ink">{c.onboarding}%</p>
          <ProgressBar
            value={c.onboarding}
            tone={c.onboarding >= 100 ? "mint" : "sky"}
            className="mt-2"
          />
        </div>
        <div className="rounded-2xl bg-chip/70 p-4">
          <p className="text-[12px] font-semibold text-muted">Score qualité</p>
          <p className="display mt-1 text-[20px] text-ink">{fr(c.score)} / 5</p>
          <p className="mt-2 text-[12px] text-muted">Dernière activité · {c.derniereActivite}</p>
        </div>
      </div>

      <Field icon={CalendarClock} title="Charge & disponibilité">
        <WorkloadMeter workload={c.workload} />
        <p className="mt-2 text-[13.5px] text-ink-soft">{c.disponibilite}</p>
      </Field>

      <Field icon={Wrench} title="Outils assignés">
        <Chips items={c.outils} />
      </Field>

      <Field icon={Sparkles} title="Compétences">
        <Chips items={c.competences} />
      </Field>

      <Field icon={Check} title="Parcours d'intégration">
        <ul className="space-y-2">
          {c.checklist.map((step) => (
            <li key={step.label} className="flex items-center gap-2.5 text-[13.5px]">
              {step.done ? (
                <span className="grid h-5 w-5 place-items-center rounded-full bg-mint-soft text-mint">
                  <Check size={13} strokeWidth={2.6} />
                </span>
              ) : (
                <span className="grid h-5 w-5 place-items-center rounded-full text-faint">
                  <CircleDashed size={16} strokeWidth={2} />
                </span>
              )}
              <span className={step.done ? "text-ink-soft" : "text-muted"}>
                {step.label}
              </span>
            </li>
          ))}
        </ul>
      </Field>

      <Field icon={MessageSquareQuote} title="Dernier feedback">
        <p className="rounded-2xl bg-chip px-4 py-3 text-[13.5px] italic leading-relaxed text-ink-soft">
          « {c.dernierFeedback} »
        </p>
      </Field>

      <Field icon={TriangleAlert} title="Défis actuels">
        <p className="text-[13.5px] leading-relaxed text-ink-soft">{c.defis}</p>
      </Field>

      <Field icon={LifeBuoy} title="Action de soutien suggérée">
        <p className="rounded-2xl bg-mint-soft px-4 py-3 text-[13.5px] font-medium leading-relaxed text-mint">
          {c.support}
        </p>
      </Field>
    </Drawer>
  );
}
