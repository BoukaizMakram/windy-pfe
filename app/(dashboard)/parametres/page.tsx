import { Building2, Clock, Database, ShieldQuestion } from "lucide-react";
import { isDbConfigured } from "@/lib/db";
import { COUNTRY_META, DATA_NOTICE } from "@/lib/constants";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ResetDataButton } from "@/components/settings/ResetDataButton";

const ORG_ROWS = [
  { label: "Organisation", value: "Enprico" },
  { label: "Secteur", value: "Éducation — préparation TEF, TCF Canada, TCF France" },
  { label: "Modèle", value: "100% à distance" },
  { label: "Effectif", value: "20 collaborateurs · 4 pays" },
  { label: "Outils", value: "Google Workspace · Hireflex · Plateforme Enprico · Vercel" },
];

export default function ParametresPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Paramètres"
        description="Informations sur l'organisation, les fuseaux horaires et la gestion des données."
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Organisation */}
        <Card className="p-6 sm:p-8 lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-chip text-ink">
              <Building2 size={18} strokeWidth={1.8} />
            </span>
            <h2 className="display text-lg text-ink">Organisation</h2>
          </div>
          <dl className="mt-6 divide-y divide-line">
            {ORG_ROWS.map((r) => (
              <div key={r.label} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <dt className="text-[13px] font-semibold text-muted">{r.label}</dt>
                <dd className="text-[14px] font-medium text-ink sm:text-right">{r.value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        {/* Timezones */}
        <Card className="p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-chip text-ink">
              <Clock size={18} strokeWidth={1.8} />
            </span>
            <h2 className="display text-lg text-ink">Fuseaux horaires</h2>
          </div>
          <ul className="mt-6 space-y-3">
            {Object.entries(COUNTRY_META).map(([pays, meta]) => (
              <li key={pays} className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2.5">
                  <span
                    className="grid h-7 w-9 place-items-center rounded-md text-[11px] font-bold text-ink-soft"
                    style={{ background: meta.tint }}
                  >
                    {meta.code}
                  </span>
                  <span className="text-[14px] font-medium text-ink">{pays}</span>
                </span>
                <span className="text-[13px] font-semibold text-muted">{meta.fuseau}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Data */}
      <Card className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-chip text-ink">
              <Database size={18} strokeWidth={1.8} />
            </span>
            <div>
              <h2 className="display text-lg text-ink">Données & base</h2>
              <p className="text-[13px] text-muted">Persistance et réinitialisation</p>
            </div>
          </div>
          {isDbConfigured ? (
            <Badge variant="mint">Base connectée · Neon Postgres</Badge>
          ) : (
            <Badge variant="peach">Lecture seule · DATABASE_URL manquant</Badge>
          )}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-chip px-5 py-4">
          <ShieldQuestion size={18} className="mt-0.5 shrink-0 text-ink-soft" strokeWidth={1.9} />
          <p className="text-[13.5px] leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">{DATA_NOTICE}.</span>{" "}
            Les personnes et métriques affichées illustrent le fonctionnement de la
            plateforme dans le cadre du projet de fin d'études. La réinitialisation
            restaure le jeu de données initial.
          </p>
        </div>

        <div className="mt-6">
          <ResetDataButton />
          {!isDbConfigured && (
            <p className="mt-3 text-[12.5px] text-muted">
              Ajoutez <code className="rounded bg-chip px-1.5 py-0.5 text-ink">DATABASE_URL</code>{" "}
              (Neon) dans <code className="rounded bg-chip px-1.5 py-0.5 text-ink">.env.local</code>{" "}
              puis lancez <code className="rounded bg-chip px-1.5 py-0.5 text-ink">npm run db:push</code>{" "}
              et <code className="rounded bg-chip px-1.5 py-0.5 text-ink">npm run db:seed</code> pour
              activer l'édition.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}
