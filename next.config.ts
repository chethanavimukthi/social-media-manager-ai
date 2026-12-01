import type { NextConfig } from "next";

// GitHub Pages serves this project at https://<user>.github.io/social-media-manager-ai/,
// so production Pages builds need a base path. The deploy workflow sets GITHUB_PAGES=true;
// local `npm run dev` / `npm run build` leave it unset and serve from the root as usual.
const repoName = "social-media-manager-ai";
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  // Emit a fully static site into ./out (no Node server needed).
  output: "export",
  // Emit /analytics/index.html instead of /analytics.html so GitHub Pages
  // resolves /social-media-manager-ai/analytics/ without a server rewrite.
  trailingSlash: true,
  basePath,
  assetPrefix: isGitHubPages ? `${basePath}/` : undefined,
  // The default image optimizer needs a server; keeps any future <Image> usage export-safe.
  images: { unoptimized: true },
};

export default nextConfig;
