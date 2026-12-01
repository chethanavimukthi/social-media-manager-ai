import type { PlatformId } from "@/lib/platforms";
import { PLATFORMS } from "@/lib/platforms";
import { cn } from "@/lib/utils";

/**
 * Simplified, generic glyphs for each platform (not official logos).
 * Drawn locally because lucide-react no longer ships brand icons.
 */
function Glyph({ id, className }: { id: PlatformId; className?: string }) {
  const common = { className, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true } as const;
  switch (id) {
    case "youtube":
      return (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" rx="4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10 9.2v5.6l4.8-2.8L10 9.2Z" fill="currentColor" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17" cy="7" r="1.1" fill="currentColor" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M13.2 21v-6.6h2.1l.4-2.5h-2.5v-1.5c0-.8.3-1.3 1.3-1.3h1.3V6.9c-.5-.1-1.2-.1-1.9-.1-1.9 0-3.1 1.1-3.1 3.2v1.9H8.7v2.5h2.1V21"
            fill="currentColor"
          />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common}>
          <path
            d="M14 3.5v10.8a3.7 3.7 0 1 1-3.7-3.7"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path d="M14 3.5c.4 2.6 2.2 4.4 5 4.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
  }
}

interface PlatformIconProps {
  id: PlatformId;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE = {
  sm: { box: "size-6 rounded-md", glyph: "size-3.5" },
  md: { box: "size-9 rounded-xl", glyph: "size-[18px]" },
  lg: { box: "size-11 rounded-xl", glyph: "size-5" },
};

/** Platform glyph inside a tinted tile. */
export function PlatformIcon({ id, size = "md", className }: PlatformIconProps) {
  const s = SIZE[size];
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center", s.box, PLATFORMS[id].tint, className)}
      title={PLATFORMS[id].name}
    >
      <Glyph id={id} className={s.glyph} />
    </span>
  );
}

/** Inline platform label: colored dot + name (identity is never color alone). */
export function PlatformTag({ id, className }: { id: PlatformId; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs text-ink-2", className)}>
      <span className="size-2 rounded-full" style={{ backgroundColor: PLATFORMS[id].color }} aria-hidden />
      {PLATFORMS[id].name}
    </span>
  );
}
