import {
  Bot,
  FolderOpen,
  Globe,
  Mail,
  Rocket,
  Triangle,
  Video,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { COMM_TOOLS, COMM_WARNING, DEMANDES } from "@/lib/constants";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/gsap/Reveal";

const TOOL_ICON: Record<string, LucideIcon> = {
  "Google Meet": Video,
  "Google Drive": FolderOpen,
  Gmail: Mail,
  "Plateforme Enprico": Globe,
  Hireflex: Rocket,
  "Chatbot interne": Bot,
  Vercel: Triangle,
};

export default function CommunicationPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Communication & coordination"
        description="Les outils qui font tourner une équipe 100% à distance, et les demandes à suivre au quotidien."
      />

      <Reveal className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {COMM_TOOLS.map((tool) => {
          const Icon = TOOL_ICON[tool.name] ?? Globe;
          return (
            <Card key={tool.name} hover className="p-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-chip text-ink">
                <Icon size={19} strokeWidth={1.8} />
              </span>
              <p className="mt-4 text-[15px] font-bold text-ink">{tool.name}</p>
              <p className="mt-1 text-[13px] leading-snug text-muted">{tool.desc}</p>
            </Card>
          );
        })}
      </Reveal>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Demandes */}
        <Card className="p-6 sm:p-8 lg:col-span-2">
          <SectionHeading
            title="Demandes à surveiller"
            subtitle="Priorisation des demandes entrantes"
          />
          <ul className="mt-6 divide-y divide-line">
            {DEMANDES.map((d) => (
              <li key={d.label} className="flex items-center justify-between gap-4 py-4 first:pt-0">
                <span className="text-[14px] font-medium text-ink-soft">{d.label}</span>
                <Badge variant={d.priorite === "Haute" ? "peach" : "sky"}>
                  Priorité {d.priorite.toLowerCase()}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>

        {/* Warning */}
        <Card className="flex flex-col p-6 sm:p-8">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-peach-soft text-peach">
            <Clock size={19} strokeWidth={1.9} />
          </span>
          <h2 className="display mt-4 text-lg text-ink">
            Défi principal : fuseaux horaires
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-ink-soft">{COMM_WARNING}</p>
          <div className="mt-5 rounded-2xl bg-mint-soft px-4 py-3 text-[13px] font-semibold text-mint">
            Recommandé : relais opérationnel + base de connaissances interne.
          </div>
        </Card>
      </div>
    </div>
  );
}
