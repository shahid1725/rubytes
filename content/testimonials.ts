/**
 * Real client testimonials ONLY. The testimonials section stays hidden while this list is empty.
 * Get written permission from each client before publishing.
 *
 * Example:
 * {
 *   quote: "Rubytes rebuilt our site and …",
 *   name: "Full Name",
 *   role: "Founder",
 *   company: "Company",
 *   avatar: "/images/testimonials/full-name.jpg", // optional
 * },
 */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar?: string;
}

export const testimonials: Testimonial[] = [];
