import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({
  title,
  subtitle,
  action,
  className,
  as = "h2",
}: SectionHeadingProps) {
  const Tag = as;
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div>
        <Tag
          className={cn(
            "display text-ink",
            as === "h1" ? "text-2xl sm:text-3xl" : "text-lg",
          )}
        >
          {title}
        </Tag>
        {subtitle && (
          <p className="mt-1 text-sm text-muted">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
