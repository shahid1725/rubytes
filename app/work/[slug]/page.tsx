import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { Section } from "@/components/ui/Section";
import { SmartImage } from "@/components/ui/SmartImage";
import { Sparkle } from "@/components/ui/Sparkle";
import { Reveal } from "@/components/motion/Reveal";
import { MDXContent } from "@/components/mdx/MDXContent";
import { CTABand } from "@/components/sections/CTABand";
import { getService } from "@/content/services";
import { getAllWork, getWork } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { categoryLabel } from "@/lib/work";

export function generateStaticParams() {
  return getAllWork().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};
  return pageMetadata({
    title: work.title,
    description: work.summary,
    path: `/work/${work.slug}`,
    noIndex: work.sample,
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const all = getAllWork();
  const idx = all.findIndex((w) => w.slug === work.slug);
  const next = all.length > 1 ? all[(idx + 1) % all.length] : undefined;
  const services = work.services.map((s) => getService(s)).filter((s) => s !== undefined);

  const meta = [
    { label: "Client", value: work.client },
    { label: "Industry", value: work.industry },
    ...(work.year ? [{ label: "Year", value: work.year }] : []),
    ...(work.stage ? [{ label: "Status", value: work.stage }] : []),
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: work.title, path: `/work/${work.slug}` },
        ])}
      />
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Work", href: "/work" },
          { label: work.title.split(":")[0] },
        ]}
        eyebrow={categoryLabel(work.category)}
        title={work.title}
        lead={work.summary}
        className="pb-40 sm:pb-48"
      >
        <dl
          className={
            meta.length > 3
              ? "mt-12 grid max-w-4xl grid-cols-2 gap-6 border-t border-line-dark pt-8 sm:grid-cols-3 lg:grid-cols-5"
              : "mt-12 grid max-w-3xl grid-cols-2 gap-6 border-t border-line-dark pt-8 sm:grid-cols-4"
          }
        >
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="font-mono text-eyebrow tracking-eyebrow text-gold uppercase">{m.label}</dt>
              <dd className="mt-2 text-ivory">{m.value}</dd>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-1">
            <dt className="font-mono text-eyebrow tracking-eyebrow text-gold uppercase">Services</dt>
            <dd className="mt-2">
              <ul className="space-y-1">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="link-draw text-ivory">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        {work.url && (
          <div className="mt-8">
            <Button href={work.url} variant="secondary" arrow>
              {work.urlLabel ?? "Visit the live site"}
            </Button>
          </div>
        )}
      </PageHero>

      <div className="bg-ivory">
        <Container>
          <div className="relative -mt-32 aspect-[16/10] overflow-hidden rounded-card border border-line bg-onyx-soft sm:-mt-40">
            <SmartImage
              src={work.cover.src}
              alt={work.cover.alt}
              fill
              priority
              sizes="(min-width: 1200px) 1140px, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
        {work.sample && (
          <div className="mt-8">
            <SampleNotice what="case study" />
          </div>
        )}
      </div>

      <Section tone="light" aria-label="Case study" className="pt-16 sm:pt-20 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <Eyebrow tone="light" index="01">
              {work.concept || work.stage ? "The problem" : "Challenge"}
            </Eyebrow>
            <p className="mt-5 font-display text-[1.5rem]/[1.35] font-medium tracking-tightish text-onyx">
              {work.challenge}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <Eyebrow tone="light" index="02">
              {work.concept ? "Our concept" : work.stage ? "Our approach" : "Solution"}
            </Eyebrow>
            <p className="mt-5 text-lg/8 text-stone">{work.solution}</p>
          </Reveal>
        </div>

        {work.results.length > 0 && (
          <Reveal className="mt-20 rounded-card bg-onyx p-8 text-ivory sm:p-12">
            <Eyebrow index="03">
              {work.concept ? "Highlights" : work.stage ? "Where it stands" : "Results"}
            </Eyebrow>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {work.results.map((r, i) => (
                <li
                  key={r}
                  className="flex items-start gap-3 border-t border-line-dark pt-5 font-display text-h3 font-bold tracking-tightish"
                >
                  {i === 0 ? (
                    <Sparkle glow className="mt-2" />
                  ) : (
                    <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-[3px] bg-ruby" />
                  )}
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {work.body.trim() && (
          <div className="mt-20 grid lg:grid-cols-12">
            <div className="lg:col-span-8 lg:col-start-3">
              <MDXContent source={work.body} />
            </div>
          </div>
        )}

        {work.gallery && work.gallery.length > 0 && (
          <div className="mt-20">
            <h2 className="sr-only">Gallery</h2>
            <ul className="grid gap-5 md:grid-cols-2">
              {work.gallery.map((img, i) => (
                <Reveal
                  as="li"
                  key={img.src}
                  delay={(i % 2) * 0.08}
                  className={work.gallery!.length % 2 === 1 && i === 0 ? "md:col-span-2" : undefined}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-line bg-white">
                    <SmartImage
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        )}
      </Section>

      {next && (
        <Link href={`/work/${next.slug}`} className="group block bg-onyx text-ivory">
          <Container className="flex flex-col gap-6 border-b border-line-dark py-16 sm:flex-row sm:items-center sm:justify-between sm:py-20">
            <div>
              <p className="font-mono text-eyebrow tracking-eyebrow text-gold uppercase">Next project</p>
              <p className="mt-3 font-display text-h1 font-bold tracking-tightish transition-colors group-hover:text-white">
                {next.title}
              </p>
              <p className="mt-2 text-mist">{next.result}</p>
            </div>
            <span className="grid size-16 shrink-0 place-items-center rounded-full border border-line-dark transition-colors duration-200 group-hover:border-ruby group-hover:bg-ruby">
              <ArrowRight
                aria-hidden="true"
                className="size-6 transition-transform group-hover:translate-x-1"
              />
            </span>
          </Container>
        </Link>
      )}

      <CTABand />
    </>
  );
}
