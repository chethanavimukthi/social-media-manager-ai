import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, CalendarDays, Lightbulb, Target, ShieldCheck } from "lucide-react";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { ChatInterface } from "@/components/assistant/ChatInterface";
import { PLATFORMS, PLATFORM_ORDER } from "@/lib/platforms";

export const metadata: Metadata = { title: "AI Manager" };

const CAPABILITIES = [
  { icon: BarChart3, label: "Explain performance changes" },
  { icon: Lightbulb, label: "Generate content ideas" },
  { icon: Target, label: "Refine your growth strategy" },
  { icon: CalendarDays, label: "Plan your posting schedule" },
];

export default function AssistantPage() {
  return (
    <div className="animate-fade-up grid grid-cols-1 gap-6 xl:grid-cols-[1fr_300px]">
      <ChatInterface />

      <aside className="hidden space-y-6 xl:block">
        <Card>
          <CardHeader title="What I can help with" />
          <CardBody className="space-y-1">
            {CAPABILITIES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 rounded-lg px-2 py-2 text-[13px] text-ink-2">
                <Icon className="size-4 text-ink-3" />
                {label}
              </div>
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Data sources" description="What the assistant can see" />
          <CardBody className="space-y-2.5">
            {PLATFORM_ORDER.map((id) => (
              <div key={id} className="flex items-center justify-between">
                <span className="flex items-center gap-2.5 text-[13px] text-ink">
                  <PlatformIcon id={id} size="sm" />
                  {PLATFORMS[id].name}
                </span>
                <span className="text-[11px] text-ink-3">Not connected</span>
              </div>
            ))}
            <Link
              href="/accounts"
              className="mt-2 inline-flex text-xs font-medium text-mint underline-offset-4 hover:underline"
            >
              Connect accounts →
            </Link>
          </CardBody>
        </Card>
        <div className="flex gap-2.5 rounded-xl border border-line p-4 text-xs leading-5 text-ink-3">
          <ShieldCheck className="size-4 shrink-0 text-ink-2" />
          The assistant will only read analytics you explicitly grant. It never posts without your approval.
        </div>
      </aside>
    </div>
  );
}
