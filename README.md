# Social Media Manager AI

> **This is the `github-pages` branch: a frozen, demo-only static build** that is published to GitHub Pages.
> Active development happens on `main`, which deploys to Vercel. Do not merge `main` into this branch:
> the full-stack app cannot be statically exported.

AI-powered personal social media manager and analytics assistant.

> **Status: frontend prototype.** All data is mock/demo data (`src/lib/mock-data.ts`).
> No social accounts are connected, there is no OAuth and no backend yet.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Lucide icons · Recharts · Geist font

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # type-check
```

## Deployment (GitHub Pages)

The site is a static export (`output: "export"` → `out/`) deployed by
`.github/workflows/deploy-pages.yml` on every push to `main`.

GitHub Pages serves it under `/social-media-manager-ai/`. That base path is applied **only** when
`GITHUB_PAGES=true` (set by the workflow), so `npm run dev` and a plain `npm run build` still serve from `/`.
To preview the Pages build locally: `GITHUB_PAGES=true npm run build`, then serve `out/` under `/social-media-manager-ai/`.

## Pages

| Route         | Page                                                                 |
|---------------|----------------------------------------------------------------------|
| `/`           | Overview dashboard: platforms, KPIs, performance, AI recs, actions    |
| `/analytics`  | Trends, follower growth, platform comparison, date range selector    |
| `/content`    | Content intelligence: top / underperforming, categories, patterns    |
| `/strategy`   | AI strategy: goals, pillars, posting frequency, best times, experiments |
| `/calendar`   | Weekly content calendar with recommended posting windows             |
| `/assistant`  | AI Manager chat (canned demo replies)                                |
| `/accounts`   | Connected accounts (connection not implemented yet)                  |
| `/settings`   | Basic app settings (session-only)                                    |

## Structure

```
src/
  app/                 routes (one folder per page)
  components/
    layout/            AppShell, Sidebar (responsive, mobile drawer)
    ui/                Card, Button, Badge/DemoBadge, PlatformIcon, SegmentedControl, Toggle, Progress, Delta
    charts/            Recharts wrappers (area trend, platform lines, stacked growth, bars, sparkline)
    dashboard/ analytics/ strategy/ calendar/ assistant/ accounts/ settings/
  lib/
    mock-data.ts       all demo data — replace with API calls later
    platforms.ts       platform metadata + fixed chart colors
    nav.ts             sidebar navigation
```

Platform chart colors (YouTube `#F2555A`, Instagram `#A066E8`, Facebook `#5B8DEF`, TikTok `#C27A22`)
were validated for color-vision-deficiency separation and contrast on the dark surface.
