import type { NextConfig } from "next";

// Full-stack configuration for Vercel (server rendering + API routes).
//
// The static, demo-only GitHub Pages build lives on the `github-pages` branch, which keeps its own
// `output: "export"` config. Static export can't run API routes, cookies or proxy.ts, so `main`
// no longer uses it.
const nextConfig: NextConfig = {};

export default nextConfig;
