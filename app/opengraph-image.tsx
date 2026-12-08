import { renderOg, ogContentType, ogSize } from "@/lib/og";
import { siteConfig } from "@/lib/site-config";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: `Digital studio · ${siteConfig.city}, ${siteConfig.country}`,
    title: "Where every byte shines.",
  });
}
