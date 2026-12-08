import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { hero } from "@/content/home";
import { services } from "@/content/services";
import { siteConfig } from "@/lib/site-config";
import { ByteGem } from "./ByteGem";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-onyx pt-32 pb-20 text-ivory sm:pt-40 sm:pb-28 lg:min-h-[min(100svh,920px)] lg:pt-44 lg:pb-32"
    >
      {/* Faint byte-grid + soft ruby glow */}
      <div
        aria-hidden="true"
        className="byte-pattern pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-10%] -z-10 aspect-square w-[min(900px,120vw)] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(176_18_59/0.22),transparent_62%)] lg:right-[-6%]"
      />

      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <div className="animate-[hero-in_700ms_var(--ease-out-soft)_both]">
            <Eyebrow>
              {hero.eyebrowPrefix} · {siteConfig.city}, {siteConfig.country}
            </Eyebrow>
          </div>
          <h1 id="hero-title" className="mt-6 max-w-[11ch] text-hero tracking-[-0.035em] text-ivory">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-[34rem] animate-[hero-in_700ms_var(--ease-out-soft)_120ms_both] text-lg/7 text-mist sm:text-xl/8">
            {hero.subtitle}
          </p>
          <div className="mt-10 flex animate-[hero-in_700ms_var(--ease-out-soft)_200ms_both] flex-col gap-3 sm:flex-row">
            <Button href={hero.primaryCta.href} size="lg" arrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary" size="lg">
              {hero.secondaryCta.label}
            </Button>
          </div>

          <ul
            aria-label="What we do"
            className="mt-14 flex animate-[hero-in_700ms_var(--ease-out-soft)_280ms_both] flex-wrap gap-x-2 gap-y-2"
          >
            {services.map((s) => (
              <li
                key={s.slug}
                className="rounded-chip border border-line-dark px-2.5 py-1 font-mono text-[0.6875rem] tracking-[0.12em] text-mist uppercase"
              >
                {s.shortTitle}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto -mt-4 w-full max-w-[300px] sm:max-w-[360px] lg:col-span-5 lg:mt-0 lg:max-w-none">
          <ByteGem className="w-full" />
        </div>
      </Container>
    </section>
  );
}
