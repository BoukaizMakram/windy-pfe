import { BadgeCheck, Clock, Star, Users } from "lucide-react";
import { getActivites, getOverviewMetrics } from "@/lib/data";
import { RESPONSE_DELAY } from "@/lib/constants";
import { MetricCard } from "@/components/overview/MetricCard";
import { TeamHealth } from "@/components/overview/TeamHealth";
import { FunctionDistribution } from "@/components/overview/FunctionDistribution";
import { InternationalTeam } from "@/components/overview/InternationalTeam";
import { RecentActivity } from "@/components/overview/RecentActivity";
import { AnimatedNumber } from "@/components/gsap/AnimatedNumber";
import { Reveal } from "@/components/gsap/Reveal";

export default async function OverviewPage() {
  const [metrics, activites] = await Promise.all([
    getOverviewMetrics(),
    getActivites(),
  ]);

  return (
    <div className="space-y-5 pt-2">
      <Reveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={Users}
          label="Collaborateurs actifs"
          subtitle={`Équipe répartie dans ${metrics.paysCount} pays`}
          trend="+12 %"
          trendVariant="mint"
        >
          <AnimatedNumber value={metrics.total} />
        </MetricCard>
        <MetricCard
          icon={BadgeCheck}
          label="Intégration complétée"
          subtitle={`${metrics.integrationDone} collaborateurs ont terminé le parcours Hireflex`}
          trend="+8 %"
          trendVariant="mint"
        >
          <AnimatedNumber value={metrics.integrationPct} suffix=" %" />
        </MetricCard>
        <MetricCard
          icon={Star}
          label="Qualité moyenne"
          subtitle="Basée sur les derniers feedbacks pédagogiques"
          trend="Stable"
          trendVariant="neutral"
        >
          <AnimatedNumber value={metrics.qualiteMoyenne} decimals={1} suffix=" / 5" />
        </MetricCard>
        <MetricCard
          icon={Clock}
          label="Délai moyen de réponse"
          subtitle="Les fuseaux horaires restent le principal frein"
          trend="À surveiller"
          trendVariant="peach"
        >
          {RESPONSE_DELAY}
        </MetricCard>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TeamHealth />
        </div>
        <div className="lg:col-span-1">
          <InternationalTeam data={metrics.parPays} />
        </div>
        <div className="lg:col-span-2">
          <FunctionDistribution data={metrics.parFonction} />
        </div>
        <div className="lg:col-span-1">
          <RecentActivity activites={activites} />
        </div>
      </div>
    </div>
  );
}
