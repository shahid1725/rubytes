import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Sparkle } from "@/components/ui/Sparkle";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { why } from "@/content/home";

export function WhyRubytes({ index = "03" }: { index?: string }) {
  return (
    <Section tone="light" aria-labelledby="why-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <Eyebrow tone="light" index={index}>
            {why.eyebrow}
          </Eyebrow>
          <h2 id="why-title" className="mt-4 text-display">
            {why.title}
          </h2>
          <p className="mt-5 max-w-md text-lg/7 text-stone">{why.lead}</p>
        </Reveal>

        <Stagger
          as="ol"
          className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:col-span-7"
        >
          {why.points.map((p, i) => (
            <StaggerItem as="li" key={p.title} className="flex flex-col bg-ivory p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-eyebrow tracking-eyebrow text-stone">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {"key" in p && p.key && <Sparkle className="size-2.5" />}
              </div>
              <h3 className="mt-10 text-h3 sm:mt-16">{p.title}</h3>
              <p className="mt-2 text-stone">{p.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
