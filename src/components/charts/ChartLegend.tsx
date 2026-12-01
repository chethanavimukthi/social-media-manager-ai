import { PLATFORMS, type PlatformId } from "@/lib/platforms";

export function PlatformLegend({ ids }: { ids: PlatformId[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {ids.map((id) => (
        <li key={id} className="flex items-center gap-1.5 text-xs text-ink-2">
          <span className="h-2 w-3 rounded-sm" style={{ backgroundColor: PLATFORMS[id].color }} aria-hidden />
          {PLATFORMS[id].name}
        </li>
      ))}
    </ul>
  );
}
