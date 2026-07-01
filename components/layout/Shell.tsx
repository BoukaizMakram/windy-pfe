"use client";

import { useState } from "react";
import { Sidebar, type SidebarCounts } from "./Sidebar";
import { Topbar } from "./Topbar";

export function Shell({
  counts,
  children,
}: {
  counts: SidebarCounts;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Sidebar counts={counts} open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-[288px]">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="mx-auto w-full max-w-[1360px] px-5 pb-20 pt-3 sm:px-8 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
