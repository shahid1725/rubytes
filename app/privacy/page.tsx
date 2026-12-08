import { LegalPage } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How Rubytes collects, uses and protects personal data submitted through rubytes.in.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <LegalPage doc="privacy" />;
}
