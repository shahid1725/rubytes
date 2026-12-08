import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { getAllPosts, getAllWork } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["/", "/services", "/work", "/about", "/blog", "/contact", "/privacy", "/terms"].map(
    (path) => ({
      url: absoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path === "/privacy" || path === "/terms" ? 0.3 : 0.8,
    }),
  );

  const servicePages = services.map((s) => ({
    url: absoluteUrl(`/services/${s.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // Sample content is excluded until replaced with real entries.
  const workPages = getAllWork()
    .filter((w) => !w.sample)
    .map((w) => ({ url: absoluteUrl(`/work/${w.slug}`), changeFrequency: "yearly" as const, priority: 0.7 }));

  const postPages = getAllPosts()
    .filter((p) => !p.sample)
    .map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.updated ?? p.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    }));

  return [...staticPages, ...servicePages, ...workPages, ...postPages];
}
