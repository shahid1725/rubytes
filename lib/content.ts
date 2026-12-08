import "server-only";
import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import type { WorkCategory } from "@/content/services";
import { readingTime } from "./reading-time";

const CONTENT_DIR = path.join(process.cwd(), "content");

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
      date: String(p.date).slice(0, 10),
      tags: p.tags ?? [],
      readingMinutes: readingTime(p.body),
    }))
    .sort((a, b) => b.date.localeCompare(a.date)),
);

export const getPost = cache((slug: string) => getAllPosts().find((p) => p.slug === slug));

export function getAllTags() {
  return [...new Set(getAllPosts().flatMap((p) => p.tags))].sort();
}
