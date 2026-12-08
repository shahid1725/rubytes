import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Sparkle } from "@/components/ui/Sparkle";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { cta as defaults } from "@/content/home";
import { siteConfig, whatsappHref } from "@/lib/site-config";

/** Ruby call-to-action band with a slow-moving byte pattern and a magnetic button. */
export function CTABand({
  title = defaults.title,
  lead = defaults.lead,
  button = defaults.button,
}: {
  title?: string;
  lead?: string;
  button?: { label: string; href: string };
}) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-ruby text-white">
      <div aria-hidden="true" className="byte-tiles absolute inset-0 -z-10 animate-byte-drift" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_120%,rgb(110_11_38/0.9),transparent_60%)]"
      />
      <Container className="py-20 sm:py-24 lg:py-32">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Sparkle glow className="size-3" />
            <h2 id="cta-title" className="mt-6 max-w-[18ch] text-display text-white">
              {title}
            </h2>
            <p className="mt-5 max-w-xl text-lg/7 text-white/85">{lead}</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <Magnetic>
              <Link
                href={button.href}
                className="group inline-flex h-14 items-center gap-2 rounded-btn bg-ivory px-8 text-base font-medium text-onyx transition-colors duration-200 hover:bg-white"
              >
                {button.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </Magnetic>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw text-sm text-white/85 hover:text-white"
            >
              or message us on WhatsApp · {siteConfig.phone}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
