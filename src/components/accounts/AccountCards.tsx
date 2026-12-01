"use client";

import { useEffect, useState } from "react";
import { Check, Info, Lock, Plug, X } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { PLATFORMS, PLATFORM_ORDER, type PlatformId } from "@/lib/platforms";

function ConnectDialog({ id, onClose }: { id: PlatformId; onClose: () => void }) {
  const p = PLATFORMS[id];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="connect-title">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-up" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-2xl border border-line-strong bg-surface p-6 shadow-2xl animate-fade-up">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-lg text-ink-3 hover:bg-surface-3 hover:text-ink"
          aria-label="Close"
        >
          <X className="size-4" />
        </button>
        <PlatformIcon id={id} size="lg" />
        <h2 id="connect-title" className="mt-4 text-lg font-semibold tracking-tight text-ink">
          Connect {p.name}
        </h2>
        <p className="mt-1.5 text-sm leading-6 text-ink-2">
          When available, you&apos;ll sign in with {p.name} and approve read-only access to:
        </p>
        <ul className="mt-4 space-y-2">
          {p.permissions.map((perm) => (
            <li key={perm} className="flex items-center gap-2.5 text-[13px] text-ink">
              <Check className="size-4 text-mint" /> {perm}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex gap-2.5 rounded-xl border border-warning/25 bg-warning/[0.06] p-3.5 text-xs leading-5 text-ink-2">
          <Info className="size-4 shrink-0 text-warning" />
          <p>
            <span className="font-medium text-warning">Not available yet.</span> Account connection (OAuth) hasn&apos;t
            been implemented in this version, so no connection will be made and no data will be read.
          </p>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          <Button variant="primary" disabled>
            <Lock className="size-4" /> Continue to {p.name}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function AccountCards() {
  const [dialog, setDialog] = useState<PlatformId | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PLATFORM_ORDER.map((id) => {
          const p = PLATFORMS[id];
          return (
            <Card key={id} interactive className="flex flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <PlatformIcon id={id} size="lg" />
                  <div>
                    <p className="text-[15px] font-semibold text-ink">{p.name}</p>
                    <p className="mt-0.5 text-[13px] text-ink-3">{p.description}</p>
                  </div>
                </div>
                <Badge tone="outline" className="shrink-0">
                  <span className="size-1.5 rounded-full bg-ink-3" aria-hidden />
                  Not connected
                </Badge>
              </div>

              <div className="mt-5 flex-1 rounded-xl border border-line bg-canvas/40 p-4">
                <p className="text-[11px] font-medium uppercase tracking-wider text-ink-3">Access requested</p>
                <ul className="mt-2.5 space-y-1.5">
                  {p.permissions.map((perm) => (
                    <li key={perm} className="flex items-center gap-2 text-xs text-ink-2">
                      <span className="size-1 rounded-full bg-ink-3" aria-hidden /> {perm}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <p className="text-xs text-ink-3">Last sync: never</p>
                <Button variant="primary" size="sm" onClick={() => setDialog(id)}>
                  <Plug className="size-3.5" /> Connect {p.name}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
      {dialog && <ConnectDialog id={dialog} onClose={() => setDialog(null)} />}
    </>
  );
}
