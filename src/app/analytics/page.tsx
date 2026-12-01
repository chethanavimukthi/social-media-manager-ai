import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { AnalyticsView } from "@/components/analytics/AnalyticsView";

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  return (
    <div className="animate-fade-up space-y-6">
      <PageHeader
        eyebrow="Analytics"
        title="Performance analytics"
        description="Views, engagement and audience growth across every platform, in one place."
      />
      <AnalyticsView />
    </div>
  );
}
