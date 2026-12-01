"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";
import { SegmentedControl } from "@/components/ui/SegmentedControl";

function Section({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <Card className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-3">
      <div>
        <h2 className="text-[15px] font-semibold tracking-tight text-ink">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-ink-3">{description}</p>
      </div>
      <div className="space-y-5 lg:col-span-2">{children}</div>
    </Card>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-medium text-ink-2">
        {label}
      </label>
      {children}
    </div>
  );
}

function ToggleRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-6">
      <div>
        <p className="text-sm font-medium text-ink">{title}</p>
        <p className="mt-0.5 text-xs leading-5 text-ink-3">{description}</p>
      </div>
      <Toggle checked={checked} onChange={onChange} label={title} />
    </div>
  );
}

const inputClass =
  "h-10 w-full rounded-xl border border-line bg-surface-2 px-3.5 text-sm text-ink outline-none transition-colors placeholder:text-ink-3 hover:border-line-strong focus:border-mint/50";

export function SettingsForm() {
  const [name, setName] = useState("Alex Carter");
  const [email, setEmail] = useState("alex@example.com");
  const [timezone, setTimezone] = useState("UTC");
  const [weekStart, setWeekStart] = useState<"mon" | "sun">("mon");
  const [tone, setTone] = useState<"concise" | "balanced" | "detailed">("balanced");
  const [notif, setNotif] = useState({ daily: true, weekly: true, spikes: false });
  const [aiSuggestions, setAiSuggestions] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!saved) return;
    const t = setTimeout(() => setSaved(false), 2500);
    return () => clearTimeout(t);
  }, [saved]);

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(true);
      }}
    >
      <Section title="Profile" description="How you appear in the workspace.">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Display name" htmlFor="name">
            <input id="name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label="Email" htmlFor="email">
            <input id="email" type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
        </div>
      </Section>

      <Section title="Preferences" description="Regional and calendar settings.">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Timezone" htmlFor="tz">
            <select id="tz" className={inputClass} value={timezone} onChange={(e) => setTimezone(e.target.value)}>
              <option value="UTC">UTC</option>
              <option value="America/New_York">Eastern Time (US)</option>
              <option value="America/Los_Angeles">Pacific Time (US)</option>
              <option value="Europe/London">London</option>
              <option value="Asia/Colombo">Colombo</option>
              <option value="Asia/Singapore">Singapore</option>
            </select>
          </Field>
          <div>
            <p className="mb-1.5 text-[13px] font-medium text-ink-2">Week starts on</p>
            <SegmentedControl
              options={[
                { key: "mon", label: "Monday" },
                { key: "sun", label: "Sunday" },
              ]}
              value={weekStart}
              onChange={setWeekStart}
              ariaLabel="Week starts on"
            />
          </div>
        </div>
      </Section>

      <Section title="AI Manager" description="Control how the assistant writes and when it makes suggestions.">
        <div>
          <p className="mb-1.5 text-[13px] font-medium text-ink-2">Response style</p>
          <SegmentedControl
            options={[
              { key: "concise", label: "Concise" },
              { key: "balanced", label: "Balanced" },
              { key: "detailed", label: "Detailed" },
            ]}
            value={tone}
            onChange={setTone}
            ariaLabel="Response style"
          />
        </div>
        <ToggleRow
          title="Proactive suggestions"
          description="Show AI recommendations on the Overview page each day."
          checked={aiSuggestions}
          onChange={setAiSuggestions}
        />
      </Section>

      <Section title="Notifications" description="Choose what you'd like to hear about. Email delivery isn't set up yet.">
        <ToggleRow
          title="Daily briefing"
          description="A morning summary of yesterday's performance and today's actions."
          checked={notif.daily}
          onChange={(v) => setNotif((n) => ({ ...n, daily: v }))}
        />
        <ToggleRow
          title="Weekly report"
          description="A deeper look at trends, top content and strategy progress."
          checked={notif.weekly}
          onChange={(v) => setNotif((n) => ({ ...n, weekly: v }))}
        />
        <ToggleRow
          title="Performance spikes"
          description="Get notified when a post performs far above or below normal."
          checked={notif.spikes}
          onChange={(v) => setNotif((n) => ({ ...n, spikes: v }))}
        />
      </Section>

      <div className="sticky bottom-4 flex items-center justify-end gap-3">
        <span
          className={`flex items-center gap-1.5 text-xs text-ink-2 transition-opacity duration-300 ${saved ? "opacity-100" : "opacity-0"}`}
          role="status"
        >
          <Check className="size-3.5 text-mint" /> Saved for this session only (no backend yet)
        </span>
        <Button type="submit" variant="primary">
          Save changes
        </Button>
      </div>
    </form>
  );
}
