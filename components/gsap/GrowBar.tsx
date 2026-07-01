"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

type Tone = "ink" | "mint" | "peach" | "sky";

const TONES: Record<Tone, string> = {
  ink: "bg-ink",
  mint: "bg-mint",
  peach: "bg-peach",
  sky: "bg-sky",
};

interface GrowBarProps {
  value: number;
  tone?: Tone;
  height?: number;
  delay?: number;
  className?: string;
  trackClassName?: string;
}

/** Horizontal bar that grows from 0 to `value`% on mount. */
export function GrowBar({
  value,
  tone = "ink",
  height = 8,
  delay = 0,
  className,
  trackClassName,
}: GrowBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const target = Math.min(100, Math.max(0, value));

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        el.style.width = `${target}%`;
        return;
      }
      gsap.fromTo(
        el,
        { width: "0%" },
        { width: `${target}%`, duration: 0.95, ease: "power3.out", delay },
      );
    },
    [target],
  );

  return (
    <div
      className={cn("w-full overflow-hidden rounded-full bg-line", trackClassName, className)}
      style={{ height }}
    >
      <div
        ref={ref}
        className={cn("h-full rounded-full", TONES[tone])}
        style={{ width: 0 }}
      />
    </div>
  );
}
