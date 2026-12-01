import { BEST_TIMES_HEATMAP, TIME_BLOCKS } from "@/lib/mock-data";

/** Sequential single-hue heatmap (mint), dim = low activity, bright = high. */
export function BestTimesHeatmap() {
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-separate border-spacing-1.5" aria-label="Audience activity by day and time">
          <thead>
            <tr>
              <th className="w-10" />
              {TIME_BLOCKS.map((t) => (
                <th key={t} scope="col" className="pb-1 text-center text-[11px] font-medium text-ink-3">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BEST_TIMES_HEATMAP.map((row) => (
              <tr key={row.day}>
                <th scope="row" className="pr-1 text-left text-[11px] font-medium text-ink-3">
                  {row.day}
                </th>
                {row.values.map((v, i) => {
                  const peak = v >= 80;
                  return (
                    <td key={i} className="p-0">
                      <div
                        title={`${row.day} ${TIME_BLOCKS[i]}: activity ${v}/100`}
                        className="group relative flex h-9 items-center justify-center rounded-md ring-1 ring-inset ring-white/[0.03] transition-transform duration-150 hover:scale-[1.06]"
                        style={{ backgroundColor: `rgb(90 233 164 / ${0.05 + (v / 100) * 0.75})` }}
                      >
                        <span
                          className={
                            peak
                              ? "text-[11px] font-semibold tabular-nums text-[#06130c]"
                              : "text-[11px] tabular-nums text-ink-2 opacity-0 transition-opacity group-hover:opacity-100"
                          }
                        >
                          {v}
                        </span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center justify-end gap-2 text-[11px] text-ink-3">
        <span>Low</span>
        <span className="h-2 w-24 rounded-full bg-gradient-to-r from-[rgb(90_233_164/0.08)] to-[rgb(90_233_164/0.8)]" />
        <span>High activity</span>
      </div>
    </div>
  );
}
