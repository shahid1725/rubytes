import { renderOg, ogContentType, ogSize } from "@/lib/og";
import { getService, services } from "@/content/services";

export const alt = "Rubytes service";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  return renderOg({ eyebrow: service?.title ?? "Services", title: service?.headline ?? "Services" });
}
