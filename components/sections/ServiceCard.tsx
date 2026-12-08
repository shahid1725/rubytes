"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { ServiceIconKey } from "@/content/services";

/**
 * Interactive service card.
 * Desktop: hover/focus glows the border Ruby, shifts the icon and reveals sub-services.
 * Touch: a "+" button expands the list (no hover-only information).
 */
export function ServiceCard({
  index,
  slug,
  title,
  summary,
  icon,
  items,
  large = false,
}: {
  index: number;
  slug: string;
  title: string;
  summary: string;
  icon: ServiceIconKey;
  items: string[];
  large?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <article
      data-open={open}
      className={cn(
        "group relative flex h-full flex-col rounded-card border border-line bg-white p-6 transition-[border-color,box-shadow] duration-300 ease-out-soft sm:p-8",
        "hover:border-ruby/70 hover:shadow-[0_0_0_1px_rgb(176_18_59/0.35),0_24px_60px_-32px_rgb(176_18_59/0.45)]",
        "focus-within:border-ruby/70 data-[open=true]:border-ruby/70",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-12 place-items-center rounded-btn bg-onyx text-gold transition-transform duration-300 ease-out-soft group-hover:-translate-y-1 group-hover:rotate-[-6deg]">
          <ServiceIcon name={icon} className="size-6" />
        </span>
        <span className="font-mono text-eyebrow tracking-eyebrow text-stone">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className={cn("mt-8 text-h3 sm:text-[1.5rem]", large && "lg:text-h2")}>
        <Link
          href={`/services/${slug}`}
          className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none"
        >
          {title}
        </Link>
      </h3>
      <p className="mt-2 max-w-[42ch] text-stone">{summary}</p>

      <div
        id={listId}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out-soft",
          "grid-rows-[0fr] opacity-0 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100 group-data-[open=true]:grid-rows-[1fr] group-data-[open=true]:opacity-100",
          "[@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100",
        )}
      >
        <div className="overflow-hidden">
          <ul className="pt-5">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-2.5 py-1 text-[0.9375rem] text-onyx">
                <span aria-hidden="true" className="size-1.5 rounded-[2px] bg-ruby" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between pt-8">
        <span className="inline-flex items-center gap-2 font-medium text-ruby">
          Learn more
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </span>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={listId}
          aria-label={`${open ? "Hide" : "Show"} what's included in ${title}`}
          className="relative z-10 grid size-11 place-items-center rounded-full border border-line text-onyx transition-colors hover:border-onyx/40 [@media(hover:hover)]:hidden"
        >
          <Plus
            aria-hidden="true"
            className={cn("size-5 transition-transform duration-200", open && "rotate-45")}
          />
        </button>
      </div>
    </article>
  );
}
