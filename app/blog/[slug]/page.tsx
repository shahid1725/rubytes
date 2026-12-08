import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { Section } from "@/components/ui/Section";
import { SmartImage } from "@/components/ui/SmartImage";
import { MDXContent } from "@/components/mdx/MDXContent";
import { CTABand } from "@/components/sections/CTABand";
import { getAllPosts, getPost } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
    tags: post.tags,
    noIndex: post.sample,
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd data={blogPostingJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.tags[0] ?? "Article" },
        ]}
        eyebrow={
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-eyebrow tracking-eyebrow text-gold uppercase">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
            {post.author && (
              <>
                <span aria-hidden="true">·</span>
                <span>{post.author}</span>
              </>
            )}
          </p>
        }
        title={post.title}
        lead={post.excerpt}
        className="pb-40 sm:pb-48"
      />

      <div className="bg-ivory">
        <Container>
          <div className="relative mx-auto -mt-32 aspect-[16/9] max-w-5xl overflow-hidden rounded-card border border-line bg-onyx-soft sm:-mt-40">
            <SmartImage
              src={post.cover.src}
              alt={post.cover.alt}
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
        {post.sample && (
          <div className="mt-8">
            <SampleNotice what="post" />
          </div>
        )}
      </div>

      <Section tone="light" aria-label="Article" className="pt-14 sm:pt-18 lg:pt-20">
        <article className="mx-auto max-w-[68ch]">
          <MDXContent source={post.body} />
          <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {post.tags.map((t) => (
                <li key={t} className="rounded-chip border border-line px-2 py-0.5 text-sm text-stone">
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/blog" className="inline-flex items-center gap-2 font-medium text-ruby">
              <ArrowLeft aria-hidden="true" className="size-4" /> All posts
            </Link>
          </footer>
        </article>
      </Section>

      <CTABand />
    </>
  );
}
