"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  ListChecks,
  MessagesSquare,
  Settings,
  UserPlus,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

export interface SidebarCounts {
  collaborateurs: number;
  entretiens: number;
  demandes: number;
  integrations: number;
}

type BadgeKey = keyof SidebarCounts;
type BadgeTone = "neutral" | "peach" | "sky";

interface Child {
  label: string;
  href: string;
  badge?: BadgeKey;
  badgeTone?: BadgeTone;
}

interface Item {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: BadgeKey;
  badgeTone?: BadgeTone;
  children?: Child[];
}

const NAV: Item[] = [
  { label: "Vue d'ensemble", href: "/", icon: LayoutDashboard },
  {
    label: "Collaborateurs",
    href: "/collaborateurs",
    icon: Users,
    badge: "collaborateurs",
    children: [
      { label: "Tableau d'équipe", href: "/collaborateurs" },
      { label: "Disponibilités", href: "/collaborateurs/disponibilites" },
      {
        label: "Intégration",
        href: "/collaborateurs/integration",
        badge: "integrations",
        badgeTone: "sky",
      },
    ],
  },
  { label: "Recrutement", href: "/recrutement", icon: UserPlus },
  { label: "Formation & qualité", href: "/formation", icon: GraduationCap },
  {
    label: "Communication",
    href: "/communication",
    icon: MessagesSquare,
    badge: "demandes",
    badgeTone: "peach",
  },
  {
    label: "Entretiens PFE",
    href: "/entretiens",
    icon: ClipboardList,
    badge: "entretiens",
  },
  { label: "Recommandations", href: "/recommandations", icon: ListChecks },
  { label: "Paramètres", href: "/parametres", icon: Settings },
];

const BADGE_TONE: Record<BadgeTone, string> = {
  neutral: "bg-chip text-chip-ink",
  peach: "bg-peach-soft text-peach",
  sky: "bg-sky-soft text-sky",
};

function CountBadge({ value, tone = "neutral" }: { value: number; tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "ml-auto min-w-[22px] rounded-full px-1.5 py-0.5 text-center text-[11px] font-bold leading-tight",
        BADGE_TONE[tone],
      )}
    >
      {value}
    </span>
  );
}

interface SidebarProps {
  counts: SidebarCounts;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ counts, open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href;
  const collabExpanded = pathname.startsWith("/collaborateurs");

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-ink/25 backdrop-blur-sm transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
        aria-hidden
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[288px] flex-col bg-canvas px-5 pb-6 pt-6",
          "transition-transform duration-300 ease-out lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-1">
          <Link href="/" className="flex items-center gap-2.5" onClick={onClose}>
            <Logo size={38} />
            <div className="leading-tight">
              <p className="display text-[15px] text-ink">Enprico</p>
              <p className="text-[11px] font-medium text-muted">people</p>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-white lg:hidden"
            aria-label="Fermer le menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="mt-8 flex-1 space-y-1 overflow-y-auto pr-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <div key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "group flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[14px] font-semibold transition-colors",
                    active
                      ? "bg-card text-ink shadow-soft"
                      : "text-ink-soft hover:bg-white/70",
                  )}
                >
                  <Icon
                    size={19}
                    strokeWidth={active ? 2.1 : 1.8}
                    className={active ? "text-ink" : "text-muted group-hover:text-ink-soft"}
                  />
                  <span>{item.label}</span>
                  {item.badge && (
                    <CountBadge
                      value={counts[item.badge]}
                      tone={item.badgeTone ?? "neutral"}
                    />
                  )}
                </Link>

                {item.children && collabExpanded && (
                  <div className="relative mt-1 space-y-0.5 pb-1 pl-[26px]">
                    <span className="absolute bottom-2 left-[19px] top-1 w-px bg-line" />
                    {item.children.map((child) => {
                      const childActive = isActive(child.href);
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          className={cn(
                            "flex items-center gap-2 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors",
                            childActive
                              ? "text-ink"
                              : "text-muted hover:text-ink-soft",
                          )}
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              childActive ? "bg-ink" : "bg-faint",
                            )}
                          />
                          <span>{child.label}</span>
                          {child.badge && (
                            <CountBadge
                              value={counts[child.badge]}
                              tone={child.badgeTone ?? "neutral"}
                            />
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer card */}
        <div className="mt-4 rounded-2xl bg-white/70 p-4">
          <p className="text-[13px] font-semibold text-ink">Enprico</p>
          <p className="mt-0.5 text-[12px] leading-snug text-muted">
            Startup éducative 100% à distance · TEF · TCF Canada · TCF France
          </p>
        </div>
      </aside>
    </>
  );
}
