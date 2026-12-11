/**
 * Site-wide settings. Edit contact details, socials and navigation here.
 * Values in [square brackets] are PLACEHOLDERS: replace them before launch.
 */

export type SocialKey = "instagram" | "linkedin" | "facebook";

export const siteConfig = {
  name: "Rubytes",
  wordmark: "rubytes",
  tagline: "Where every byte shines",
  description:
    "Rubytes is a digital studio for AI, web & apps, branding, digital marketing and media, crafted under one roof for brands that want to stand out.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.rubytes.in").replace(/\/$/, ""),
  locale: "en_IN",

  // Contact
  city: "Calicut",
  region: "Kerala",
  country: "India",
  countryCode: "IN",
  email: "rubytes.official@gmail.com",
  phone: "+91 8606591725",
  /** Digits only, with country code, no "+" (used for wa.me links). */
  whatsapp: "918606591725",
  whatsappMessage: "Hi Rubytes",
  address: {
    street: "Hilite Business Park",
    locality: "Calicut",
    region: "Kerala",
    /** Optional. Leave empty to hide. */
    postalCode: "",
    country: "India",
  },
  /** Google Maps embed URL (Share → Embed a map → copy the src). Leave empty to show a placeholder. */
  mapEmbedUrl: "https://www.google.com/maps?q=Hilite%20Business%20Park%2C%20Calicut&output=embed",
  hours: [{ days: "Every day", time: "Open 24 hours" }],
  /** Schema.org openingHours for structured data. Keep in step with `hours`. */
  openingHours: "Mo-Su 00:00-23:59",
  replyPromise: "We reply within 1 business day.",

  socials: [
    { key: "instagram", label: "Instagram", href: "https://www.instagram.com/rubytes.in/" },
    { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/rubytes/" },
    { key: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597275575189" },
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
