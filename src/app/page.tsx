import Link from "next/link";
import { ArrowRight, ListChecks, Sparkles, Plus } from "lucide-react";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { DemoBadge } from "@/components/ui/Badge";
import { Greeting } from "@/components/dashboard/Greeting";
import { StatCard } from "@/components/dashboard/StatCard";
import { PlatformCard } from "@/components/dashboard/PlatformCard";
import { PerformanceCard } from "@/components/dashboard/PerformanceCard";
import { ContentRow } from "@/components/dashboard/ContentRow";
import { RecommendationCard } from "@/components/dashboard/RecommendationCard";
import { ActionList } from "@/components/dashboard/ActionList";
import {
  AI_RECOMMENDATIONS,
  KPIS,
  PLATFORM_SUMMARIES,
  RECENT_CONTENT,
} from "@/lib/mock-data";

export default function OverviewPage() {
  return (
    <div className="animate-fade-up space-y-6">
      {/* Greeting */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Greeting name="Alex" />
          <p className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-ink-2">
            Here&apos;s a preview of how your channels are performing.
            <DemoBadge />
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/assistant"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-line-strong bg-surface-2 px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-3"
          >
            <Sparkles className="size-4 text-mint" />
            Ask AI Manager
          </Link>
          <Link
            href="/calendar"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-mint px-4 text-sm font-medium text-[#06130c] transition-colors hover:bg-mint-strong"
          >
            <Plus className="size-4" />
            Plan content
          </Link>
        </div>
      </div>

      {/* Platforms */}
      <section aria-labelledby="platforms-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="platforms-heading" className="text-sm font-medium text-ink-2">
            Platforms
          </h2>
          <Link href="/accounts" className="text-xs font-medium text-ink-3 transition-colors hover:text-mint">
            Manage connections →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PLATFORM_SUMMARIES.map((s) => (
            <PlatformCard key={s.id} summary={s} />
          ))}
        </div>
      </section>

      {/* KPIs */}
      <section aria-label="Key metrics, last 30 days" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((k) => (
          <StatCard key={k.id} kpi={k} />
        ))}
      </section>

      {/* Chart + recommendations */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <PerformanceCard />
        </div>
        <Card className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-mint/10 blur-3xl" aria-hidden />
          <CardHeader
            title="AI daily recommendations"
            description="Generated from demo data"
            icon={<Sparkles className="size-4 text-mint" />}
          />
          <CardBody className="space-y-3">
            {AI_RECOMMENDATIONS.map((r, i) => (
              <RecommendationCard key={r.id} index={i + 1} {...r} />
            ))}
          </CardBody>
        </Card>
      </div>

      {/* Recent content + actions */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title="Recent content performance"
            description="Compared to your median for each format"
            action={
              <Link
                href="/content"
                className="inline-flex items-center gap-1 text-xs font-medium text-ink-3 transition-colors hover:text-mint"
              >
                View all <ArrowRight className="size-3.5" />
              </Link>
            }
          />
          <CardBody className="-mx-3 pt-2">
            {RECENT_CONTENT.map((c) => (
              <ContentRow key={c.id} item={c} />
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHeader
            title="Today's actions"
            description="Suggested plan for today"
            icon={<ListChecks className="size-4" />}
          />
          <CardBody>
            <ActionList />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
