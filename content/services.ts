/**
 * Services content. Edit any text here: every service page is generated from this file.
 * The order of this array is the order used across the site.
 */

export type WorkCategory = "ai" | "web" | "branding" | "marketing" | "media";

export type ServiceIconKey = "ai" | "web" | "branding" | "marketing" | "media";

export interface Service {
  slug: string;
  title: string;
  /** Short name used in menus and filters. */
  shortTitle: string;
  category: WorkCategory;
  icon: ServiceIconKey;
  /** One line, shown on cards. */
  summary: string;
  /** Hero headline on the service page. Keep it short. */
  headline: string;
  /** Hero sub-copy. One or two sentences. */
  intro: string;
  /** SEO description (≈150 characters). */
  metaDescription: string;
  included: { title: string; description: string }[];
  process: { title: string; description: string }[];
  deliverables: string[];
  tools: string[];
  faqs: { question: string; answer: string }[];
}

export const services: Service[] = [
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    shortTitle: "AI",
    category: "ai",
    icon: "ai",
    summary: "Assistants, automations and AI tools that save your team real hours.",
    headline: "Practical AI, built into how you already work.",
    intro:
      "We design and ship AI that solves a specific business problem: answering customers, moving data, drafting content. No hype, just useful systems your team will actually use.",
    metaDescription:
      "AI chatbots, workflow automation, AI content tools and custom integrations for startups and growing businesses. Practical AI by Rubytes.",
    included: [
      {
        title: "Chatbots & AI assistants",
        description:
          "Website and WhatsApp assistants trained on your content, with clean hand-off to a human.",
      },
      {
        title: "Workflow automation",
        description: "Connect your tools and remove repetitive copy-paste work across teams.",
      },
      {
        title: "AI content tools",
        description: "Internal tools that draft, summarise and repurpose content in your brand voice.",
      },
      {
        title: "Custom AI integrations",
        description: "Add language, vision or search capabilities to your existing product or CRM.",
      },
      {
        title: "Data dashboards",
        description: "Live dashboards that turn scattered data into clear weekly decisions.",
      },
    ],
    process: [
      { title: "Discover", description: "Map the workflow, the data and where AI genuinely helps." },
      { title: "Prototype", description: "A working proof of concept on your real data, fast." },
      { title: "Build", description: "Production-grade system with guardrails, logging and access control." },
      { title: "Launch", description: "Roll out to your team with training and clear documentation." },
      { title: "Improve", description: "Measure usage and quality, then refine prompts and flows." },
    ],
    deliverables: [
      "Working AI assistant or automation in production",
      "Admin access and usage logs",
      "Prompt and knowledge-base documentation",
      "Team walkthrough and handover session",
      "Post-launch support window",
    ],
    tools: [
      "OpenAI",
      "Anthropic Claude",
      "Google Gemini",
      "LangChain",
      "n8n",
      "Make",
      "Zapier",
      "Python",
      "Supabase",
      "Looker Studio",
    ],
    faqs: [
      {
        question: "Do we need a lot of data to start?",
        answer:
          "No. Most assistants start with the documents, FAQs and pages you already have. We help you organise what exists before adding anything new.",
      },
      {
        question: "Is our data safe?",
        answer:
          "We use providers and settings that do not train on your data, restrict access by role, and agree on what is stored and for how long before we build.",
      },
      {
        question: "Will the chatbot make things up?",
        answer:
          "We ground answers in your approved content, set clear limits on what the assistant can say, and route anything uncertain to a person.",
      },
      {
        question: "Can it work on WhatsApp?",
        answer:
          "Yes. We can connect assistants to the WhatsApp Business Platform, your website, or internal tools like Slack.",
      },
      {
        question: "How is pricing structured?",
        answer:
          "A fixed project fee for the build, plus the AI provider's usage costs billed transparently. We estimate usage before you commit.",
      },
    ],
  },
  {
    slug: "web-app-development",
    title: "Web & App Development",
    shortTitle: "Web & Apps",
    category: "web",
    icon: "web",
    summary: "Fast, secure websites, stores and apps engineered to convert and scale.",
    headline: "Websites and apps that feel as good as they look.",
    intro:
      "From a sharp business site to a full product, we design and engineer fast, accessible, secure experiences, then keep them running smoothly.",
    metaDescription:
      "Business websites, e-commerce, web apps, mobile apps and payment integration, designed and engineered by Rubytes for speed, security and growth.",
    included: [
      {
        title: "Business websites",
        description: "Premium marketing sites that load fast, rank well and are easy to update.",
      },
      {
        title: "E-commerce",
        description: "Online stores with smooth checkout, inventory and order management.",
      },
      {
        title: "Web apps",
        description: "Dashboards, portals and SaaS products with clean architecture.",
      },
      {
        title: "Mobile apps",
        description: "Cross-platform iOS and Android apps from a single codebase.",
      },
      {
        title: "Payment gateway integration",
        description: "Razorpay, Stripe, UPI and subscription billing set up correctly.",
      },
      {
        title: "Maintenance",
        description: "Updates, monitoring, backups and small improvements every month.",
      },
    ],
    process: [
      { title: "Discover", description: "Goals, users, content and the technical requirements." },
      { title: "Design", description: "Wireframes, then high-fidelity UI with a reusable design system." },
      { title: "Build", description: "Clean, typed, tested code with weekly preview links." },
      { title: "Launch", description: "Performance, SEO and accessibility checks, then go live." },
      { title: "Grow", description: "Analytics, iteration and ongoing maintenance." },
    ],
    deliverables: [
      "Responsive website or app in production",
      "Source code in your own repository",
      "CMS or content-editing setup where needed",
      "Analytics and SEO foundations",
      "Handover documentation",
    ],
    tools: [
      "Next.js",
      "React",
      "React Native",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Shopify",
      "WordPress",
      "Razorpay",
      "Stripe",
      "Vercel",
      "Figma",
    ],
    faqs: [
      {
        question: "Will I be able to edit the website myself?",
        answer:
          "Yes. We set up the right editing approach for your team, from a simple CMS to structured content files, and walk you through it.",
      },
      {
        question: "Do you build both iOS and Android apps?",
        answer:
          "Yes. We usually build cross-platform with React Native so you get both from one codebase, and go native only when the product needs it.",
      },
      {
        question: "Who owns the code?",
        answer: "You do. Code lives in a repository under your account from day one.",
      },
      {
        question: "Can you redesign our existing site?",
        answer:
          "Yes. We audit what works today, keep your SEO value with proper redirects, and rebuild on a faster foundation.",
      },
      {
        question: "Do you offer maintenance after launch?",
        answer:
          "Yes. Monthly maintenance covers updates, monitoring, backups and small improvements, with a clear scope.",
      },
    ],
  },
  {
    slug: "branding",
    title: "Branding",
    shortTitle: "Branding",
    category: "branding",
    icon: "branding",
    summary: "Identities with a clear idea at the core, built to stay consistent everywhere.",
    headline: "A brand people remember, and trust.",
    intro:
      "We find the idea at the heart of your business and turn it into a name, a look and a voice that works on every screen, shelf and story.",
    metaDescription:
      "Logo and identity design, brand books, naming, taglines, packaging and social media kits by Rubytes, a digital studio in India.",
    included: [
      { title: "Logo & identity", description: "Logo, colour, typography and a visual system that scales." },
      { title: "Brand books", description: "Clear guidelines so every team and partner stays on-brand." },
      {
        title: "Naming & taglines",
        description: "Names and lines that are distinctive, memorable and available.",
      },
      { title: "Packaging", description: "Packaging that stands out on the shelf and in the unboxing." },
      { title: "Social media kits", description: "Templates and assets that keep your feed consistent." },
    ],
    process: [
      { title: "Discover", description: "Workshops on audience, competitors and what makes you different." },
      { title: "Define", description: "Positioning, personality and the core brand idea." },
      { title: "Design", description: "Identity routes, refined into one strong system." },
      { title: "Deliver", description: "Final files, guidelines and ready-to-use templates." },
      { title: "Support", description: "Help rolling the brand out across every touchpoint." },
    ],
    deliverables: [
      "Logo suite in all formats (SVG, PNG, PDF)",
      "Colour, type and icon system",
      "Brand guidelines (PDF)",
      "Stationery and social templates",
      "Packaging artwork, if in scope",
    ],
    tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Blender"],
    faqs: [
      {
        question: "How many logo options will we see?",
        answer:
          "We present a small number of considered directions, each with a clear rationale, then refine one together. Focus beats volume.",
      },
      {
        question: "Can you refresh our existing brand instead of starting over?",
        answer: "Yes. Often a refresh keeps the recognition you have built while fixing what holds it back.",
      },
      {
        question: "Do you check if a name is available?",
        answer:
          "We run initial domain and social-handle checks and basic searches. Formal trademark clearance should be done with a trademark attorney.",
      },
      {
        question: "Do we get the source files?",
        answer: "Yes. You receive editable source files and full usage rights for the final work.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Marketing",
    category: "marketing",
    icon: "marketing",
    summary: "Social, search and paid campaigns run with clear goals and honest reporting.",
    headline: "Marketing that earns attention, and results.",
    intro:
      "We plan, create and run campaigns across social, search and ads, with clear goals, careful budgets and reports that tell you what to do next.",
    metaDescription:
      "Social media management, SEO, Google and Meta ads, content strategy and analytics for growing businesses. Digital marketing by Rubytes.",
    included: [
      {
        title: "Social media management",
        description: "Planning, content and community for your key channels.",
      },
      { title: "SEO", description: "Technical fixes, content and local SEO that build lasting traffic." },
      { title: "Google & Meta ads", description: "Performance campaigns with tight targeting and testing." },
      { title: "Content strategy", description: "Themes, calendars and formats that fit your audience." },
      { title: "Analytics & reporting", description: "Simple monthly reports focused on what matters." },
    ],
    process: [
      { title: "Audit", description: "Where you are today: channels, content, competitors, tracking." },
      { title: "Plan", description: "Goals, audiences, channels, budget and a content calendar." },
      { title: "Create", description: "Posts, ads, landing pages and articles in your brand style." },
      { title: "Run", description: "Publish, manage, test and optimise every week." },
      { title: "Report", description: "Clear monthly insights and next steps." },
    ],
    deliverables: [
      "Marketing strategy and content calendar",
      "Creative for posts and ads",
      "Campaign setup and management",
      "Tracking and conversion setup",
      "Monthly performance report",
    ],
    tools: [
      "Meta Ads Manager",
      "Google Ads",
      "Google Analytics 4",
      "Google Search Console",
      "Semrush",
      "Canva",
      "Later",
      "Looker Studio",
    ],
    faqs: [
      {
        question: "Do you guarantee results?",
        answer:
          "No honest agency can guarantee specific numbers. We commit to clear goals, disciplined testing and transparent reporting.",
      },
      {
        question: "Is ad spend included in your fee?",
        answer:
          "No. Ad spend is paid directly to the platforms from your account, so you always see exactly where it goes.",
      },
      {
        question: "Which platforms should we be on?",
        answer:
          "Wherever your customers already spend time. We recommend fewer channels done well over being everywhere.",
      },
      {
        question: "How soon will we see results from SEO?",
        answer:
          "SEO compounds over months, not days. Paid campaigns can bring traffic sooner; we usually combine both.",
      },
      {
        question: "Do we need a long contract?",
        answer:
          "We work on clear monthly scopes. We'll suggest a minimum period only where the work genuinely needs it.",
      },
    ],
  },
  {
    slug: "media-production",
    title: "Media Production",
    shortTitle: "Media",
    category: "media",
    icon: "media",
    summary: "Photography, reels and motion that make your product impossible to scroll past.",
    headline: "Visuals that stop the scroll.",
    intro:
      "Product photography, reels, brand films and motion graphics, planned around where they will be seen and crafted to look premium on every screen.",
    metaDescription:
      "Product and brand photography, reels and video, motion graphics and editing by Rubytes, a digital studio in India.",
    included: [
      {
        title: "Product & brand photography",
        description: "Clean product shots and lifestyle imagery with consistent styling.",
      },
      { title: "Reels & video", description: "Short-form content and brand films built for social." },
      { title: "Motion graphics", description: "Animated explainers, logo animations and UI motion." },
      { title: "Editing", description: "Colour, sound and pacing that make footage feel finished." },
    ],
    process: [
      { title: "Brief", description: "Goals, platforms, references and the story to tell." },
      { title: "Pre-production", description: "Concept, script, shot list, props and locations." },
      { title: "Shoot", description: "Efficient, well-planned production days." },
      { title: "Post-production", description: "Edit, grade, sound, motion and revisions." },
      { title: "Deliver", description: "Files exported for every platform and format." },
    ],
    deliverables: [
      "Edited photos in web and print resolutions",
      "Reels and videos in platform-ready formats",
      "Motion graphics and animated assets",
      "Raw footage on request",
      "Usage rights for agreed channels",
    ],
    tools: ["Adobe Premiere Pro", "DaVinci Resolve", "After Effects", "Lightroom", "Photoshop", "Blender"],
    faqs: [
      {
        question: "Do you shoot on location or in a studio?",
        answer: "Both. We plan the setup that best suits the product, the story and the budget.",
      },
      {
        question: "Can you shoot content for a whole month at once?",
        answer:
          "Yes. Batch shoots are efficient: we plan a month of content and capture it in one or two days.",
      },
      {
        question: "Do you provide models and props?",
        answer: "We can source talent, props and styling as part of pre-production, quoted transparently.",
      },
      {
        question: "How many revisions are included?",
        answer: "Each project includes defined revision rounds, agreed upfront in the proposal.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const workCategories: { key: WorkCategory | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ai", label: "AI" },
  { key: "web", label: "Web & Apps" },
  { key: "branding", label: "Branding" },
  { key: "marketing", label: "Marketing" },
  { key: "media", label: "Media" },
];
