/**
 * DEMO DATA ONLY.
 * Everything in this file is invented sample data used to preview the UI.
 * No social accounts are connected and nothing here comes from a real platform API.
 */
import type { PlatformId } from "./platforms";

/* ---------- deterministic pseudo-random so SSR and client match ---------- */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const DEMO_TODAY = new Date("2026-12-01T09:00:00");

function dayLabel(d: Date) {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/* ---------------------------- Time series ---------------------------- */

export interface DailyPoint {
  date: string;
  views: number;
  engagementRate: number;
  followers: number; // cumulative total
  youtube: number;
  instagram: number;
  facebook: number;
  tiktok: number;
}

function buildSeries(days: number): DailyPoint[] {
  const rand = seeded(42);
  const out: DailyPoint[] = [];
  let followers = 118_400;
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(DEMO_TODAY);
    d.setDate(d.getDate() - i);
    const t = days - i;
    const weekly = Math.sin((t / 7) * Math.PI * 2) * 0.12 + 1;
    const trend = 1 + t / (days * 2.4);
    const youtube = Math.round(14_000 * trend * weekly * (0.85 + rand() * 0.3));
    const instagram = Math.round(11_500 * trend * weekly * (0.8 + rand() * 0.4));
    const facebook = Math.round(5_200 * (0.95 + t / (days * 8)) * (0.85 + rand() * 0.3));
    const tiktok = Math.round(9_800 * trend * trend * (0.7 + rand() * 0.6));
    const gained = Math.round(180 + t * 2.2 + rand() * 160);
    followers += gained;
    out.push({
      date: dayLabel(d),
      views: youtube + instagram + facebook + tiktok,
      engagementRate: +(4.1 + Math.sin(t / 5) * 0.5 + rand() * 0.7 + t / (days * 3)).toFixed(2),
      followers,
      youtube,
      instagram,
      facebook,
      tiktok,
    });
  }
  return out;
}

export const SERIES_90D = buildSeries(90);

export type RangeKey = "7d" | "30d" | "90d";
export const RANGE_OPTIONS: { key: RangeKey; label: string; days: number }[] = [
  { key: "7d", label: "7 days", days: 7 },
  { key: "30d", label: "30 days", days: 30 },
  { key: "90d", label: "90 days", days: 90 },
];

export function seriesFor(range: RangeKey): DailyPoint[] {
  const days = RANGE_OPTIONS.find((r) => r.key === range)?.days ?? 30;
  return SERIES_90D.slice(-days);
}

/** The equal-length window just before `range`, or null when the demo history is too short. */
export function previousSeriesFor(range: RangeKey): DailyPoint[] | null {
  const days = RANGE_OPTIONS.find((r) => r.key === range)?.days ?? 30;
  if (days * 2 > SERIES_90D.length) return null;
  return SERIES_90D.slice(-days * 2, -days);
}

/* ------------------------------ KPIs -------------------------------- */

export interface Kpi {
  id: string;
  label: string;
  value: string;
  delta: number;
  hint: string;
  spark: number[];
}

const last30 = SERIES_90D.slice(-30);
const prev30 = SERIES_90D.slice(-60, -30);
const sum = (arr: number[]) => arr.reduce((a, b) => a + b, 0);
const pct = (a: number, b: number) => ((a - b) / b) * 100;

const views30 = sum(last30.map((d) => d.views));
const viewsPrev = sum(prev30.map((d) => d.views));
const gained30 = last30[last30.length - 1].followers - prev30[prev30.length - 1].followers;
const gainedPrev = prev30[prev30.length - 1].followers - SERIES_90D[29].followers;
const er30 = sum(last30.map((d) => d.engagementRate)) / 30;
const erPrev = sum(prev30.map((d) => d.engagementRate)) / 30;

export const KPIS: Kpi[] = [
  {
    id: "views",
    label: "Total views",
    value: new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(views30),
    delta: +pct(views30, viewsPrev).toFixed(1),
    hint: "vs. previous 30 days",
    spark: last30.map((d) => d.views),
  },
  {
    id: "followers",
    label: "Followers gained",
    value: `+${new Intl.NumberFormat("en-US").format(gained30)}`,
    delta: +pct(gained30, gainedPrev).toFixed(1),
    hint: "vs. previous 30 days",
    spark: last30.map((d) => d.followers),
  },
  {
    id: "engagement",
    label: "Engagement rate",
    value: `${er30.toFixed(2)}%`,
    delta: +pct(er30, erPrev).toFixed(1),
    hint: "avg. across platforms",
    spark: last30.map((d) => d.engagementRate),
  },
  {
    id: "published",
    label: "Content published",
    value: "38",
    delta: 8.6,
    hint: "35 in previous 30 days",
    spark: [1, 2, 1, 1, 2, 1, 0, 2, 1, 1, 2, 1, 2, 0, 1, 2, 1, 1, 2, 1, 1, 2, 1, 0, 1, 2, 1, 2, 1, 1],
  },
];

/* ------------------------- Platform summaries ------------------------ */

export interface PlatformSummary {
  id: PlatformId;
  audience: number;
  audienceDelta: number;
  views30d: number;
  engagementRate: number;
  posts30d: number;
}

export const PLATFORM_SUMMARIES: PlatformSummary[] = [
  { id: "youtube", audience: 48_200, audienceDelta: 4.8, views30d: sum(last30.map((d) => d.youtube)), engagementRate: 5.1, posts30d: 8 },
  { id: "instagram", audience: 36_900, audienceDelta: 6.2, views30d: sum(last30.map((d) => d.instagram)), engagementRate: 4.7, posts30d: 14 },
  { id: "facebook", audience: 21_300, audienceDelta: 1.1, views30d: sum(last30.map((d) => d.facebook)), engagementRate: 2.3, posts30d: 6 },
  { id: "tiktok", audience: 29_700, audienceDelta: 11.4, views30d: sum(last30.map((d) => d.tiktok)), engagementRate: 6.8, posts30d: 10 },
];

/** Followers gained per platform per month — for the stacked growth chart. */
export const FOLLOWER_GROWTH_MONTHLY = [
  { month: "Jul", youtube: 1820, instagram: 1540, facebook: 420, tiktok: 1210 },
  { month: "Aug", youtube: 1960, instagram: 1710, facebook: 390, tiktok: 1690 },
  { month: "Sep", youtube: 2110, instagram: 1650, facebook: 450, tiktok: 2240 },
  { month: "Oct", youtube: 2280, instagram: 1980, facebook: 410, tiktok: 2710 },
  { month: "Nov", youtube: 2390, instagram: 2240, facebook: 470, tiktok: 3380 },
];

/* ------------------------------ Content ------------------------------ */

export type ContentFormat = "Video" | "Short" | "Reel" | "Carousel" | "Post" | "Story";

export interface ContentItem {
  id: string;
  title: string;
  platform: PlatformId;
  format: ContentFormat;
  category: string;
  publishedAt: string;
  views: number;
  engagementRate: number;
  /** Performance relative to the account's median for that format (1.0 = median). */
  vsMedian: number;
  note?: string;
}

export const CONTENT: ContentItem[] = [
  { id: "c1", title: "I tried 5 productivity systems for 30 days", platform: "youtube", format: "Video", category: "Experiments", publishedAt: "Nov 26", views: 184_200, engagementRate: 7.4, vsMedian: 3.1, note: "Retention held at 58% through the 6-minute mark." },
  { id: "c2", title: "3 desk setup mistakes (and fixes)", platform: "tiktok", format: "Short", category: "Tips", publishedAt: "Nov 28", views: 142_900, engagementRate: 9.2, vsMedian: 2.7, note: "Hook in the first 1.2s; 41% shares-to-likes ratio." },
  { id: "c3", title: "Before / after: minimal workspace", platform: "instagram", format: "Carousel", category: "Transformations", publishedAt: "Nov 24", views: 68_400, engagementRate: 8.1, vsMedian: 2.2, note: "Saved 3.4× more than average carousel." },
  { id: "c4", title: "Morning routine — no talking", platform: "instagram", format: "Reel", category: "Lifestyle", publishedAt: "Nov 27", views: 91_300, engagementRate: 6.2, vsMedian: 1.8 },
  { id: "c5", title: "Answering your workflow questions", platform: "youtube", format: "Video", category: "Q&A", publishedAt: "Nov 22", views: 31_800, engagementRate: 4.9, vsMedian: 0.9 },
  { id: "c6", title: "Weekly community roundup", platform: "facebook", format: "Post", category: "Community", publishedAt: "Nov 25", views: 6_200, engagementRate: 1.4, vsMedian: 0.42, note: "Posted at 6:10 AM — low audience overlap." },
  { id: "c7", title: "Gear haul (long form)", platform: "youtube", format: "Video", category: "Reviews", publishedAt: "Nov 19", views: 12_100, engagementRate: 2.1, vsMedian: 0.38, note: "Average view duration 1m 48s of 18m — intro too long." },
  { id: "c8", title: "Trending audio — generic", platform: "tiktok", format: "Short", category: "Trends", publishedAt: "Nov 21", views: 9_800, engagementRate: 2.6, vsMedian: 0.31, note: "Low completion; the topic didn't match your audience." },
  { id: "c9", title: "Quote graphic: focus", platform: "instagram", format: "Post", category: "Motivation", publishedAt: "Nov 20", views: 4_900, engagementRate: 1.8, vsMedian: 0.45 },
  { id: "c10", title: "Notion template walkthrough", platform: "youtube", format: "Video", category: "Tutorials", publishedAt: "Nov 15", views: 58_700, engagementRate: 5.6, vsMedian: 1.6 },
];

export const TOP_CONTENT = [...CONTENT].sort((a, b) => b.vsMedian - a.vsMedian).slice(0, 4);
export const UNDERPERFORMING_CONTENT = [...CONTENT].filter((c) => c.vsMedian < 0.5).sort((a, b) => a.vsMedian - b.vsMedian);
export const RECENT_CONTENT = CONTENT.slice(0, 5);

export const CATEGORY_INSIGHTS = [
  { category: "Experiments", posts: 4, avgEngagement: 7.1, share: 24 },
  { category: "Tips", posts: 9, avgEngagement: 6.4, share: 21 },
  { category: "Transformations", posts: 5, avgEngagement: 6.0, share: 15 },
  { category: "Tutorials", posts: 6, avgEngagement: 5.2, share: 14 },
  { category: "Lifestyle", posts: 7, avgEngagement: 4.6, share: 12 },
  { category: "Q&A", posts: 3, avgEngagement: 4.1, share: 7 },
  { category: "Trends", posts: 6, avgEngagement: 2.9, share: 5 },
  { category: "Motivation", posts: 4, avgEngagement: 1.9, share: 2 },
];

export const AI_PATTERNS = [
  { title: "Hooks under 2 seconds win", detail: "Shorts and Reels that state the payoff in the first 2s average 2.4× the completion rate of those that don't.", confidence: 86 },
  { title: "Numbers in titles lift CTR", detail: "Titles containing a specific number (\"5 systems\", \"30 days\") show 31% higher click-through on YouTube.", confidence: 78 },
  { title: "Carousels drive saves", detail: "Instagram carousels earn 3.1× more saves than single images — saves correlate strongly with follower gain.", confidence: 74 },
  { title: "Early-morning posts underperform", detail: "Posts published before 7 AM reach 45% fewer people in the first 3 hours across all platforms.", confidence: 69 },
];

export const CONTENT_OPPORTUNITIES = [
  { title: "Turn \"5 productivity systems\" into a series", platform: "youtube" as PlatformId, effort: "Medium", impact: "High", reason: "Top performer this month with 3.1× median views and strong comments asking for part 2." },
  { title: "Cut 3 Shorts from the long-form experiment", platform: "tiktok" as PlatformId, effort: "Low", impact: "High", reason: "Repurposing proven moments is the fastest path to reach on your fastest-growing platform." },
  { title: "Workspace transformation carousel series", platform: "instagram" as PlatformId, effort: "Low", impact: "Medium", reason: "Transformations get the highest save rate on Instagram." },
  { title: "Retire generic trending-audio posts", platform: "tiktok" as PlatformId, effort: "Low", impact: "Medium", reason: "Trend posts without a niche angle are your lowest-engagement category." },
];

/* ------------------------- AI recommendations ------------------------ */

export const AI_RECOMMENDATIONS = [
  { id: "r1", title: "Post a TikTok between 6–8 PM today", body: "Your TikTok audience is most active in this window and you haven't posted in 2 days.", impact: "High", platform: "tiktok" as PlatformId },
  { id: "r2", title: "Reply to the top comments on your latest video", body: "34 unanswered comments. Replying in the first 24h tends to lift ranking.", impact: "Medium", platform: "youtube" as PlatformId },
  { id: "r3", title: "Reuse the desk-setup hook on Instagram", body: "The same hook earned 2.7× median views on TikTok — test it as a Reel.", impact: "High", platform: "instagram" as PlatformId },
];

export const TODAY_ACTIONS = [
  { id: "a1", label: "Script Part 2 of the productivity experiment", time: "10:00 AM", done: true },
  { id: "a2", label: "Film 3 vertical cut-downs for Shorts / TikTok", time: "1:00 PM", done: false },
  { id: "a3", label: "Reply to top 15 YouTube comments", time: "4:30 PM", done: false },
  { id: "a4", label: "Publish desk-setup Reel", time: "6:30 PM", done: false },
  { id: "a5", label: "Review weekly analytics summary", time: "8:00 PM", done: false },
];

/* ----------------------------- Strategy ------------------------------ */

export const GROWTH_STRATEGY = {
  focus: "Grow short-form reach, convert it into long-form subscribers",
  summary:
    "Short-form (TikTok, Reels, Shorts) is driving most new audience growth, while YouTube long-form generates the deepest engagement. The plan for the next 30 days: use short-form for discovery, then point viewers to a recurring long-form series.",
  goals: [
    { label: "Reach 35K TikTok followers", current: 29_700, target: 35_000 },
    { label: "Reach 52K YouTube subscribers", current: 48_200, target: 52_000 },
    { label: "Average 5.5% engagement", current: 4.9, target: 5.5 },
  ],
  phase: "Week 1 of 4",
};

export const CONTENT_PILLARS = [
  { name: "Experiments", share: 35, description: "Personal 30-day tests and honest results.", examples: ["30-day challenges", "System comparisons"] },
  { name: "Practical tips", share: 30, description: "Fast, specific, saveable advice.", examples: ["Mistakes & fixes", "Quick setups"] },
  { name: "Transformations", share: 20, description: "Visual before/after stories.", examples: ["Workspace makeovers", "Routine overhauls"] },
  { name: "Community", share: 15, description: "Q&As and audience-led content.", examples: ["Comment replies", "Viewer setups"] },
];

export const POSTING_FREQUENCY = [
  { platform: "youtube" as PlatformId, current: 2, recommended: 2, unit: "videos / week", note: "Keep the cadence steady — consistency matters more than volume." },
  { platform: "instagram" as PlatformId, current: 3, recommended: 5, unit: "posts / week", note: "Add 2 carousels per week; they drive saves." },
  { platform: "facebook" as PlatformId, current: 2, recommended: 2, unit: "posts / week", note: "Cross-post your best YouTube video with a native caption." },
  { platform: "tiktok" as PlatformId, current: 3, recommended: 6, unit: "videos / week", note: "Biggest growth lever — repurpose long-form moments." },
];

/** Relative audience activity heatmap (0–100), rows = days, cols = time blocks. */
export const TIME_BLOCKS = ["6a", "9a", "12p", "3p", "6p", "9p"];
export const BEST_TIMES_HEATMAP: { day: string; values: number[] }[] = [
  { day: "Mon", values: [12, 34, 52, 48, 78, 66] },
  { day: "Tue", values: [14, 38, 55, 50, 84, 70] },
  { day: "Wed", values: [11, 36, 58, 52, 88, 72] },
  { day: "Thu", values: [15, 40, 60, 55, 92, 74] },
  { day: "Fri", values: [10, 30, 48, 46, 70, 80] },
  { day: "Sat", values: [8, 26, 62, 68, 74, 82] },
  { day: "Sun", values: [9, 28, 66, 70, 80, 76] },
];

export const BEST_TIMES_BY_PLATFORM = [
  { platform: "youtube" as PlatformId, slots: ["Thu 5–7 PM", "Sat 11 AM–1 PM"] },
  { platform: "instagram" as PlatformId, slots: ["Tue 6–8 PM", "Sun 12–2 PM"] },
  { platform: "facebook" as PlatformId, slots: ["Wed 12–1 PM", "Fri 3–4 PM"] },
  { platform: "tiktok" as PlatformId, slots: ["Daily 7–9 PM", "Sat 3–5 PM"] },
];

export type ExperimentStatus = "Running" | "Planned" | "Completed";
export const GROWTH_EXPERIMENTS: { id: string; title: string; hypothesis: string; status: ExperimentStatus; platform: PlatformId; metric: string; result?: string; progress: number }[] = [
  { id: "e1", title: "Face-in-first-frame hooks", hypothesis: "Showing a face in frame 1 increases 3-second hold rate.", status: "Running", platform: "tiktok", metric: "3s hold rate", progress: 60 },
  { id: "e2", title: "Series branding on thumbnails", hypothesis: "A consistent series badge increases returning-viewer CTR.", status: "Planned", platform: "youtube", metric: "Returning viewer CTR", progress: 0 },
  { id: "e3", title: "Carousel vs. Reel for tips", hypothesis: "Carousels generate more saves for list-style tips.", status: "Completed", platform: "instagram", metric: "Saves per reach", result: "Carousels won: +3.1× saves", progress: 100 },
];

/* ----------------------------- Calendar ------------------------------ */

export type PlanStatus = "Draft" | "Scheduled" | "Idea";
export interface PlannedPost {
  id: string;
  day: number; // 0 = Monday
  time: string;
  title: string;
  platform: PlatformId;
  format: ContentFormat;
  status: PlanStatus;
}

export const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const WEEK_DATES = ["Nov 30", "Dec 1", "Dec 2", "Dec 3", "Dec 4", "Dec 5", "Dec 6"];
export const TODAY_INDEX = 1;

export const PLANNED_POSTS: PlannedPost[] = [
  { id: "p1", day: 0, time: "6:30 PM", title: "Desk setup mistakes — Pt. 2", platform: "tiktok", format: "Short", status: "Scheduled" },
  { id: "p2", day: 1, time: "6:30 PM", title: "Desk-setup hook as a Reel", platform: "instagram", format: "Reel", status: "Scheduled" },
  { id: "p3", day: 1, time: "7:30 PM", title: "Cut-down #1 from experiment", platform: "tiktok", format: "Short", status: "Draft" },
  { id: "p4", day: 2, time: "12:00 PM", title: "Video cross-post + caption", platform: "facebook", format: "Post", status: "Draft" },
  { id: "p5", day: 3, time: "5:30 PM", title: "5 systems for 30 days — Part 2", platform: "youtube", format: "Video", status: "Draft" },
  { id: "p6", day: 3, time: "8:00 PM", title: "Cut-down #2 from experiment", platform: "tiktok", format: "Short", status: "Idea" },
  { id: "p7", day: 4, time: "3:00 PM", title: "Viewer setup spotlight", platform: "facebook", format: "Post", status: "Idea" },
  { id: "p8", day: 5, time: "12:00 PM", title: "Workspace makeover carousel", platform: "instagram", format: "Carousel", status: "Draft" },
  { id: "p9", day: 5, time: "4:00 PM", title: "Behind the scenes", platform: "tiktok", format: "Short", status: "Idea" },
  { id: "p10", day: 6, time: "1:00 PM", title: "Weekly Q&A Short", platform: "youtube", format: "Short", status: "Idea" },
];

export const RECOMMENDED_SLOTS: { day: number; time: string; platform: PlatformId }[] = [
  { day: 0, time: "7–9 PM", platform: "tiktok" },
  { day: 1, time: "6–8 PM", platform: "instagram" },
  { day: 2, time: "12–1 PM", platform: "facebook" },
  { day: 3, time: "5–7 PM", platform: "youtube" },
  { day: 4, time: "7–9 PM", platform: "tiktok" },
  { day: 5, time: "11 AM–1 PM", platform: "youtube" },
  { day: 6, time: "12–2 PM", platform: "instagram" },
];

/* ----------------------------- AI Manager ---------------------------- */

export const EXAMPLE_PROMPTS = [
  { title: "Weekly summary", prompt: "Summarize my performance this week and what changed." },
  { title: "Content ideas", prompt: "Give me 5 video ideas based on my top-performing content." },
  { title: "Fix underperformers", prompt: "Why did my last gear haul video underperform?" },
  { title: "Posting plan", prompt: "Build a posting schedule for next week across all platforms." },
];

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  time: string;
}

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m0",
    role: "assistant",
    time: "9:00 AM",
    content:
      "Hi Alex! I'm your AI social media manager. Once your accounts are connected I'll analyze performance, spot patterns and plan content with you.\n\nRight now I'm running in demo mode with sample data, so my answers are illustrative only.",
  },
];

/** Canned demo responses — there is no AI backend yet. */
export const DEMO_REPLY =
  "This is a demo response — the AI backend isn't connected yet.\n\nBased on the sample data: your short-form content on TikTok is growing fastest (+11.4% followers), while YouTube long-form drives the deepest engagement. A good next step would be cutting 3 vertical clips from your \"5 productivity systems\" video and publishing them between 7–9 PM this week.";
