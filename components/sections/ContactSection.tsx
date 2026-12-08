import { Clock, Mail } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Sparkle } from "@/components/ui/Sparkle";
import { Reveal } from "@/components/motion/Reveal";
import { contactSection } from "@/content/home";
import { siteConfig, whatsappHref } from "@/lib/site-config";
import { ContactForm } from "./ContactForm";

export function ContactSection({ index = "05" }: { index?: string }) {
  return (
    <Section tone="light" id="quote" aria-labelledby="contact-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <Eyebrow tone="light" index={index}>
            {contactSection.eyebrow}
          </Eyebrow>
          <h2 id="contact-title" className="mt-4 text-display">
            {contactSection.title}
          </h2>
          <p className="mt-5 max-w-md text-lg/7 text-stone">{contactSection.lead}</p>

          <ul className="mt-10 space-y-4">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="group flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-btn border border-line bg-white">
                  <Mail aria-hidden="true" className="size-5 text-ruby" />
                </span>
                <span>
                  <span className="block text-sm text-stone">Email</span>
                  <span className="link-draw font-medium">{siteConfig.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4"
              >
                <span className="grid size-11 place-items-center rounded-btn border border-line bg-white">
                  <SocialIcon name="whatsapp" className="size-5 text-ruby" />
                </span>
                <span>
                  <span className="block text-sm text-stone">WhatsApp</span>
                  <span className="link-draw font-medium">{siteConfig.phone}</span>
                </span>
              </a>
            </li>
            <li className="flex items-center gap-4">
              <span className="grid size-11 place-items-center rounded-btn border border-line bg-white">
                <Clock aria-hidden="true" className="size-5 text-ruby" />
              </span>
              <span className="flex items-center gap-2 font-medium">
                {siteConfig.replyPromise}
                <Sparkle />
              </span>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7">
          <ContactForm className="bg-white" />
        </Reveal>
      </div>
    </Section>
  );
}
