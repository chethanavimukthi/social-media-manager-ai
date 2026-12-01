"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Bell, FlaskConical, Menu, Search, X } from "lucide-react";
import { ALL_NAV } from "@/lib/nav";
import { Sidebar, SidebarContent, Logo } from "./Sidebar";
import { cn } from "@/lib/utils";

function Topbar({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const current =
    ALL_NAV.find((n) => (n.href === "/" ? pathname === "/" : pathname.startsWith(n.href)))?.label ?? "Overview";

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas/80 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onMenu}
          className="-ml-1 flex size-9 items-center justify-center rounded-lg text-ink-2 hover:bg-surface-2 hover:text-ink lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="size-5" />
        </button>

        <div className="lg:hidden">
          <Logo />
        </div>

        <p className="hidden text-sm text-ink-3 lg:block">
          Workspace <span className="mx-1.5 text-line-strong">/</span>
          <span className="text-ink-2">{current}</span>
        </p>

        <div className="ml-auto flex items-center gap-2">
          <label className="relative hidden md:block">
            <span className="sr-only">Search</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-3" />
            <input
              type="search"
              placeholder="Search content, insights…"
              className="h-9 w-64 rounded-xl border border-line bg-surface pl-9 pr-12 text-[13px] text-ink placeholder:text-ink-3 outline-none transition-colors focus:border-mint/50 focus:bg-surface-2"
            />
            <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-line px-1.5 text-[10px] font-medium text-ink-3">
              ⌘K
            </kbd>
          </label>

          <button
            type="button"
            className="relative flex size-9 items-center justify-center rounded-xl text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
            aria-label="Notifications"
          >
            <Bell className="size-[18px]" />
            <span className="absolute right-2.5 top-2.5 size-1.5 rounded-full bg-mint" />
          </button>

          <Link
            href="/settings"
            className="flex size-9 items-center justify-center rounded-full border border-line-strong bg-surface-3 text-xs font-semibold text-ink-2 transition-colors hover:border-mint/40 hover:text-ink"
            aria-label="Profile and settings"
          >
            AC
          </Link>
        </div>
      </div>
    </header>
  );
}

function DemoBanner() {
  return (
    <div className="border-b border-warning/15 bg-warning/[0.06]">
      <div className="flex items-center gap-2 px-4 py-2 text-xs text-ink-2 sm:px-6 lg:px-8">
        <FlaskConical className="size-3.5 shrink-0 text-warning" />
        <p className="min-w-0">
          <span className="font-medium text-warning">Demo mode.</span> All numbers are sample data. No social accounts
          are connected.{" "}
          <Link href="/accounts" className="font-medium text-ink underline-offset-4 hover:underline">
            Connect accounts →
          </Link>
        </p>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="min-h-dvh">
      <Sidebar />

      {/* Mobile drawer */}
      <div
        className={cn("fixed inset-0 z-40 lg:hidden", open ? "pointer-events-auto" : "pointer-events-none")}
        aria-hidden={!open}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-200",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute inset-y-0 left-0 w-72 max-w-[85vw] border-r border-line bg-[#0c0e10] shadow-2xl transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-3 top-5 flex size-8 items-center justify-center rounded-lg text-ink-3 hover:bg-surface-2 hover:text-ink"
            aria-label="Close navigation"
          >
            <X className="size-4" />
          </button>
          <SidebarContent onNavigate={() => setOpen(false)} />
        </div>
      </div>

      <div className="lg:pl-64">
        <Topbar onMenu={() => setOpen(true)} />
        <DemoBanner />
        <main className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
