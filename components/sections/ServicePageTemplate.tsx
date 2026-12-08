import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Sparkle } from "@/components/ui/Sparkle";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { services, type Service } from "@/content/services";
import { getWorkForService } from "@/lib/content";
import { toCard } from "@/lib/work";
import { cn } from "@/lib/cn";
import { CTABand } from "./CTABand";
import { ProcessSection } from "./ProcessSection";
import { WorkCard } from "./WorkCard";

/** Stretches the last cell(s) so the hairline grid never shows an empty slot. */
function fillSpan(i: number, n: number) {
  if (i !== n - 1) return "";
  const sm = n % 2 === 1 ? "sm:col-span-2" : "";
  const lg = n % 3 === 2 ? "lg:col-span-2" : n % 3 === 1 ? "lg:col-span-3" : sm ? "lg:col-span-1" : "";
  return cn(sm, lg);
}

/** One template for every service page. All copy comes from content/services.ts. */
export function ServicePageTemplate({ service }: { service: Service }) {
  const index = services.findIndex((s) => s.slug === service.slug);
  const related = getWorkForService(service.slug, 2);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        eyebrow={`${String(index + 1).padStart(2, "0")} / ${String(services.length).padStart(2, "0")} — ${service.title}`}
        title={service.headline}
        lead={service.intro}
        aside={
          <div className="relative hidden aspect-[5/4] overflow-hidden rounded-card border border-line-dark bg-onyx-soft lg:block">
            <div aria-hidden="true" className="byte-pattern absolute inset-0" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="grid size-28 place-items-center rounded-card bg-ruby text-ivory">
                <ServiceIcon name={service.icon} className="size-12" />
              </span>
            </div>
            <Sparkle glow className="absolute top-[30%] right-[32%] size-4" />
            <ul className="absolute inset-x-6 bottom-6 flex flex-wrap gap-2">
              {service.included.slice(0, 4).map((i) => (
                <li
                  key={i.title}
                  className="rounded-chip border border-line-dark bg-onyx/80 px-2.5 py-1 font-mono text-[0.6875rem] tracking-[0.1em] text-mist uppercase"
                >
                  {i.title}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/contact#quote" size="lg" arrow>
            Get a quote
          </Button>
          <Button href="#included" variant="secondary" size="lg">
            What&apos;s included
          </Button>
        </div>
      </PageHero>

      {/* What's included */}
      <Section tone="light" id="included" aria-labelledby="included-title">
        <Reveal className="max-w-2xl">
          <Eyebrow tone="light" index="01">
            What&apos;s included
          </Eyebrow>
          <h2 id="included-title" className="mt-4 text-display">
            Everything you need, nothing you don&apos;t.
          </h2>
        </Reveal>
        <Stagger
          as="ul"
          className="mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
        >
          {service.included.map((item, i) => (
            <StaggerItem
              as="li"
              key={item.title}
              className={cn("flex flex-col bg-white p-6 sm:p-8", fillSpan(i, service.included.length))}
            >
              <span className="font-mono text-eyebrow tracking-eyebrow text-stone">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 text-h3">{item.title}</h3>
              <p className="mt-2 text-stone">{item.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Process */}
      <ProcessSection
        index="02"
        title={`Our ${service.title} process.`}
        lead="Clear stages, a named owner and weekly updates."
        steps={service.process}
      />

      {/* Deliverables + tools */}
      <Section tone="light" aria-labelledby="deliverables-title">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <Eyebrow tone="light" index="03">
              Deliverables
            </Eyebrow>
            <h2 id="deliverables-title" className="mt-4 text-h1">
              What you get.
            </h2>
            <ul className="mt-8 space-y-3">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-lg/7">
                  <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-[7px] bg-ruby text-white">
                    <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <Eyebrow tone="light" index="04">
              Tech & tools
            </Eyebrow>
            <h2 className="mt-4 text-h1">Tools we use.</h2>
            <p className="mt-4 text-stone">We pick the right tool for your goals, not the trendiest one.</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {service.tools.map((t) => (
                <li
                  key={t}
                  className="rounded-chip border border-line bg-white px-3 py-1.5 font-mono text-[0.8125rem] text-onyx"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* FAQs */}
      <Section tone="dark" aria-labelledby="faq-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <Eyebrow index="05">FAQs</Eyebrow>
            <h2 id="faq-title" className="mt-4 text-h1">
              Questions, answered.
            </h2>
            <p className="mt-4 text-mist">
              Something else on your mind?{" "}
              <Link href="/contact" className="font-medium text-ivory underline underline-offset-4">
                Ask us directly
              </Link>
              .
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <Accordion items={service.faqs} tone="dark" />
          </Reveal>
        </div>
      </Section>

      {/* Related work or other services */}
      <Section tone="light" aria-labelledby="related-title">
        {related.length > 0 && (
          <>
            <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow tone="light" index="06">
                  Related work
                </Eyebrow>
                <h2 id="related-title" className="mt-4 text-h1">
                  See it in action.
                </h2>
              </div>
              <Button href="/work" variant="secondary-light" arrow>
                All work
              </Button>
            </Reveal>
            <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
              {related.map((w, i) => (
                <Reveal as="li" key={w.slug} delay={i * 0.08}>
                  <WorkCard work={toCard(w)} tone="light" sizes="(min-width: 768px) 50vw, 100vw" />
                </Reveal>
              ))}
            </ul>
          </>
        )}
        <div className={related.length > 0 ? "mt-24" : ""}>
          <h2
            id={related.length > 0 ? undefined : "related-title"}
            className="font-mono text-eyebrow font-medium tracking-eyebrow text-ruby uppercase"
          >
            Explore other services
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full items-center justify-between gap-3 rounded-btn border border-line bg-white p-4 transition-colors hover:border-ruby/60"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <ServiceIcon name={s.icon} className="size-5 text-ruby" />
                    {s.title}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
