import { LegalPage } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of use",
  description: "Terms that apply to your use of the Rubytes website.",
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage doc="terms" />;
}
