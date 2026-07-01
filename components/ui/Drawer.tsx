"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface DrawerProps {
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

function prefersReduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function Drawer({ onClose, title, subtitle, children, footer }: DrawerProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReduced()) return;
    gsap.set(panelRef.current, { xPercent: 100 });
    gsap.set(overlayRef.current, { opacity: 0 });
    gsap.to(overlayRef.current, { opacity: 1, duration: 0.25, ease: "power1.out" });
    gsap.to(panelRef.current, { xPercent: 0, duration: 0.42, ease: "power3.out" });
  }, []);

  function close() {
    if (prefersReduced() || !panelRef.current) {
      onClose();
      return;
    }
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.28 });
    gsap.to(panelRef.current, {
      xPercent: 100,
      duration: 0.3,
      ease: "power2.in",
      onComplete: onClose,
    });
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        ref={overlayRef}
        onClick={close}
        className="absolute inset-0 bg-ink/30 backdrop-blur-sm"
        aria-hidden
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        className="absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col bg-card shadow-panel sm:rounded-l-[28px]"
      >
        <div className="flex items-start justify-between gap-4 px-6 pb-4 pt-6">
          <div>
            <h2 className="display text-lg text-ink">{title}</h2>
            {subtitle && <p className="mt-0.5 text-[13px] text-muted">{subtitle}</p>}
          </div>
          <button
            onClick={close}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-chip hover:text-ink"
            aria-label="Fermer"
          >
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-6">{children}</div>
        {footer && (
          <div className="border-t border-line px-6 py-4">{footer}</div>
        )}
      </div>
    </div>
  );
}
