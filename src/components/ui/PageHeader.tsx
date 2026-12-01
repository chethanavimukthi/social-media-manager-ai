import type { ReactNode } from "react";
import { DemoBadge } from "./Badge";

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  demo?: boolean;
  eyebrow?: string;
}

export function PageHeader({ title, description, actions, demo = true, eyebrow }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <div className="mb-2 flex items-center gap-2">
          {eyebrow && <span className="text-xs font-medium uppercase tracking-[0.14em] text-ink-3">{eyebrow}</span>}
          {demo && <DemoBadge />}
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-sm leading-6 text-ink-2">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
