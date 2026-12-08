/**
 * Site-wide settings. Edit contact details, socials and navigation here.
 * Values in [square brackets] are PLACEHOLDERS: replace them before launch.
 */

export type SocialKey = "instagram" | "linkedin" | "x" | "youtube";

export const siteConfig = {
  name: "Rubytes",
  wordmark: "rubytes",
  tagline: "Where every byte shines",
  description:
    "Rubytes is a digital studio for AI, web & apps, branding, digital marketing and media, crafted under one roof for brands that want to stand out.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rubytes.in").replace(/\/$/, ""),
  locale: "en_IN",

  // Contact (PLACEHOLDERS)
  city: "[City]",
  region: "[State]",
  country: "India",
  countryCode: "IN",
  email: "hello@rubytes.in",
  phone: "+91XXXXXXXXXX",
  /** Digits only, with country code, no "+" (used for wa.me links). */
  whatsapp: "91XXXXXXXXXX",
  whatsappMessage: "Hi Rubytes",
  address: {
    street: "[Street address]",
    locality: "[City]",
    region: "[State]",
    postalCode: "[PIN]",
    country: "India",
  },
  /** Google Maps embed URL (Share → Embed a map → copy the src). Leave empty to show a placeholder. */
  mapEmbedUrl: "",
  hours: [
    { days: "Mon – Fri", time: "10:00 – 19:00 IST" },
    { days: "Saturday", time: "10:00 – 14:00 IST" },
    { days: "Sunday", time: "Closed" },
  ],
  replyPromise: "We reply within 1 business day.",

  socials: [
    { key: "instagram", label: "Instagram", href: "https://instagram.com/[handle]" },
    { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/[handle]" },
    { key: "x", label: "X", href: "https://x.com/[handle]" },
    { key: "youtube", label: "YouTube", href: "https://youtube.com/@[handle]" },
  ] satisfies { key: SocialKey; label: string; href: string }[],

  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  companyLinks: [
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function whatsappHref(message: string = siteConfig.whatsappMessage) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telHref(phone: string = siteConfig.phone) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
