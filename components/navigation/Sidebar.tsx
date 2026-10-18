"use client";

import Link from "next/link";
import { PRIMARY_NAV, FOOTER_NAV } from "./navItems";
import SidebarItem from "./SidebarItem";
import ThemeToggle from "@/components/ThemeToggle";
import { PRODUCT_NAME } from "@/lib/branch";

export default function Sidebar() {
  return (
    <aside
      className="hidden md:flex flex-col w-60 shrink-0 bg-bg-surface border-r border-bg-border rounded-2xl min-h-0"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="px-5 py-4 border-b border-bg-border/40 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="w-2.5 h-2.5 rounded-sm bg-signal rotate-45 group-hover:rotate-90 transition-transform" />
          <span className="font-display font-bold text-lg text-ink-hi tracking-tight">
            {PRODUCT_NAME}
          </span>
        </Link>
        <span className="font-mono text-[9px] uppercase tracking-wider text-signal bg-signal/10 px-1.5 py-0.5 rounded border border-signal-dim">
          KTU
        </span>
      </div>
      <nav className="flex-1 overflow-y-auto no-scrollbar px-2 py-3 space-y-1" aria-label="Primary">
        {PRIMARY_NAV.map((item) => (
          <SidebarItem key={item.label} item={item} />
        ))}
      </nav>

      <div className="px-2 py-3 border-t border-bg-border/40 space-y-1 shrink-0">
        {FOOTER_NAV.map((item) => (
          <SidebarItem key={item.label} item={item} />
        ))}
        <div className="pt-2 px-1">
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}