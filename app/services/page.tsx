import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Sparkle } from "@/components/ui/Sparkle";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "AI solutions, web & app development, branding, digital marketing and media production, delivered by one premium team at Rubytes.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Services"
        title={
          <>
            Tech and creative,{" "}
            <span className="inline-flex items-center gap-3">
              under one roof.
              <Sparkle glow className="size-3.5" />
            </span>
          </>
        }
        lead="Five disciplines that work better together. Pick one, or let us bring them all to your next launch."
      >
        <div className="mt-10">
          <Button href="/contact#quote" size="lg" arrow>
            Get a quote
          </Button>
        </div>
      </PageHero>

      <Section tone="light" aria-labelledby="all-services">
        <h2 id="all-services" className="sr-only">
          All services
        </h2>
        <ol className="border-t border-line">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} className="border-b border-line">
              <Link
                href={`/services/${s.slug}`}
                className="group grid gap-6 py-10 transition-colors sm:py-12 lg:grid-cols-12 lg:items-start lg:gap-8"
              >
                <div className="flex items-center gap-5 lg:col-span-5">
                  <span className="font-mono text-eyebrow tracking-eyebrow text-stone">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid size-12 shrink-0 place-items-center rounded-btn bg-onyx text-gold transition-transform duration-300 group-hover:-rotate-6">
                    <ServiceIcon name={s.icon} className="size-6" />
                  </span>
                  <h3 className="text-h2 transition-colors group-hover:text-ruby sm:text-[2rem]">
                    {s.title}
                  </h3>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-lg/7 text-stone">{s.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.included.map((x) => (
                      <li
                        key={x.title}
                        className="rounded-chip border border-line bg-white px-2.5 py-1 text-sm text-onyx"
                      >
                        {x.title}
                      </li>
                    ))}
                  </ul>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden size-12 place-items-center justify-self-end rounded-full border border-line transition-colors group-hover:border-ruby group-hover:bg-ruby group-hover:text-white lg:col-span-1 lg:grid"
                >
                  <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
        <div className="mt-16">
          <Eyebrow tone="light">Not sure where to start?</Eyebrow>
          <p className="mt-4 max-w-xl text-lg/7 text-stone">
            Tell us your goal and we&apos;ll recommend the right mix, even if that means doing less.
          </p>
        </div>
      </Section>

      <ProcessSection />
      <CTABand />
    </>
  );
}
