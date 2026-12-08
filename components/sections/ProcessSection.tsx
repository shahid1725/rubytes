import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { process as defaultProcess } from "@/content/home";
import { ProcessSteps } from "./Process";

export function ProcessSection({
  index = "04",
  eyebrow = defaultProcess.eyebrow,
  title = defaultProcess.title,
  lead = defaultProcess.lead,
  steps = defaultProcess.steps,
}: {
  index?: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  steps?: { title: string; description: string }[];
}) {
  return (
    <Section tone="dark" pattern aria-labelledby="process-title">
      <Reveal className="max-w-2xl">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 id="process-title" className="mt-4 text-display">
          {title}
        </h2>
        <p className="mt-5 text-lg/7 text-mist">{lead}</p>
      </Reveal>
      <div className="mt-14 lg:mt-24">
        <ProcessSteps steps={steps} />
      </div>
    </Section>
  );
}
