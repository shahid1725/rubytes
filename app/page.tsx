import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <Section tone="dark" pattern className="pt-40">
      <Eyebrow>Home page (step b)</Eyebrow>
      <h1 className="mt-6 text-hero">Where every byte shines.</h1>
      <div className="mt-8 flex gap-3">
        <Button href="/contact#quote" arrow>
          Get a quote
        </Button>
        <Button href="/work" variant="secondary">
          View our work
        </Button>
      </div>
    </Section>
  );
}
