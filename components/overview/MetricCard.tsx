import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  subtitle: string;
  trend?: string;
  trendVariant?: BadgeVariant;
  children: React.ReactNode;
}

export function MetricCard({
  icon: Icon,
  label,
  subtitle,
  trend,
  trendVariant = "mint",
  children,
}: MetricCardProps) {
  return (
    <Card hover className="p-6 sm:p-7">
      <div className="flex items-start justify-between">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-chip text-ink">
          <Icon size={20} strokeWidth={1.8} />
        </div>
        {trend && <Badge variant={trendVariant}>{trend}</Badge>}
      </div>
      <div className="display-tight mt-6 text-[42px] leading-none text-ink tabular-nums sm:text-[46px]">
        {children}
      </div>
      <p className="mt-3 text-[15px] font-bold text-ink">{label}</p>
      <p className="mt-1 text-[13px] leading-snug text-muted">{subtitle}</p>
    </Card>
  );
}
