import type { Metadata } from "next";
import { Brain, Compass, TrendingDown, TrendingUp, Layers } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { PlatformTag } from "@/components/ui/PlatformIcon";
import { Progress } from "@/components/ui/Progress";
import { ContentRow } from "@/components/dashboard/ContentRow";
import { HorizontalBarChart } from "@/components/charts/HorizontalBarChart";
import {
  AI_PATTERNS,
  CATEGORY_INSIGHTS,
  CONTENT_OPPORTUNITIES,
  TOP_CONTENT,
  UNDERPERFORMING_CONTENT,
} from "@/lib/mock-data";

export const metadata: Metadata = { title: "Content Intelligence" };

export default function ContentPage() {
  return (
    <div className="animate-fade-up space-y-6">
      <PageHeader
        eyebrow="Content Intelligence"
        title="What's working — and why"
        description="Your content ranked against your own baseline, with patterns the AI found across every post."
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader
            title="Top-performing content"
            description="Highest performance vs. your format median"
            icon={<TrendingUp className="size-4 text-positive" />}
          />
          <CardBody className="-mx-3 pt-2">
            {TOP_CONTENT.map((c) => (
              <ContentRow key={c.id} item={c} showNote />
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHeader
            title="Underperforming content"
            description="Below half your format median, with likely causes"
            icon={<TrendingDown className="size-4 text-negative" />}
          />
          <CardBody className="-mx-3 pt-2">
            {UNDERPERFORMING_CONTENT.map((c) => (
              <ContentRow key={c.id} item={c} showNote />
            ))}
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <CardHeader
            title="Content category insights"
            description="Average engagement rate by category"
            icon={<Layers className="size-4" />}
          />
          <CardBody>
            <HorizontalBarChart
              data={CATEGORY_INSIGHTS.map((c) => ({ label: c.category, value: c.avgEngagement }))}
              name="Avg. engagement"
              unit="%"
            />
          </CardBody>
        </Card>
        <Card className="xl:col-span-2">
          <CardHeader title="Share of total views" description="Where your reach comes from" />
          <CardBody className="space-y-4">
            {CATEGORY_INSIGHTS.slice(0, 6).map((c) => (
              <div key={c.category}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="text-ink-2">
                    {c.category} <span className="text-ink-3">· {c.posts} posts</span>
                  </span>
                  <span className="font-medium tabular-nums text-ink">{c.share}%</span>
                </div>
                <Progress value={c.share * 3} label={`${c.category} share of views`} />
              </div>
            ))}
            <p className="pt-1 text-[11px] text-ink-3">Bars scaled to the largest category.</p>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="AI-detected patterns"
          description="Recurring signals found across your content library"
          icon={<Brain className="size-4 text-mint" />}
        />
        <CardBody className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {AI_PATTERNS.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-line bg-surface-2/50 p-4 transition-colors hover:border-line-strong"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-ink">{p.title}</p>
                <span className="shrink-0 text-[11px] tabular-nums text-ink-3">{p.confidence}% confidence</span>
              </div>
              <p className="mt-1.5 text-[13px] leading-6 text-ink-2">{p.detail}</p>
              <Progress value={p.confidence} className="mt-3 h-1" label="Confidence" />
            </div>
          ))}
        </CardBody>
      </Card>

      <Card>
        <CardHeader
          title="Content opportunities"
          description="Ideas ranked by expected impact vs. effort"
          icon={<Compass className="size-4" />}
        />
        <CardBody className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {CONTENT_OPPORTUNITIES.map((o) => (
            <div
              key={o.title}
              className="group flex flex-col rounded-xl border border-line p-4 transition-all duration-200 hover:border-mint/30 hover:bg-surface-2"
            >
              <div className="flex flex-wrap items-center gap-2">
                <PlatformTag id={o.platform} />
                <Badge tone={o.impact === "High" ? "mint" : "neutral"}>{o.impact} impact</Badge>
                <Badge tone="outline">{o.effort} effort</Badge>
              </div>
              <p className="mt-3 text-sm font-medium text-ink">{o.title}</p>
              <p className="mt-1 text-[13px] leading-6 text-ink-2">{o.reason}</p>
            </div>
          ))}
        </CardBody>
      </Card>
    </div>
  );
}
