import { renderOg, ogContentType, ogSize } from "@/lib/og";
import { getAllPosts, getPost } from "@/lib/content";

export const alt = "Rubytes blog post";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return renderOg({
    eyebrow: post?.tags[0] ? `Journal · ${post.tags[0]}` : "Journal",
    title: post?.title ?? "Rubytes blog",
  });
}
