import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { SmartImage } from "@/components/ui/SmartImage";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { testimonials } from "@/content/testimonials";

/** Renders nothing until real testimonials are added to content/testimonials.ts. */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <Section tone="light" aria-labelledby="testimonials-title">
      <Eyebrow tone="light">Kind words</Eyebrow>
      <h2 id="testimonials-title" className="mt-4 text-display">
        What clients say.
      </h2>
      <Stagger as="ul" className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <StaggerItem as="li" key={`${t.name}-${t.company}`}>
            <figure className="flex h-full flex-col rounded-card border border-line bg-white p-8">
              <blockquote className="flex-1 text-lg/7 text-onyx">“{t.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                {t.avatar && (
                  <SmartImage
                    src={t.avatar}
                    alt=""
                    width={48}
                    height={48}
                    className="size-12 rounded-full object-cover"
                  />
                )}
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="block text-sm text-stone">
                    {t.role}, {t.company}
                  </span>
                </span>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
