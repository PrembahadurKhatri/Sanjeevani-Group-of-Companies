import type { MetadataRoute } from "next";
import { siteOrigin, sectionDescriptions } from "@/lib/site";
import { businesses } from "@/data/businesses";
import { getCompanySlug } from "@/data/companyProfiles";
import { allLeaders } from "@/data/leaders";
import { careerAreas } from "@/data/careers";

// Lists every public page for search engines (vacancy pages come and go, so
// search engines reach them through the career area pages).
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${siteOrigin}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  const legal = new Set(["privacy-policy", "terms-of-use", "accessibility", "sitemap"]);
  return [
    page("/", 1, "weekly"),
    ...Object.keys(sectionDescriptions).map((s) =>
      page(`/${s}`, legal.has(s) ? 0.3 : ["businesses", "careers", "about-us", "newsroom"].includes(s) ? 0.9 : 0.7, s === "careers" || s === "newsroom" ? "daily" : legal.has(s) ? "yearly" : "monthly"),
    ),
    ...businesses.map((b) => page(`/businesses/${getCompanySlug(b.name)}`, 0.8)),
    ...careerAreas.map((a) => page(`/careers/${a.slug}`, 0.7, "daily")),
    ...["news", "events", "press-releases", "notices"].map((k) => page(`/newsroom/${k}`, 0.6, "weekly")),
    ...allLeaders.filter((l) => l.slug !== "chairman").map((l) => page(`/leadership/${l.slug}`, 0.5)),
  ];
}
