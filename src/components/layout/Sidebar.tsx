"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { NAV_MAIN, NAV_SECONDARY, type NavItem } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 px-1">
      <span className="relative flex size-8 items-center justify-center rounded-[10px] bg-mint text-[#06130c] shadow-[0_0_24px_-6px_rgb(90_233_164/0.7)]">
        <Sparkles className="size-4" strokeWidth={2.4} />
      </span>
      <span className="leading-tight">
        <span className="block text-[14px] font-semibold tracking-tight text-ink">Social Manager</span>
        <span className="block text-[11px] font-medium text-ink-3">AI workspace</span>
      </span>
    </Link>
  );
}

function NavLink({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) {
  const pathname = usePathname();
  const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex h-9 items-center gap-3 rounded-lg px-3 text-[13.5px] font-medium transition-colors duration-150",
        active ? "bg-surface-3 text-ink" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
      )}
    >
      {active && <span className="absolute inset-y-2 -left-3 w-[3px] rounded-r-full bg-mint" aria-hidden />}
      <Icon
        className={cn("size-[17px] transition-colors", active ? "text-mint" : "text-ink-3 group-hover:text-ink-2")}
        strokeWidth={1.9}
      />
      <span className="truncate">{item.label}</span>
    </Link>
  );
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pb-6 pt-5">
        <Logo />
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-5" aria-label="Main">
        <div className="space-y-0.5">
          <p className="mb-2 px-3 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-3">Workspace</p>
          {NAV_MAIN.map((item) => (
            <NavLink key={item.href} item={item} onNavigate={onNavigate} />
          ))}
        </div>
        <div className="space-y-0.5">
          <p className="mb-2 px-3 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-3">Account</p>
          {NAV_SECONDARY.map((item) => (
            <NavLink key={item.href} item={item} onNavigate={onNavigate} />
          ))}
        </div>
      </nav>

      <div className="p-4">
        <div className="rounded-xl border border-line bg-surface-2 p-4">
          <p className="text-[13px] font-medium text-ink">No accounts connected</p>
          <p className="mt-1 text-xs leading-5 text-ink-3">
            You&apos;re viewing demo data. Connect a platform to see your real numbers.
          </p>
          <Link
            href="/accounts"
            onClick={onNavigate}
            className="mt-3 inline-flex h-8 w-full items-center justify-center rounded-lg bg-mint text-[13px] font-medium text-[#06130c] transition-colors hover:bg-mint-strong"
          >
            Connect accounts
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-line bg-[#0c0e10] lg:block">
      <SidebarContent />
    </aside>
  );
}
