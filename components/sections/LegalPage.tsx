import { MDXContent } from "@/components/mdx/MDXContent";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { formatDate } from "@/lib/format";
import { getLegalDoc } from "@/lib/content";

export function LegalPage({ doc }: { doc: "privacy" | "terms" }) {
  const { title, updated, body } = getLegalDoc(doc);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: title }]}
        eyebrow="Legal"
        title={title}
        lead={`Last updated ${formatDate(updated)}`}
        className="pb-14 sm:pb-18"
      />
      <Section tone="light" aria-label={title} className="lg:py-24">
        <div className="mx-auto max-w-[68ch]">
          <MDXContent source={body} />
        </div>
      </Section>
    </>
  );
}
