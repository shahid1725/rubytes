# Rubytes website

Marketing site for **Rubytes**, _Where every byte shines_. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, MDX and Framer Motion. Deploys to Vercel.

- Almost everything is static (prerendered at build time). Only `POST /api/contact` runs on the server.
- All editable text lives in `lib/site-config.ts` and `content/`. You shouldn't need to touch components to update copy.

---

## Contents

1. [Local setup](#1-local-setup)
2. [Environment variables](#2-environment-variables)
3. [Project structure](#3-project-structure)
4. [Editing content](#4-editing-content)
5. [Adding a case study](#5-adding-a-case-study)
6. [Adding a blog post](#6-adding-a-blog-post)
7. [Testimonials and numbers](#7-testimonials-and-numbers)
8. [Logo and images](#8-logo-and-images)
9. [Deploying to Vercel](#9-deploying-to-vercel)
10. [Connecting rubytes.in](#10-connecting-rubytesin)
11. [Contact form: Google Sheets and email](#11-contact-form-google-sheets-and-email)
12. [Launch checklist: everything to replace](#12-launch-checklist-everything-to-replace)
13. [Scripts and quality checks](#13-scripts-and-quality-checks)

---

## 1. Local setup

Requirements: **Node.js 20.9+** (22 or 24 recommended) and **pnpm**.

```bash
# install pnpm once (if you don't have it)
npm install -g pnpm

# install dependencies
pnpm install

# create your local env file
cp .env.example .env.local     # then fill in the values (see below)

# start the dev server → http://localhost:3000
pnpm dev
```

The site works without any env vars. Only the contact form needs settings: Google Sheets, Resend email, or both (see [section 11](#11-contact-form-google-sheets-and-email)).

---

## 2. Environment variables

| Variable                   | Required             | What it does                                                                                                      |
| -------------------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `GOOGLE_SHEET_WEBHOOK_URL` | For the contact form | Apps Script web app URL (ends in `/exec`). Each enquiry becomes a row in your Sheet.                              |
| `GOOGLE_SHEET_SECRET`      | With the Sheet URL   | The same random phrase you set as `SECRET` in the Apps Script.                                                    |
| `RESEND_API_KEY`           | For the contact form | API key from [resend.com](https://resend.com) → API Keys.                                                         |
| `CONTACT_TO_EMAIL`         | For the contact form | Where enquiries are delivered, e.g. `rubytes.official@gmail.com`. Comma-separate for several addresses.           |
| `CONTACT_FROM_EMAIL`       | For the contact form | Sender, on a domain verified in Resend, e.g. `Rubytes <noreply@rubytes.in>`. Not a Gmail address.                 |
| `NEXT_PUBLIC_SITE_URL`     | Recommended          | Public URL without trailing slash, e.g. `https://www.rubytes.in`. Used for canonical URLs, sitemap and OG images. |
| `NEXT_PUBLIC_GA_ID`        | Optional             | Google Analytics 4 measurement ID (`G-XXXXXXX`). GA only loads when this is set.                                  |

Secrets live only in `.env.local` (git-ignored) and in Vercel's environment settings. Never commit them.

The form works if either the Google Sheet or the Resend variables are set (both is best: a saved record plus an email alert and an auto-reply to the visitor). If neither is set, the form shows a friendly "temporarily unavailable, please email or WhatsApp us" message instead of failing silently.

---

## 3. Project structure

```
app/                     Routes (App Router)
  page.tsx               Home
  services/              /services and /services/[slug] (one template, 5 pages)
  work/                  /work (filterable) and /work/[slug] (case study)
  blog/                  /blog (tag filter) and /blog/[slug]
  about/ contact/ privacy/ terms/
  api/contact/route.ts   Contact form handler (Zod + honeypot + rate limit + Google Sheet + Resend)
  opengraph-image.tsx    Branded social images (also per service, case study, post)
  sitemap.ts robots.ts not-found.tsx layout.tsx globals.css (brand tokens)
components/
  ui/                    Button, Section, Eyebrow, Accordion, Field, PageHero, Logo…
  layout/                Header, MobileMenu, Footer, WhatsAppButton, MobileQuoteBar
  sections/              Hero, ByteGem, ServicesGrid, WorkCard, Process, CTABand, ContactForm…
  motion/                Reveal (scroll-in), Magnetic button, MotionProvider
  mdx/ seo/              MDX renderer, JSON-LD, analytics
content/                 ← EDIT HERE
  services.ts  home.ts  about.ts  team.ts  testimonials.ts  stats.ts
  work/*.mdx  blog/*.mdx  legal/privacy.mdx  legal/terms.mdx
lib/
  site-config.ts         ← EDIT HERE: name, contacts, socials, hours, nav
  validation.ts          Contact form schema + service options
  content.ts seo.ts jsonld.ts og.tsx email-templates.ts rate-limit.ts
public/brand/            Official logo files and icons
public/placeholders/     Sample images (blog, team)
public/work/             Case-study images
assets/fonts/            Space Grotesk Bold for OG images (OFL licence included)
```

**Brand tokens** (colours, type scale, radii) are defined once in `app/globals.css` under `@theme`. Tailwind v4 reads them from there, so classes like `bg-ruby`, `text-gold`, `rounded-card` and `text-display` all come from that block.

---

## 4. Editing content

| What                                                                               | Where                                                  |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Email, phone, WhatsApp, address, city, map, business hours, reply promise          | `lib/site-config.ts`                                   |
| Social links (Instagram, LinkedIn, X, YouTube)                                     | `lib/site-config.ts` → `socials`                       |
| Navigation links                                                                   | `lib/site-config.ts` → `nav`, `companyLinks`           |
| Services: titles, descriptions, included items, process, deliverables, tools, FAQs | `content/services.ts`                                  |
| Home page: hero, "Why Rubytes", process, CTA band, contact intro                   | `content/home.ts`                                      |
| About page: story, logo meaning, values, team intro                                | `content/about.ts`                                     |
| Team members                                                                       | `content/team.ts`                                      |
| Privacy policy / terms                                                             | `content/legal/privacy.mdx`, `content/legal/terms.mdx` |

**WhatsApp number:** set `whatsapp` to digits only with the country code and no `+` (e.g. `919876543210`). The floating button, footer and contact page all update.

**Google Map:** in Google Maps, open your location → Share → _Embed a map_ → copy only the `src="…"` URL into `mapEmbedUrl`.

**Team photos:** add portraits (4:5, at least 800×1000) to `public/images/team/` and set `photo: "/images/team/name.jpg"`. Remove `placeholder: true`. To hide the team section, empty the array.

---

## 5. Adding a case study

1. Copy `content/work/rubytes-website.mdx` to a new file, e.g. `content/work/acme-store.mdx`. The file name becomes the URL: `/work/acme-store`.
2. Put images in `public/work/acme-store/`. Use JPG/WebP at 1600×1000 (16:10). They're optimised automatically.
3. Fill in the front matter:

```yaml
---
title: "A faster storefront for Acme"
client: "Acme"
industry: "Retail"
category: "web" # ai | web | branding | marketing | media  (drives the /work filter)
services: ["web-app-development", "branding"] # slugs from content/services.ts
result: "One-line result shown on cards"
summary: "One or two sentences for the page intro and SEO."
cover:
  src: "/work/acme-store/cover.webp"
  alt: "Describe the image for screen readers"
gallery:
  - src: "/work/acme-store/1.webp"
    alt: "…"
challenge: "…"
solution: "…"
results:
  - "Real, verifiable result"
year: "2026"
featured: true # show on the home page (up to 3)
order: 1 # lower = earlier
---
Optional longer story in Markdown. Use <Figure src="…" alt="…" caption="…" /> for inline images.
```

4. Current work: four real Rubytes projects (`rubytes-website`, `follow-cash`, `lendvix`, `rubytes-brand-identity`) and two studio concepts (`chantha-ai-shopping-assistant`, `calicut-by-night`). Concepts have `concept: true`, which adds a "Concept" tag on cards and uses "The problem / Our concept / Highlights" headings. Work in progress uses `stage: "In development"`, which shows that text as the tag and a Status line, with "The problem / Our approach / Where it stands" headings. Update Lendvix's "Where it stands" as phases ship. Add `url` (and optional `urlLabel`) to show a live-link button, as on Follow Cash. Follow Cash screenshots come from a demo account (demo.followcash@rubytes.in) filled with sample data; retake them after visual changes such as the rename from "Where Is My Money?". Never present a concept as client work. As real client projects arrive, add them with `featured: true` and a low `order`, and retire concepts (delete the file and its `public/work/<slug>/` folder).
5. `sample: true` is still supported for drafts: it adds a visible "Sample" banner, sets `noindex`, and leaves the page out of the sitemap.

---

## 6. Adding a blog post

1. Create `content/blog/my-post-slug.mdx`:

```yaml
---
title: "Post title"
date: "2027-01-15"
excerpt: "One or two sentences shown on the listing and in search results."
cover:
  src: "/images/blog/my-post-slug.jpg" # 1600×1000 recommended
  alt: "Describe the image"
tags: ["AI", "Guides"]
author: "Rubytes"
---
Write in Markdown. Headings (##), lists, links, **bold**, > quotes all work.
<Note>Callout box</Note>
<Figure src="/images/blog/diagram.jpg" alt="…" caption="…" />
```

2. Reading time, the tag filter, the social image, `BlogPosting` structured data and the sitemap entry are all generated automatically.
3. Delete `content/blog/sample-how-to-brief-a-digital-studio.mdx` when you publish your first real post.

---

## 7. Testimonials and numbers

Both sections are **hidden until you add real data**. Don't add invented quotes or numbers.

- **Testimonials:** add entries to `content/testimonials.ts` (quote, name, role, company, optional avatar). Get written permission from each client. The section appears on the home page automatically.
- **Numbers band:** add real, verifiable stats to `content/stats.ts`, e.g. `{ value: 40, suffix: "+", label: "Projects delivered" }`. They count up when scrolled into view.

---

## 8. Logo and images

The official logo kit lives in `public/brand/`. To update it, replace a file with one of **exactly the same name**:

| File                                                                  | Used for                                                      |
| --------------------------------------------------------------------- | ------------------------------------------------------------- |
| `rubytes-logo-horizontal-dark.png` / `-light.png`                     | Header, mobile menu, social images (dark / light backgrounds) |
| `rubytes-logo-stacked-dark.png` / `-light.png`                        | Footer (the original stacked lockup)                          |
| `rubytes-mark-dark.png` / `-light.png`                                | About page ("A gem built from bytes")                         |
| `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Browser/app icons, structured-data logo                       |
| `rubytes-icon-ruby-1024.png`                                          | Spare: ruby-background app icon (not used by the site yet)    |

The stacked lockups and icons are the supplied files, trimmed. The horizontal lockup and the mark are cropped and resized from the supplied transparent stacked lockups (mark beside the wordmark, wordmark at 60% of the mark's height). No pixels are redrawn. If you have an official horizontal lockup, drop it in with the same name. If you replace one with a file of a different shape, update `width` and `height` in `components/ui/Logo.tsx`. The hero animation and the social-card gem are illustrations of the idea, not the logo.

---

## 9. Deploying to Vercel

1. **Push to GitHub.** Create an empty repo on GitHub (e.g. `rubytes-web`), then from this folder:
   ```bash
   git remote add origin https://github.com/<your-account>/rubytes-web.git
   git push -u origin main
   ```
2. **Import into Vercel.** Go to [vercel.com/new](https://vercel.com/new) → _Import Git Repository_ → choose `rubytes-web`. Vercel detects Next.js and pnpm automatically. Leave the build settings at their defaults.
3. **Add environment variables** before the first deploy: _Environment Variables_ → add every variable from [section 2](#2-environment-variables) for **Production** (and **Preview** if you want the form to work on preview links). Set `NEXT_PUBLIC_SITE_URL=https://www.rubytes.in`.
4. Click **Deploy**. Every push to `main` now redeploys automatically, and pull requests get preview URLs.
5. **Enable Analytics:** in the Vercel project → _Analytics_ tab → _Enable_. The site already includes the script; it only loads on Vercel.

To change env vars later: _Project → Settings → Environment Variables_, edit, then **redeploy** (Deployments → ⋯ → Redeploy), because `NEXT_PUBLIC_*` values are baked in at build time.

---

## 10. Connecting rubytes.in

1. In Vercel: _Project → Settings → Domains_ → add `rubytes.in` and `www.rubytes.in`. Make **`www.rubytes.in` the primary domain** and redirect `rubytes.in` → `www.rubytes.in`, to match `NEXT_PUBLIC_SITE_URL`.
2. At your domain registrar (GoDaddy, Hostinger, BigRock, Namecheap…), open **DNS management** and add the records Vercel shows. They're usually:

   | Type    | Name / Host | Value                  |
   | ------- | ----------- | ---------------------- |
   | `A`     | `@`         | `76.76.21.21`          |
   | `CNAME` | `www`       | `cname.vercel-dns.com` |

   Vercel sometimes shows newer, project-specific values. **If they differ, use exactly what the Domains page shows.** Remove any old `A`/`CNAME` records for `@` and `www` that point elsewhere (e.g. a parking page). Don't touch `MX` records if you already receive email on this domain.

3. Wait for DNS to propagate (minutes, occasionally a few hours). Vercel issues the HTTPS certificate automatically; the domain shows _Valid Configuration_ when ready.
4. _(Alternative)_ Point the domain's nameservers to Vercel (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`) and manage all DNS in Vercel. If you do this, recreate any existing email (MX/TXT) records there first.

---

## 11. Contact form: Google Sheets and email

Enquiries are not stored by the website itself. They go to one or both of these:

- **Google Sheet**: every enquiry is added as a row (date, name, email, phone, company, service, message, page).
- **Email via Resend**: an alert to `CONTACT_TO_EMAIL` and an automatic "thanks" reply to the visitor.

The visitor sees success if at least one of them works. Failures are logged in Vercel → Logs.

### Saving enquiries to Google Sheets (about 5 minutes)

1. Create a Google Sheet while signed in as the business account, e.g. "Rubytes enquiries".
2. In the Sheet: **Extensions → Apps Script**. Delete the sample code and paste the whole of [`docs/google-sheet-apps-script.gs`](docs/google-sheet-apps-script.gs).
3. In the pasted code, change `SECRET` to a long random phrase. Click **Save**.
4. Click **Deploy → New deployment**. For type, choose **Web app**. Set **Execute as: Me** and **Who has access: Anyone**, then **Deploy**. Approve the permission prompt (Google may show "unverified app": choose _Advanced → Go to project_; it's your own script).
5. Copy the **Web app URL** (ends in `/exec`).
6. In Vercel → Project → Settings → Environment Variables, add `GOOGLE_SHEET_WEBHOOK_URL` (the URL) and `GOOGLE_SHEET_SECRET` (the same phrase). **Redeploy**.
7. Send a test enquiry from the live site. An **Enquiries** tab with a header row appears in the Sheet.

"Anyone" access is needed so the website can reach the script, but the script only accepts requests that carry your secret. Text that starts with `=`, `+`, `-` or `@` is saved as plain text, so nobody can inject spreadsheet formulas.

If you later edit the script, use **Deploy → Manage deployments → Edit → Version: New version** so the URL stays the same.

### Setting up email (Resend)

1. Create a [Resend](https://resend.com) account → _Domains_ → _Add domain_ → `rubytes.in` (region close to India, e.g. Mumbai if offered).
2. Add the DNS records Resend shows (an `MX` and `TXT` for a `send` subdomain, plus a DKIM `TXT`) at your registrar, or in Vercel DNS. These don't interfere with your normal inbox.
3. Click **Verify**. When verified, create an API key → put it in `RESEND_API_KEY`.
4. Set `CONTACT_FROM_EMAIL` to an address on that domain, e.g. `Rubytes <noreply@rubytes.in>` (no mailbox needed), and `CONTACT_TO_EMAIL` to the inbox that should receive enquiries.
5. Test on the live site: submit the form. You should receive the enquiry (reply-to is set to the visitor), and the visitor gets the auto-reply: _"Thanks for contacting Rubytes, we'll reply within 1 business day."_

**Spam protection** is built in: a hidden honeypot field, a minimum time-to-submit check, server-side Zod validation, and a rate limit of 5 submissions per 10 minutes per IP. The rate limit is in-memory, so it's per server instance on Vercel. That's fine for most traffic. If you ever get heavy spam, switch `lib/rate-limit.ts` to a shared store such as Upstash Redis, or add Cloudflare Turnstile. Both mean adding a dependency.

---

## 12. Launch checklist: everything to replace

**Brand assets**

- [x] Logo files in `public/brand/` (see [section 8](#8-logo-and-images)).

**Contact details** (`lib/site-config.ts`)

- [x] `city`, `region`, `address`: Hilite Business Park, Calicut, Kerala (add `postalCode` if you want it shown)
- [x] `email`: rubytes.official@gmail.com
- [x] `phone` and `whatsapp`: +91 8606591725
- [x] `socials`: Instagram, LinkedIn, Facebook
- [x] `hours`: open 24 hours, every day
- [x] `mapEmbedUrl`: Google Maps search for Hilite Business Park, Calicut. For an exact pin, use Share → _Embed a map_ on your Google Business listing.

**Content**

- [ ] Case studies: swap concept projects for real client work as it comes in ([section 5](#5-adding-a-case-study))
- [ ] Blog: replace or delete `content/blog/sample-how-to-brief-a-digital-studio.mdx`
- [ ] Team: real names, roles and photos in `content/team.ts`, or empty the list to hide it
- [ ] Review every service in `content/services.ts`, especially **FAQ answers and the tools lists**, so they reflect what you actually offer and use
- [ ] Review `content/home.ts` and `content/about.ts` copy (e.g. "replies within 1 business day", "weekly updates", "fixed quote": keep only promises you can keep)
- [ ] Testimonials and numbers stay hidden until you add **real** ones
- [ ] Delete `public/placeholders/` once no content references it

**Legal**

- [ ] **Have `content/legal/privacy.mdx` and `terms.mdx` reviewed by a lawyer** (DPDP Act 2023 / IT Act). Fill in the retention period `[24 months]`, and the Grievance Officer name/email. Remove the "Starter text" notes and update the `updated` dates.

**Deployment**

- [ ] Vercel env vars set (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`, optional `NEXT_PUBLIC_GA_ID`)
- [ ] Google Sheet connected (section 11); a live form test adds a row
- [ ] Resend domain verified; live form test sends both emails
- [ ] Domain connected with HTTPS; `www` redirect chosen
- [ ] Vercel Analytics enabled; if using GA4, add a cookie notice if your lawyer advises one
- [ ] Submit `https://www.rubytes.in/sitemap.xml` in Google Search Console
- [ ] Check social previews with LinkedIn Post Inspector and an X/WhatsApp share once the real logo is in

---

## 13. Scripts and quality checks

```bash
pnpm dev            # local dev server
pnpm build          # production build (must pass with zero errors)
pnpm start          # serve the production build locally
pnpm lint           # ESLint
pnpm typecheck      # TypeScript only
pnpm format         # Prettier (with Tailwind class sorting)
```

Built to: WCAG AA contrast with the brand rules (Gold is never used for small text on light backgrounds), keyboard navigation with visible focus rings, `prefers-reduced-motion` support, semantic HTML, JSON-LD (Organization, ProfessionalService, WebSite, Service, FAQPage, BlogPosting, BreadcrumbList), per-page canonical URLs and Open Graph/Twitter images.

Lighthouse on a local production build (mobile, simulated throttling) scored Performance 89–99, Accessibility 100, Best Practices 100 and SEO 100. Sample pages score lower on SEO only because they are `noindex` on purpose. Real-world scores on Vercel's CDN are usually as good or better.
