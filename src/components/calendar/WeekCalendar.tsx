"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, Plus, Sparkles } from "lucide-react";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { Badge } from "@/components/ui/Badge";
import { PLATFORMS, PLATFORM_ORDER, type PlatformId } from "@/lib/platforms";
import {
  PLANNED_POSTS,
  RECOMMENDED_SLOTS,
  TODAY_INDEX,
  WEEK_DATES,
  WEEK_DAYS,
  type PlanStatus,
  type PlannedPost,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const STATUS_TONE: Record<PlanStatus, "mint" | "neutral" | "outline"> = {
  Scheduled: "mint",
  Draft: "neutral",
  Idea: "outline",
};

function PostCard({ post }: { post: PlannedPost }) {
  return (
    <div
      className="group cursor-pointer rounded-xl border border-line bg-surface-2 p-3 transition-all duration-200 hover:-translate-y-px hover:border-line-strong hover:bg-surface-3"
      style={{ boxShadow: `inset 2px 0 0 ${PLATFORMS[post.platform].color}` }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[11px] tabular-nums text-ink-3">
          <Clock className="size-3" /> {post.time}
        </span>
        <PlatformIcon id={post.platform} size="sm" />
      </div>
      <p className="mt-2 text-[13px] font-medium leading-5 text-ink">{post.title}</p>
      <div className="mt-2 flex items-center gap-1.5">
        <Badge tone={STATUS_TONE[post.status]}>{post.status}</Badge>
        <span className="text-[11px] text-ink-3">{post.format}</span>
      </div>
    </div>
  );
}

function SuggestedSlot({ time, platform }: { time: string; platform: PlatformId }) {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-2 rounded-xl border border-dashed border-mint/25 bg-mint/[0.03] px-3 py-2.5 text-left transition-colors hover:border-mint/50 hover:bg-mint/[0.07]"
    >
      <Sparkles className="size-3.5 shrink-0 text-mint" />
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-medium tabular-nums text-mint">{time}</span>
        <span className="block truncate text-[11px] text-ink-3">Best for {PLATFORMS[platform].name}</span>
      </span>
      <Plus className="size-3.5 shrink-0 text-ink-3" />
    </button>
  );
}

export function WeekCalendar() {
  const [active, setActive] = useState<Set<PlatformId>>(new Set(PLATFORM_ORDER));
  const [showSuggestions, setShowSuggestions] = useState(true);

  const toggle = (id: PlatformId) =>
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const posts = PLANNED_POSTS.filter((p) => active.has(p.platform));

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled
            title="Only the demo week is available"
            className="flex size-8 items-center justify-center rounded-lg border border-line text-ink-3 disabled:opacity-40"
            aria-label="Previous week"
          >
            <ChevronLeft className="size-4" />
          </button>
          <p className="min-w-40 text-center text-sm font-medium text-ink">
            {WEEK_DATES[0]} – {WEEK_DATES[6]}, 2026
          </p>
          <button
            type="button"
            disabled
            title="Only the demo week is available"
            className="flex size-8 items-center justify-center rounded-lg border border-line text-ink-3 disabled:opacity-40"
            aria-label="Next week"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PLATFORM_ORDER.map((id) => {
            const on = active.has(id);
            return (
              <button
                key={id}
                type="button"
                onClick={() => toggle(id)}
                aria-pressed={on}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors",
                  on ? "border-line-strong bg-surface-3 text-ink" : "border-line text-ink-3 hover:text-ink-2",
                )}
              >
                <span
                  className="size-2 rounded-full transition-opacity"
                  style={{ backgroundColor: PLATFORMS[id].color, opacity: on ? 1 : 0.3 }}
                />
                {PLATFORMS[id].name}
              </button>
            );
          })}
          <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
          <button
            type="button"
            onClick={() => setShowSuggestions((s) => !s)}
            aria-pressed={showSuggestions}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors",
              showSuggestions ? "border-mint/40 bg-mint-soft text-mint" : "border-line text-ink-3 hover:text-ink-2",
            )}
          >
            <Sparkles className="size-3.5" /> Best times
          </button>
        </div>
      </div>

      {/* Grid: 7 columns on desktop, stacked days on mobile */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-7">
        {WEEK_DAYS.map((day, i) => {
          const dayPosts = posts.filter((p) => p.day === i);
          const slots = RECOMMENDED_SLOTS.filter((s) => s.day === i && active.has(s.platform));
          const isToday = i === TODAY_INDEX;
          return (
            <section
              key={day}
              aria-label={`${day} ${WEEK_DATES[i]}`}
              className={cn(
                "flex min-h-40 flex-col rounded-2xl border bg-surface p-2.5 xl:min-h-[440px]",
                isToday ? "border-mint/30" : "border-line",
              )}
            >
              <header className="mb-2.5 flex items-center justify-between px-1 pt-0.5">
                <div className="flex items-baseline gap-2">
                  <span className={cn("text-xs font-medium uppercase tracking-wider", isToday ? "text-mint" : "text-ink-3")}>
                    {day}
                  </span>
                  <span className="text-sm font-semibold text-ink">{WEEK_DATES[i].split(" ")[1]}</span>
                </div>
                {isToday && <Badge tone="mint">Today</Badge>}
              </header>
              <div className="flex flex-1 flex-col gap-2">
                {dayPosts.map((p) => (
                  <PostCard key={p.id} post={p} />
                ))}
                {showSuggestions && slots.map((s) => <SuggestedSlot key={`${s.day}-${s.platform}`} {...s} />)}
                {dayPosts.length === 0 && (!showSuggestions || slots.length === 0) && (
                  <button
                    type="button"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-dashed border-line py-6 text-xs text-ink-3 transition-colors hover:border-line-strong hover:text-ink-2"
                  >
                    <Plus className="size-3.5" /> Add content
                  </button>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
