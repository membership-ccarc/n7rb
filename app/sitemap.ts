import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site-data";
import { getLatestNewsDate } from "@/lib/news";

// `updated` tells search and AI crawlers when a page last changed meaningfully.
// Bump it (YYYY-MM-DD) when you change a page's content.
const routes = [
  { path: "", updated: "2026-12-07" },
  { path: "/about", updated: "2026-12-08" },
  { path: "/about/n7rb-bio", updated: "2026-08-19" },
  { path: "/ares", updated: "2026-12-03" },
  { path: "/ares/ares-training", updated: "2026-07-21" },
  { path: "/ares/field-operations-guides", updated: "2026-07-21" },
  { path: "/classes", updated: "2026-11-05" },
  { path: "/dues", updated: "2026-12-09" },
  { path: "/get-licensed", updated: "2026-11-05" },
  { path: "/join-contact", updated: "2026-12-09" },
  { path: "/join-contact/membership-application", updated: "2026-10-08" },
  { path: "/meetings-nets", updated: "2026-10-26" },
  // Updates itself from the newest post in content/news.
  { path: "/news", updated: getLatestNewsDate() ?? "2026-12-07" },
  { path: "/newsletter", updated: "2026-11-29" },
  { path: "/privacy", updated: "2026-08-12" },
  { path: "/testing", updated: "2026-10-23" },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, updated }) => ({
    url: `${SITE.url}${path}`,
    lastModified: updated,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
