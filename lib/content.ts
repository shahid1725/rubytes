import "server-only";
import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import type { WorkCategory } from "@/content/services";
import { readingTime } from "./reading-time";

const CONTENT_DIR = path.join(process.cwd(), "content");

/** Front-matter dates may be strings or YAML dates; normalise to "YYYY-MM-DD". */
function isoDate(v: unknown) {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v ?? "").slice(0, 10);
}

export type ImageRef = { src: string; alt: string; width?: number; height?: number };

export interface WorkFrontmatter {
  title: string;
  client: string;
  industry: string;
  category: WorkCategory;
  /** Service slugs from content/services.ts */
  services: string[];
  /** One-line result shown on cards. */
  result: string;
  summary: string;
  cover: ImageRef;
  gallery?: ImageRef[];
  challenge: string;
  solution: string;
  results: string[];
  year?: string;
  featured?: boolean;
  order?: number;
  /** Marks placeholder content. Remove (or set false) for real case studies. */
  sample?: boolean;
  /** Self-initiated concept (no client). Shows a "Concept" tag and concept wording. */
  concept?: boolean;
  /** Work in progress, e.g. "In development". Shows as a tag and uses progress wording. */
  stage?: string;
  /** Optional live link, e.g. the product itself. Shows a "Visit" button on the case study. */
  url?: string;
  /** Label for the live-link button. Defaults to "Visit the live site". */
  urlLabel?: string;
}

export interface WorkEntry extends WorkFrontmatter {
  slug: string;
  body: string;
}

export interface PostFrontmatter {
  title: string;
  date: string;
  excerpt: string;
  cover: ImageRef;
  tags: string[];
  author?: string;
  updated?: string;
  sample?: boolean;
}

export interface PostEntry extends PostFrontmatter {
  slug: string;
  body: string;
  readingMinutes: number;
}

function readCollection<T>(dir: string): (T & { slug: string; body: string })[] {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(full, file), "utf8");
      const { data, content } = matter(raw);
      return { ...(data as T), slug: file.replace(/\.mdx$/, ""), body: content };
    });
}

export const getAllWork = cache((): WorkEntry[] =>
  readCollection<WorkFrontmatter>("work").sort(
    (a, b) => (a.order ?? 999) - (b.order ?? 999) || a.title.localeCompare(b.title),
  ),
);

export const getWork = cache((slug: string) => getAllWork().find((w) => w.slug === slug));

export function getFeaturedWork(limit = 3) {
  const all = getAllWork();
  const featured = all.filter((w) => w.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

export function getWorkForService(serviceSlug: string, limit = 3) {
  return getAllWork()
    .filter((w) => w.services.includes(serviceSlug))
    .slice(0, limit);
}

export const getAllPosts = cache((): PostEntry[] =>
  readCollection<PostFrontmatter>("blog")
    .map((p) => ({
      ...p,
      date: isoDate(p.date),
      updated: p.updated ? isoDate(p.updated) : undefined,
      tags: p.tags ?? [],
      readingMinutes: readingTime(p.body),
    }))
    .sort((a, b) => b.date.localeCompare(a.date)),
);

export const getPost = cache((slug: string) => getAllPosts().find((p) => p.slug === slug));

export function getAllTags() {
  return [...new Set(getAllPosts().flatMap((p) => p.tags))].sort();
}

export function getLegalDoc(name: "privacy" | "terms") {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, "legal", `${name}.mdx`), "utf8");
  const { data, content } = matter(raw);
  return { title: String(data.title), updated: isoDate(data.updated), body: content };
}
