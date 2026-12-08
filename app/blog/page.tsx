import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { BlogList } from "@/components/sections/BlogList";
import { CTABand } from "@/components/sections/CTABand";
import { getAllPosts, getAllTags } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Notes from the Rubytes studio on AI, web, branding, marketing and media for growing businesses.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    date: p.date,
    dateLabel: formatDate(p.date),
    readingMinutes: p.readingMinutes,
    tags: p.tags,
    cover: { src: p.cover.src, alt: p.cover.alt },
    sample: p.sample,
  }));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        eyebrow="Journal"
        title="Notes from the studio."
        lead="Practical ideas on AI, web, branding, marketing and media, written for founders and teams."
      />
      <Section tone="light" aria-label="Posts" className="pt-12 sm:pt-16 lg:pt-20">
        {posts.length > 0 ? (
          <BlogList posts={posts} tags={getAllTags()} />
        ) : (
          <p className="text-stone">New articles are on the way.</p>
        )}
      </Section>
      <CTABand />
    </>
  );
}
