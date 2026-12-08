import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ByteDivider, Sparkle } from "@/components/ui/Sparkle";
import { services } from "@/content/services";
import { siteConfig, telHref, whatsappHref } from "@/lib/site-config";

async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-eyebrow font-medium tracking-eyebrow text-gold uppercase">{children}</h2>
  );
}

const linkClass = "link-draw text-mist transition-colors hover:text-ivory";

export async function Footer() {
  const year = await getYear();

  return (
    <footer className="relative isolate overflow-hidden bg-onyx pt-20 pb-28 text-ivory sm:pt-24 sm:pb-12">
      <div
        aria-hidden="true"
        className="byte-pattern pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_70%)] opacity-60"
      />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="dark" layout="stacked" />
            <p className="mt-5 flex items-center gap-3 font-display text-h3 font-bold tracking-tightish">
              {siteConfig.tagline}
              <Sparkle glow />
            </p>
            <p className="mt-3 max-w-xs text-sm/6 text-mist">
              A digital studio for AI, web & apps, branding, marketing and media, in {siteConfig.city},{" "}
              {siteConfig.country}.
            </p>
            <ul className="mt-6 flex gap-2" aria-label="Social media">
              {siteConfig.socials.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Rubytes on ${s.label}`}
                    className="grid size-11 place-items-center rounded-btn border border-line-dark text-mist transition-colors hover:border-ivory/40 hover:text-ivory"
                  >
                    <SocialIcon name={s.key} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Services" className="lg:col-span-3">
            <FooterHeading>Services</FooterHeading>
            <ul className="mt-5 space-y-3 text-[0.9375rem]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <FooterHeading>Company</FooterHeading>
            <ul className="mt-5 space-y-3 text-[0.9375rem]">
              {siteConfig.companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <FooterHeading>Contact</FooterHeading>
            <address className="mt-5 space-y-3 text-[0.9375rem] not-italic">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-mist hover:text-ivory"
              >
                <Mail aria-hidden="true" className="size-4 text-gold" />
                <span className="link-draw">{siteConfig.email}</span>
              </a>
              <a href={telHref()} className="flex items-center gap-3 text-mist hover:text-ivory">
                <Phone aria-hidden="true" className="size-4 text-gold" />
                <span className="link-draw">{siteConfig.phone}</span>
              </a>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-mist hover:text-ivory"
              >
                <SocialIcon name="whatsapp" className="size-4 text-gold" />
                <span className="link-draw">WhatsApp us</span>
              </a>
              <p className="flex items-start gap-3 text-mist">
                <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-gold" />
                <span>
                  {siteConfig.city}, {siteConfig.country}
                </span>
              </p>
            </address>
          </div>
        </div>

        <ByteDivider tone="dark" className="mt-16" />
        <div className="mt-6 flex flex-col gap-4 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={linkClass}>
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
