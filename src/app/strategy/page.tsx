import type { Metadata } from "next";
import { Clock, FlaskConical, Gauge, Layers3, Rocket, Repeat } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { PlatformIcon, PlatformTag } from "@/components/ui/PlatformIcon";
import { Progress } from "@/components/ui/Progress";
import { BestTimesHeatmap } from "@/components/strategy/BestTimesHeatmap";
import { PLATFORMS } from "@/lib/platforms";
import {
  BEST_TIMES_BY_PLATFORM,
  CONTENT_PILLARS,
  GROWTH_EXPERIMENTS,
  GROWTH_STRATEGY,
  POSTING_FREQUENCY,
  type ExperimentStatus,
} from "@/lib/mock-data";
import { formatCompact } from "@/lib/utils";

export const metadata: Metadata = { title: "AI Strategy" };

const STATUS_TONE: Record<ExperimentStatus, "mint" | "neutral" | "outline"> = {
  Running: "mint",
  Planned: "outline",
  Completed: "neutral",
};

/** Pillar mix uses lightness steps of one hue: these are parts of one whole, not separate identities. */
const PILLAR_SHADES = ["#5AE9A4", "#3BB880", "#2A8A60", "#1F6447"];

export default function StrategyPage() {
  return (
    <div className="animate-fade-up space-y-6">
      <PageHeader
        eyebrow="AI Strategy"
        title="Your growth strategy"
        description="A living plan the AI updates as your performance changes. Review it weekly."
      />

      {/* Current strategy */}
      <Card className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-mint/[0.07] blur-3xl" aria-hidden />
        <div className="relative grid grid-cols-1 gap-8 p-5 sm:p-7 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2">
              <Rocket className="size-4 text-mint" />
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-ink-3">Current focus</span>
              <Badge tone="mint">{GROWTH_STRATEGY.phase}</Badge>
            </div>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-ink sm:text-2xl">{GROWTH_STRATEGY.focus}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-2">{GROWTH_STRATEGY.summary}</p>
          </div>
          <div className="space-y-5 lg:col-span-2 lg:border-l lg:border-line lg:pl-8">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-3">30-day goals</p>
            {GROWTH_STRATEGY.goals.map((g) => {
              const pct = (g.current / g.target) * 100;
              const isRate = g.target < 100;
              return (
                <div key={g.label}>
                  <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
                    <span className="text-ink">{g.label}</span>
                    <span className="shrink-0 text-xs tabular-nums text-ink-3">
                      {isRate ? `${g.current}%` : formatCompact(g.current)} / {isRate ? `${g.target}%` : formatCompact(g.target)}
                    </span>
                  </div>
                  <Progress value={pct} label={g.label} />
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Pillars */}
      <Card>
        <CardHeader
          title="Content pillars"
          description="Recommended mix of your content over the next month"
          icon={<Layers3 className="size-4" />}
        />
        <CardBody>
          <div className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full" aria-hidden>
            {CONTENT_PILLARS.map((p, i) => (
              <div key={p.name} style={{ width: `${p.share}%`, backgroundColor: PILLAR_SHADES[i] }} />
            ))}
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {CONTENT_PILLARS.map((p, i) => (
              <div
                key={p.name}
                className="rounded-xl border border-line p-4 transition-colors hover:border-line-strong hover:bg-surface-2"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-medium text-ink">
                    <span className="size-2.5 rounded-sm" style={{ backgroundColor: PILLAR_SHADES[i] }} aria-hidden />
                    {p.name}
                  </span>
                  <span className="text-sm font-semibold tabular-nums text-ink">{p.share}%</span>
                </div>
                <p className="mt-2 text-[13px] leading-6 text-ink-2">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.examples.map((e) => (
                    <Badge key={e}>{e}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Posting frequency */}
        <Card>
          <CardHeader
            title="Recommended posting frequency"
            description="Current cadence vs. AI recommendation"
            icon={<Repeat className="size-4" />}
          />
          <CardBody className="space-y-3">
            {POSTING_FREQUENCY.map((f) => {
              const change = f.recommended - f.current;
              return (
                <div key={f.platform} className="flex items-start gap-3.5 rounded-xl p-2 transition-colors hover:bg-surface-2">
                  <PlatformIcon id={f.platform} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-medium text-ink">{PLATFORMS[f.platform].name}</p>
                      <p className="text-sm tabular-nums text-ink">
                        <span className="text-ink-3">{f.current} → </span>
                        <span className="font-semibold">{f.recommended}</span>{" "}
                        <span className="text-xs text-ink-3">{f.unit}</span>
                      </p>
                    </div>
                    <p className="mt-1 flex items-center gap-2 text-xs leading-5 text-ink-2">
                      {change > 0 ? <Badge tone="mint">+{change} / week</Badge> : <Badge>Keep</Badge>}
                      {f.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </CardBody>
        </Card>

        {/* Best times */}
        <Card>
          <CardHeader
            title="Best posting times"
            description="When your combined audience is most active"
            icon={<Clock className="size-4" />}
          />
          <CardBody>
            <BestTimesHeatmap />
            <div className="mt-5 grid grid-cols-1 gap-2 border-t border-line pt-5 sm:grid-cols-2">
              {BEST_TIMES_BY_PLATFORM.map((b) => (
                <div key={b.platform} className="flex items-start justify-between gap-2 rounded-lg px-1 py-1.5">
                  <PlatformTag id={b.platform} />
                  <span className="text-right text-xs leading-5 text-ink-2">{b.slots.join(" · ")}</span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Experiments */}
      <Card>
        <CardHeader
          title="Growth experiments"
          description="Small, measurable tests to find what moves the needle"
          icon={<FlaskConical className="size-4" />}
        />
        <CardBody className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {GROWTH_EXPERIMENTS.map((e) => (
            <div
              key={e.id}
              className="flex flex-col rounded-xl border border-line p-4 transition-colors hover:border-line-strong hover:bg-surface-2"
            >
              <div className="flex items-center justify-between">
                <PlatformTag id={e.platform} />
                <Badge tone={STATUS_TONE[e.status]}>{e.status}</Badge>
              </div>
              <p className="mt-3 text-sm font-medium text-ink">{e.title}</p>
              <p className="mt-1 flex-1 text-[13px] leading-6 text-ink-2">{e.hypothesis}</p>
              <div className="mt-4 space-y-2 border-t border-line pt-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-ink-3">
                    <Gauge className="size-3.5" /> {e.metric}
                  </span>
                  <span className="tabular-nums text-ink-2">{e.progress}%</span>
                </div>
                <Progress value={e.progress} className="h-1" label={`${e.title} progress`} />
                {e.result && <p className="text-xs font-medium text-mint">{e.result}</p>}
              </div>
            </div>
          ))}
        </CardBody>
      </Card>
    </div>
  );
}
