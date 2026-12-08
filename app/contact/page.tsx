import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Sparkle } from "@/components/ui/Sparkle";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig, telHref, whatsappHref } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Tell Rubytes about your project. Get a quote for AI, web & apps, branding, digital marketing or media production. We reply within 1 business day.",
  path: "/contact",
});

function Detail({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4 border-t border-line py-5">
      <span className="grid size-11 shrink-0 place-items-center rounded-btn border border-line bg-white text-ruby">
        {icon}
      </span>
      <div>
        <p className="text-sm text-stone">{label}</p>
        <div className="mt-0.5 font-medium">{children}</div>
      </div>
    </li>
  );
}

export default function ContactPage() {
  const { address } = siteConfig;
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title={
          <>
            Let&apos;s make it{" "}
            <span className="inline-flex items-center gap-3">
              shine.
              <Sparkle glow className="size-3.5" />
            </span>
          </>
        }
        lead="Tell us about your project and we'll come back with ideas, a timeline and a clear quote, within 1 business day."
        className="pb-14 sm:pb-18"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-dark px-4 text-sm font-medium text-ivory transition-colors hover:border-ivory/40"
          >
            <SocialIcon name="whatsapp" className="size-4 text-gold" /> WhatsApp us
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-dark px-4 text-sm font-medium text-ivory transition-colors hover:border-ivory/40"
          >
            <Mail aria-hidden="true" className="size-4 text-gold" /> {siteConfig.email}
          </a>
        </div>
      </PageHero>

      <Section tone="light" id="quote" aria-labelledby="quote-title" className="pt-14 sm:pt-18 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow tone="light" index="01">
              Get a quote
            </Eyebrow>
            <h2 id="quote-title" className="mt-4 mb-8 text-h1">
              Project details
            </h2>
            <ContactForm className="bg-white" />
          </div>

          <aside className="lg:col-span-5" aria-labelledby="details-title">
            <Eyebrow tone="light" index="02">
              Studio
            </Eyebrow>
            <h2 id="details-title" className="mt-4 mb-8 text-h1">
              Reach us directly
            </h2>
            <ul className="border-b border-line">
              <Detail icon={<Mail aria-hidden="true" className="size-5" />} label="Email">
                <a href={`mailto:${siteConfig.email}`} className="link-draw">
                  {siteConfig.email}
                </a>
              </Detail>
              <Detail icon={<Phone aria-hidden="true" className="size-5" />} label="Phone">
                <a href={telHref()} className="link-draw">
                  {siteConfig.phone}
                </a>
              </Detail>
              <Detail icon={<SocialIcon name="whatsapp" className="size-5" />} label="WhatsApp">
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="link-draw">
                  Chat with us
                </a>
              </Detail>
              <Detail icon={<MapPin aria-hidden="true" className="size-5" />} label="Studio">
                <address className="not-italic">
                  {address.street}
                  <br />
                  {address.locality}, {address.region} {address.postalCode}
                  <br />
                  {address.country}
                </address>
              </Detail>
              <Detail icon={<Clock aria-hidden="true" className="size-5" />} label="Business hours">
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-normal">
                  {siteConfig.hours.map((h) => (
                    <div key={h.days} className="contents">
                      <dt className="text-stone">{h.days}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </Detail>
            </ul>

            <div className="mt-8 aspect-[4/3] overflow-hidden rounded-card border border-line bg-white">
              {siteConfig.mapEmbedUrl ? (
                <iframe
                  src={siteConfig.mapEmbedUrl}
                  title={`Map showing the Rubytes studio in ${siteConfig.city}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="size-full border-0"
                />
              ) : (
                <div className="byte-pattern-light grid size-full place-items-center p-6 text-center">
                  <div>
                    <MapPin aria-hidden="true" className="mx-auto size-6 text-ruby" />
                    <p className="mt-3 font-mono text-eyebrow tracking-eyebrow text-stone uppercase">
                      Map placeholder
                    </p>
                    <p className="mt-1 text-sm text-stone">
                      Add a Google Maps embed URL in lib/site-config.ts
                    </p>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
