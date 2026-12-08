import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Sparkle } from "@/components/ui/Sparkle";
import { CTABand } from "@/components/sections/CTABand";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { workCategories } from "@/content/services";
import { getAllWork } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { toCard } from "@/lib/work";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Case studies from Rubytes: AI solutions, websites and apps, brand identities, marketing campaigns and media production.",
  path: "/work",
});

export default function WorkPage() {
  const items = getAllWork().map((w) => ({ ...toCard(w), category: w.category }));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        eyebrow="Selected work"
        title={
          <>
            Small bytes,{" "}
            <span className="inline-flex items-center gap-3">
              brilliant results.
              <Sparkle glow className="size-3.5" />
            </span>
          </>
        }
        lead="A selection of projects across AI, web & apps, branding, marketing and media."
      />
      <Section tone="light" aria-label="Case studies" className="pt-12 sm:pt-16 lg:pt-20">
        <WorkGrid items={items} filters={workCategories.map((c) => ({ key: c.key, label: c.label }))} />
      </Section>
      <CTABand />
    </>
  );
}
