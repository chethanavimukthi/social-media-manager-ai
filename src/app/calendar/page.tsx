import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { WeekCalendar } from "@/components/calendar/WeekCalendar";

export const metadata: Metadata = { title: "Content Calendar" };

export default function CalendarPage() {
  return (
    <div className="animate-fade-up space-y-6">
      <PageHeader
        eyebrow="Content Calendar"
        title="This week's plan"
        description="Planned content alongside the AI's recommended posting windows. Publishing isn't connected yet, so nothing here posts automatically."
        actions={
          <Button variant="primary" disabled title="Available once accounts are connected">
            <Plus className="size-4" /> New post
          </Button>
        }
      />
      <WeekCalendar />
    </div>
  );
}
