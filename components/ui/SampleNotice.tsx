import { Container } from "./Container";

/** Visible banner on placeholder content so it never ships unnoticed. */
export function SampleNotice({ what }: { what: string }) {
  return (
    <div className="border-b border-gold/30 bg-gold/10">
      <Container className="py-3 font-mono text-[0.75rem] tracking-[0.08em] text-onyx uppercase">
        Sample {what}: placeholder text and images. Replace before launch.
      </Container>
    </div>
  );
}
