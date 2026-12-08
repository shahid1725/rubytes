import { Eyebrow } from "@/components/ui/Eyebrow";
import { LogoMark } from "@/components/ui/Logo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SmartImage } from "@/components/ui/SmartImage";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Sparkle } from "@/components/ui/Sparkle";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { about } from "@/content/about";
import { team } from "@/content/team";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Rubytes = Ruby + Bytes: a digital studio crafting small pieces of technology into something brilliant. Meet the studio, our values and our team.",
  path: "/about",
});

function Equation() {
  const byte = "size-3 rounded-[3px]";
  return (
    <div
      aria-hidden="true"
      className="flex flex-wrap items-center gap-4 font-display text-[1.75rem] font-bold tracking-tightish sm:gap-6 sm:text-[2.25rem]"
    >
      <span className="flex items-center gap-3 rounded-card border border-line-dark px-5 py-4">
        <span className="size-6 rotate-45 rounded-[5px] bg-ruby" />
        Ruby
      </span>
      <span className="text-mist">+</span>
      <span className="flex items-center gap-3 rounded-card border border-line-dark px-5 py-4">
        <span className="grid grid-cols-2 gap-1">
          <span className={`${byte} bg-ivory/80`} />
          <span className={`${byte} bg-ivory/50`} />
          <span className={`${byte} bg-ivory/50`} />
          <span className={`${byte} bg-ivory/80`} />
        </span>
        Bytes
      </span>
      <span className="text-mist">=</span>
      <span className="flex items-center gap-3 rounded-card bg-ruby px-5 py-4 text-white">
        rubytes
        <Sparkle glow />
      </span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        lead={about.hero.lead}
      >
        <div className="mt-12">
          <Equation />
          <p className="sr-only">Ruby plus Bytes equals Rubytes.</p>
        </div>
      </PageHero>

      {/* Story */}
      <Section tone="light" aria-labelledby="story-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <Eyebrow tone="light" index="01">
              {about.story.eyebrow}
            </Eyebrow>
            <h2 id="story-title" className="mt-4 text-display">
              {about.story.title}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="space-y-6 lg:col-span-6 lg:col-start-7">
            {about.story.paragraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "font-display text-[1.5rem]/[1.4] font-medium tracking-tightish"
                    : "text-lg/8 text-stone"
                }
              >
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* Logo meaning */}
      <Section tone="dark" pattern aria-labelledby="mark-title">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <div className="relative grid aspect-square place-items-center overflow-hidden rounded-card border border-line-dark bg-onyx-soft">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgb(176_18_59/0.25),transparent_60%)]"
              />
              <LogoMark
                alt="The Rubytes mark: a ruby gem built from small squares, with one gold square lifting off"
                className="relative h-auto w-1/2"
              />
            </div>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Eyebrow index="02">{about.logo.eyebrow}</Eyebrow>
              <h2 id="mark-title" className="mt-4 text-display">
                {about.logo.title}
              </h2>
            </Reveal>
            <Stagger as="ul" className="mt-10 space-y-8">
              {about.logo.points.map((pt, i) => (
                <StaggerItem as="li" key={pt.title} className="flex gap-5 border-t border-line-dark pt-6">
                  {i === 1 ? (
                    <Sparkle glow className="mt-2 size-3" />
                  ) : (
                    <span aria-hidden="true" className="mt-2 size-3 shrink-0 rounded-[3px] bg-ruby" />
                  )}
                  <div>
                    <h3 className="text-h3">{pt.title}</h3>
                    <p className="mt-2 text-mist">{pt.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section tone="light" aria-labelledby="values-title">
        <Reveal className="max-w-2xl">
          <Eyebrow tone="light" index="03">
            {about.values.eyebrow}
          </Eyebrow>
          <h2 id="values-title" className="mt-4 text-display">
            {about.values.title}
          </h2>
        </Reveal>
        <Stagger
          as="ul"
          className="mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {about.values.items.map((v, i) => (
            <StaggerItem as="li" key={v.title} className="bg-white p-6 sm:p-8">
              <span className="font-mono text-eyebrow tracking-eyebrow text-stone">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-12 text-h2">{v.title}</h3>
              <p className="mt-2 text-stone">{v.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Team */}
      {team.length > 0 && (
        <Section tone="dark" aria-labelledby="team-title">
          <Reveal className="max-w-2xl">
            <Eyebrow index="04">{about.team.eyebrow}</Eyebrow>
            <h2 id="team-title" className="mt-4 text-display">
              {about.team.title}
            </h2>
            <p className="mt-5 text-lg/7 text-mist">{about.team.lead}</p>
          </Reveal>
          <Stagger as="ul" className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {team.map((m, i) => (
              <StaggerItem as="li" key={`${m.name}-${i}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-card border border-line-dark bg-onyx-soft">
                  <SmartImage
                    src={m.photo ?? "/placeholders/team-placeholder.svg"}
                    alt={m.photo ? `Portrait of ${m.name}` : ""}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-h3">{m.name}</h3>
                    <p className="text-sm text-mist">{m.role}</p>
                  </div>
                  {m.linkedin && (
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.name} on LinkedIn`}
                      className="grid size-11 shrink-0 place-items-center rounded-btn border border-line-dark text-mist hover:text-ivory"
                    >
                      <SocialIcon name="linkedin" className="size-4" />
                    </a>
                  )}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>
      )}

      <CTABand />
    </>
  );
}
