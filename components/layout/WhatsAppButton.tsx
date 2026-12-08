import { SocialIcon } from "@/components/ui/SocialIcon";
import { whatsappHref } from "@/lib/site-config";

/** Floating WhatsApp button. Sits above the mobile quote bar on small screens. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rubytes on WhatsApp"
      className="fixed right-4 bottom-[5.5rem] z-40 grid size-13 place-items-center rounded-full border border-ivory/10 bg-onyx text-ivory transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-garnet sm:right-6 sm:bottom-6"
    >
      <SocialIcon name="whatsapp" className="size-6" />
    </a>
  );
}
