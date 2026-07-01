import { Clock, Repeat } from "lucide-react";
import { getCollaborateurs } from "@/lib/data";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { CountryChip } from "@/components/ui/CountryChip";
import { Reveal } from "@/components/gsap/Reveal";
import type { Collaborateur } from "@/lib/types";

const FUSEAU_ORDER = ["UTC+1", "UTC+5", "UTC+5:30"];

export default async function DisponibilitesPage() {
  const list = await getCollaborateurs();
  const groups = FUSEAU_ORDER.map((fuseau) => ({
    fuseau,
    membres: list.filter((c) => c.fuseau === fuseau),
  })).filter((g) => g.membres.length);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Disponibilités"
        description="Répartition des collaborateurs par fuseau horaire et créneaux de disponibilité."
      />

      <Card className="flex items-start gap-3 p-5">
        <Repeat size={18} className="mt-0.5 shrink-0 text-peach" strokeWidth={1.9} />
        <p className="text-[13.5px] leading-snug text-ink-soft">
          Le décalage horaire est le principal frein opérationnel. Un
          <span className="font-semibold text-ink"> relais manager</span> par fuseau
          permettrait de traiter les demandes urgentes sans attendre.
        </p>
      </Card>

      <Reveal className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {groups.map((g) => (
          <Card key={g.fuseau} className="p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-chip text-ink">
                  <Clock size={18} strokeWidth={1.8} />
                </span>
                <div>
                  <p className="display text-[16px] text-ink">{g.fuseau}</p>
                  <p className="text-[12.5px] text-muted">
                    {g.membres.length} collaborateur{g.membres.length > 1 ? "s" : ""}
                  </p>
                </div>
              </div>
            </div>
            <ul className="mt-5 space-y-3.5">
              {g.membres.map((c: Collaborateur) => (
                <li key={c.id} className="flex items-center gap-3">
                  <Avatar initials={c.initiales} bg={c.avatarBg} size={38} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold text-ink">{c.name}</p>
                    <p className="truncate text-[12.5px] text-muted">{c.disponibilite}</p>
                  </div>
                  <CountryChip pays={c.pays} showLabel={false} />
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </Reveal>
    </div>
  );
}
