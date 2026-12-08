"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/cn";

export type PostCard = {
  slug: string;
  title: string;
  excerpt: string;
  dateLabel: string;
  date: string;
  readingMinutes: number;
  tags: string[];
  cover: { src: string; alt: string };
  sample?: boolean;
};

/** Blog listing with tag filter (buttons with aria-pressed). */
export function BlogList({ posts, tags }: { posts: PostCard[]; tags: string[] }) {
  const [tag, setTag] = useState<string | null>(null);
  const visible = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;

  return (
    <>
      {tags.length > 0 && (
        <div
          role="group"
          aria-label="Filter posts by tag"
          className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0"
        >
          <ul className="flex w-max gap-2">
            {[null, ...tags].map((t) => {
              const on = tag === t;
              return (
                <li key={t ?? "all"}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setTag(t)}
                    className={cn(
                      "inline-flex h-11 items-center rounded-full border px-4 text-[0.9375rem] font-medium transition-colors",
                      on
                        ? "border-onyx bg-onyx text-ivory"
                        : "border-line bg-white text-onyx hover:border-onyx/40",
                    )}
                  >
                    {t ?? "All posts"}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        Showing {visible.length} {visible.length === 1 ? "post" : "posts"}
      </p>

      <ul
        className={cn("mt-12 grid gap-x-6 gap-y-14", visible.length > 1 && "md:grid-cols-2 lg:grid-cols-3")}
      >
        {visible.map((p, i) => {
          const feature = visible.length === 1 || (i === 0 && !tag);
          return (
            <li
              key={p.slug}
              className={cn(
                "animate-page-in",
                feature && visible.length > 1 && "md:col-span-2 lg:col-span-3",
              )}
            >
              <Link
                href={`/blog/${p.slug}`}
                className={cn("group grid gap-6", feature && "lg:grid-cols-12 lg:items-center lg:gap-10")}
              >
                <div
                  className={cn(
                    "relative aspect-[16/10] overflow-hidden rounded-card border border-line bg-onyx-soft",
                    feature && "lg:col-span-7",
                  )}
                >
                  <SmartImage
                    src={p.cover.src}
                    alt={p.cover.alt}
                    fill
                    sizes={
                      feature
                        ? "(min-width: 1024px) 680px, 100vw"
                        : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
                  />
                </div>
                <div className={cn(feature && "lg:col-span-5")}>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-eyebrow tracking-eyebrow text-stone uppercase">
                    <time dateTime={p.date}>{p.dateLabel}</time>
                    <span aria-hidden="true">·</span>
                    <span>{p.readingMinutes} min read</span>
                    {p.sample && <span className="rounded-chip bg-gold/20 px-1.5 text-onyx">Sample</span>}
                  </p>
                  <h2
                    className={cn(
                      "mt-3 transition-colors group-hover:text-ruby",
                      feature ? "text-h1" : "text-h3 sm:text-[1.5rem]",
                    )}
                  >
                    {p.title}
                  </h2>
                  <p className="mt-3 text-stone">{p.excerpt}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-chip border border-line px-2 py-0.5 text-sm text-stone">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-medium text-ruby">
                    Read article
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
