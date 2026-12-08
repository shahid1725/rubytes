/**
 * Team members shown on /about. PLACEHOLDERS: replace with real people (or empty the list to hide the section).
 * Photos: put portrait images (4:5, at least 800×1000) in /public/images/team/ and set `photo`.
 */

export interface TeamMember {
  name: string;
  role: string;
  photo?: string;
  linkedin?: string;
  placeholder?: boolean;
}

export const team: TeamMember[] = [
  { name: "[Founder name]", role: "Founder & Creative Director", placeholder: true },
  { name: "[Team member]", role: "Lead Engineer", placeholder: true },
  { name: "[Team member]", role: "Brand & Visual Designer", placeholder: true },
  { name: "[Team member]", role: "Marketing Strategist", placeholder: true },
];
