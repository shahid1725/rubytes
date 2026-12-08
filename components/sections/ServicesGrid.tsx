import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Sparkle } from "@/components/ui/Sparkle";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";
import { ServiceCard } from "./ServiceCard";

// Bento layout on desktop: 7/5 then 4/4/4.
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];

export function ServicesGrid({ index = "01" }: { index?: string }) {
  return (
    <Section tone="light" aria-labelledby="services-title">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Reveal className="max-w-2xl">
          <Eyebrow tone="light" index={index}>
            Services
          </Eyebrow>
          <h2 id="services-title" className="mt-4 text-display">
            Five disciplines. <br className="hidden sm:block" />
            <span className="inline-flex items-center gap-3">
              One roof.
              <Sparkle className="size-3" />
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="max-w-sm text-lg/7 text-stone">
            Strategy, design, engineering and content from one team, so nothing gets lost between agencies.
          </p>
        </Reveal>
      </div>

      <Stagger as="ul" className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-5">
        {services.map((s, i) => (
          <StaggerItem
            as="li"
            key={s.slug}
            className={cn(spans[i], i === services.length - 1 && "sm:col-span-2 lg:col-span-4")}
          >
            <ServiceCard
              index={i}
              slug={s.slug}
              title={s.title}
              summary={s.summary}
              icon={s.icon}
              items={s.included.map((x) => x.title)}
              large={i < 2}
            />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
