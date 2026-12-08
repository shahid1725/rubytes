import type { WorkEntry } from "./content";
import { workCategories } from "@/content/services";
import type { WorkCardData } from "@/components/sections/WorkCard";

export function categoryLabel(key: string) {
  return workCategories.find((c) => c.key === key)?.label ?? key;
}

/** Slim, serialisable card data for client components. */
export function toCard(w: WorkEntry): WorkCardData {
  return {
    slug: w.slug,
    title: w.title,
    client: w.client,
    categoryLabel: categoryLabel(w.category),
    result: w.result,
    cover: { src: w.cover.src, alt: w.cover.alt },
    sample: w.sample,
    concept: w.concept,
    stage: w.stage,
  };
}
