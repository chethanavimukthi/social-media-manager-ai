export type PlatformId = "youtube" | "instagram" | "facebook" | "tiktok";

export interface Platform {
  id: PlatformId;
  name: string;
  /** Series color used for this platform in every chart (never reassigned). */
  color: string;
  /** Tailwind classes for tinted badges/backgrounds. */
  tint: string;
  audienceLabel: string;
  description: string;
  permissions: string[];
}

export const PLATFORMS: Record<PlatformId, Platform> = {
  youtube: {
    id: "youtube",
    name: "YouTube",
    color: "#F2555A",
    tint: "bg-youtube/12 text-youtube",
    audienceLabel: "Subscribers",
    description: "Video, Shorts and channel analytics.",
    permissions: ["Read channel analytics", "Read video metadata", "Read comments (optional)"],
  },
  instagram: {
    id: "instagram",
    name: "Instagram",
    color: "#A066E8",
    tint: "bg-instagram/12 text-instagram",
    audienceLabel: "Followers",
    description: "Reels, posts, stories and audience insights.",
    permissions: ["Read profile insights", "Read media insights", "Read basic profile info"],
  },
  facebook: {
    id: "facebook",
    name: "Facebook",
    color: "#5B8DEF",
    tint: "bg-facebook/12 text-facebook",
    audienceLabel: "Page followers",
    description: "Page posts, reach and engagement insights.",
    permissions: ["Read Page insights", "Read Page posts", "Read Page metadata"],
  },
  tiktok: {
    id: "tiktok",
    name: "TikTok",
    color: "#C27A22",
    tint: "bg-tiktok/12 text-tiktok",
    audienceLabel: "Followers",
    description: "Short-form video performance and trends.",
    permissions: ["Read video list", "Read video insights", "Read basic profile info"],
  },
};

/** Fixed display order: identity colors follow the platform, never rank. */
export const PLATFORM_ORDER: PlatformId[] = ["youtube", "instagram", "facebook", "tiktok"];
