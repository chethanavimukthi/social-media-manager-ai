"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { TODAY_ACTIONS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function ActionList() {
  const [items, setItems] = useState(TODAY_ACTIONS);
  const done = items.filter((i) => i.done).length;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-xs text-ink-3">
        <span>
          {done} of {items.length} done
        </span>
        <div className="h-1 w-24 overflow-hidden rounded-full bg-surface-3">
          <div className="h-full rounded-full bg-mint transition-all duration-300" style={{ width: `${(done / items.length) * 100}%` }} />
        </div>
      </div>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.map((p) => (p.id === item.id ? { ...p, done: !p.done } : p)))}
              className="group flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-surface-2"
              aria-pressed={item.done}
            >
              <span
                className={cn(
                  "flex size-[18px] shrink-0 items-center justify-center rounded-md border transition-colors",
                  item.done ? "border-mint bg-mint text-[#06130c]" : "border-line-strong group-hover:border-ink-3",
                )}
              >
                {item.done && <Check className="size-3" strokeWidth={3} />}
              </span>
              <span className={cn("flex-1 text-[13px] transition-colors", item.done ? "text-ink-3 line-through" : "text-ink")}>
                {item.label}
              </span>
              <span className="text-[11px] tabular-nums text-ink-3">{item.time}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
