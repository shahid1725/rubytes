"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { SmartImage } from "@/components/ui/SmartImage";

export type WorkCardData = {
  slug: string;
  title: string;
  client: string;
  categoryLabel: string;
  result: string;
  cover: { src: string; alt: string };
  sample?: boolean;
  concept?: boolean;
  stage?: string;
};

/**
 * Large case-study card: image zooms on hover and a "View case study" pill
 * follows the cursor inside the card (desktop / fine pointers only).
 */
export function WorkCard({
  work,
  tone = "dark",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  aspect = "aspect-[16/10]",
  headingLevel = "h3",
}: {
  work: WorkCardData;
  tone?: "dark" | "light";
  sizes?: string;
  aspect?: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const mediaRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !mediaRef.current || !pillRef.current) return;
    const rect = mediaRef.current.getBoundingClientRect();
    pillRef.current.style.transform = `translate3d(${e.clientX - rect.left}px, ${e.clientY - rect.top}px, 0) translate(-50%, -50%)`;
  };

  return (
    <Link href={`/work/${work.slug}`} className="group block rounded-card" onPointerMove={onMove}>
      <div
        ref={mediaRef}
        className={cn(
          "relative overflow-hidden rounded-card border",
          aspect,
          tone === "dark" ? "border-line-dark bg-onyx-soft" : "border-line bg-white",
        )}
      >
        <SmartImage
          src={work.cover.src}
          alt={work.cover.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
        />
        <span
          ref={pillRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 hidden items-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-sm font-medium whitespace-nowrap text-onyx opacity-0 transition-opacity duration-200 group-hover:opacity-100 [@media(pointer:fine)]:inline-flex"
          style={{ transform: "translate3d(50%, 50%, 0)" }}
        >
          View case study <ArrowUpRight className="size-4" />
        </span>
        {(work.sample || work.concept || work.stage) && (
          <span className="absolute top-4 left-4 rounded-chip bg-onyx/80 px-2 py-1 font-mono text-[0.6875rem] tracking-[0.12em] text-gold uppercase backdrop-blur-sm">
            {work.sample ? "Sample" : (work.stage ?? "Concept")}
          </span>
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p
            className={cn(
              "font-mono text-eyebrow tracking-eyebrow uppercase",
              tone === "dark" ? "text-gold" : "text-ruby",
            )}
          >
            {work.categoryLabel} · {work.client}
          </p>
          <Heading className="mt-2 text-h3 sm:text-[1.5rem]">{work.title}</Heading>
          <p className={cn("mt-1.5", tone === "dark" ? "text-mist" : "text-stone")}>{work.result}</p>
        </div>
        <span
          aria-hidden="true"
          className={cn(
            "mt-1 grid size-11 shrink-0 place-items-center rounded-full border transition-colors duration-200 group-hover:border-ruby group-hover:bg-ruby group-hover:text-white [@media(pointer:fine)]:hidden",
            tone === "dark" ? "border-line-dark" : "border-line",
          )}
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </Link>
  );
}
