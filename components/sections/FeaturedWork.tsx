import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Sparkle } from "@/components/ui/Sparkle";
import { Reveal } from "@/components/motion/Reveal";
import { getFeaturedWork } from "@/lib/content";
import { toCard } from "@/lib/work";
import { cn } from "@/lib/cn";
import { WorkCard } from "./WorkCard";

export function FeaturedWork({ index = "02" }: { index?: string }) {
  const work = getFeaturedWork(3);
  if (work.length === 0) return null;

  return (
    <Section tone="dark" pattern aria-labelledby="work-title">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <Eyebrow index={index}>Selected work</Eyebrow>
          <h2 id="work-title" className="mt-4 text-display">
            Work that{" "}
            <span className="inline-flex items-center gap-3">
              shines.
              <Sparkle glow className="size-3" />
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <Button href="/work" variant="secondary" arrow>
            All case studies
          </Button>
        </Reveal>
      </div>

      <ul
        className={cn(
          "mt-14 grid gap-x-6 gap-y-14 lg:mt-20",
          work.length === 3 ? "lg:grid-cols-2" : work.length === 2 ? "md:grid-cols-2" : "",
        )}
      >
        {work.map((w, i) => (
          <Reveal
            as="li"
            key={w.slug}
            delay={i * 0.08}
            className={cn(work.length === 3 && i === 0 && "lg:col-span-2")}
          >
            <WorkCard
              work={toCard(w)}
              aspect={work.length === 3 && i === 0 ? "aspect-[16/10] lg:aspect-[21/9]" : "aspect-[16/10]"}
              sizes={
                work.length === 3 && i === 0
                  ? "(min-width: 1200px) 1140px, 100vw"
                  : "(min-width: 768px) 50vw, 100vw"
              }
            />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
