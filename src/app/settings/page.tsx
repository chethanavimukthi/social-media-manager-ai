import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SettingsForm } from "@/components/settings/SettingsForm";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="animate-fade-up space-y-6">
      <PageHeader
        eyebrow="Settings"
        title="Settings"
        description="Manage your profile, preferences and how the AI Manager works for you."
        demo={false}
      />
      <SettingsForm />
    </div>
  );
}
