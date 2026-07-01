"use client";

import { Menu } from "lucide-react";
import { DemoChip } from "./DemoChip";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-transparent bg-canvas/85 px-5 py-4 backdrop-blur-md sm:px-8 lg:px-10">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenu}
          className="grid h-10 w-10 place-items-center rounded-full bg-card text-ink-soft shadow-soft lg:hidden"
          aria-label="Ouvrir le menu"
        >
          <Menu size={18} />
        </button>
        <div>
          <h1 className="display-tight text-xl text-ink sm:text-[26px]">
            Enprico people
          </h1>
          <p className="mt-0.5 text-[13px] text-muted sm:text-sm">
            Gestion internationale des collaborateurs à distance
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden text-sm font-medium text-muted md:inline">
          1er juillet 2026
        </span>
        <DemoChip className="hidden sm:inline-flex" />
      </div>
    </header>
  );
}
