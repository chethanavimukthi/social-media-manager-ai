import {
  LayoutDashboard,
  ChartColumn,
  Lightbulb,
  Target,
  CalendarDays,
  Bot,
  Link2,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const NAV_MAIN: NavItem[] = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/analytics", label: "Analytics", icon: ChartColumn },
  { href: "/content", label: "Content Intelligence", icon: Lightbulb },
  { href: "/strategy", label: "AI Strategy", icon: Target },
  { href: "/calendar", label: "Content Calendar", icon: CalendarDays },
  { href: "/assistant", label: "AI Manager", icon: Bot },
];

export const NAV_SECONDARY: NavItem[] = [
  { href: "/accounts", label: "Connected Accounts", icon: Link2 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export const ALL_NAV = [...NAV_MAIN, ...NAV_SECONDARY];
