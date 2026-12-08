import { renderOg, ogContentType, ogSize } from "@/lib/og";
import { getAllWork, getWork } from "@/lib/content";
import { categoryLabel } from "@/lib/work";

export const alt = "Rubytes case study";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return getAllWork().map((w) => ({ slug: w.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = getWork(slug);
  return renderOg({
    eyebrow: work ? `Case study · ${categoryLabel(work.category)}` : "Case study",
    title: work?.title ?? "Our work",
  });
}
