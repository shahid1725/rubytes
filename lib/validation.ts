import { z } from "zod";
import { services } from "@/content/services";

/** Budget options shown in the contact form. Edit labels here. */
export const budgetOptions = ["Under ₹50k", "₹50k–2L", "₹2L–5L", "₹5L+", "Not sure"] as const;

/** Service options shown in the contact form (from content/services.ts). */
const [firstTitle, ...otherTitles] = services.map((s) => s.title);
export const serviceOptions: [string, ...string[]] = [
  firstTitle,
  ...otherTitles,
  "Something else / not sure",
];

const optionalText = (max: number) =>
  z.string().trim().max(max, `Please keep this under ${max} characters`).optional().or(z.literal(""));

/** Shared by the contact form (client) and /api/contact (server). */
export const contactSchema = z.object({
  name: z
    .string({ error: "Please enter your name" })
    .trim()
    .min(2, "Please enter your name")
    .max(100, "That name looks a bit long"),
  email: z.email("Please enter a valid email address").max(200),
  phone: optionalText(30).refine(
    (v) => !v || /^\+?[\d\s()-]{7,20}$/.test(v),
    "Please enter a valid phone number, e.g. +91 98765 43210",
  ),
  company: optionalText(120),
  service: z.enum(serviceOptions, { error: "Please choose a service" }),
  budget: z.enum(budgetOptions, { error: "Please choose a budget range" }),
  message: z
    .string({ error: "Tell us a little about your project" })
    .trim()
    .min(10, "Tell us a little more (at least 10 characters)")
    .max(5000, "Please keep your message under 5,000 characters"),
  consent: z.literal(true, { error: "Please agree so we can reply to you" }),
  /** Honeypot: must stay empty. Bots tend to fill every field. */
  website: z.string().max(0).optional().or(z.literal("")),
  /** Milliseconds the form was open before submit (bot check). */
  elapsed: z.number().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
