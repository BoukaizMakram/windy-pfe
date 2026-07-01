import { cn } from "@/lib/utils";

interface AvatarProps {
  initials: string;
  bg: string;
  size?: number;
  className?: string;
}

export function Avatar({ initials, bg, size = 40, className }: AvatarProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-bold text-ink-soft",
        className,
      )}
      style={{
        background: bg,
        width: size,
        height: size,
        fontSize: Math.round(size * 0.34),
      }}
      aria-hidden
    >
      {initials}
    </div>
  );
}
