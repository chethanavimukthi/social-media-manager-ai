"use client";

import { cn } from "@/lib/utils";

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-200",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint",
        checked ? "border-mint/50 bg-mint" : "border-line-strong bg-surface-3",
      )}
    >
      <span
        className={cn(
          "inline-block size-4 rounded-full shadow transition-transform duration-200",
          checked ? "translate-x-6 bg-[#06130c]" : "translate-x-1 bg-ink-2",
        )}
      />
    </button>
  );
}
