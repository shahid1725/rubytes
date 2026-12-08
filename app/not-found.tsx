import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

/** A broken gem: a few bytes are missing, and the spark has wandered off. */
function BrokenGem() {
  const rows = [[1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5], [2, 3, 4], [3]];
  const missing = new Set(["0-3", "1-5", "2-2", "3-4"]);
  return (
    <svg viewBox="0 0 220 180" className="h-auto w-56 sm:w-72" aria-hidden="true">
      {rows.flatMap((cols, r) =>
        cols.map((c) =>
          missing.has(`${r}-${c}`) ? (
            <rect
              key={`${r}-${c}`}
              x={10 + c * 28}
              y={30 + r * 28}
              width={22}
              height={22}
              rx={5}
              fill="none"
              stroke="#33292F"
              strokeDasharray="3 3"
            />
          ) : (
            <rect
              key={`${r}-${c}`}
              x={10 + c * 28}
              y={30 + r * 28}
              width={22}
              height={22}
              rx={5}
              fill={c < 3 ? "#B0123B" : "#6E0B26"}
            />
          ),
        ),
      )}
      <rect x={196} y={6} width={18} height={18} rx={4} fill="#C9A45C" transform="rotate(18 205 15)" />
    </svg>
  );
}

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-onyx pt-32 pb-24 text-ivory">
      <div
        aria-hidden="true"
        className="byte-pattern absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="mt-5 text-[clamp(2.5rem,1.6rem+3.6vw,4.5rem)] leading-[1.04] tracking-[-0.03em]">
            This byte went missing.
          </h1>
          <p className="mt-6 max-w-md text-lg/7 text-mist">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back to
            something that shines.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/" size="lg" arrow>
              Back to home
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Contact us
            </Button>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <BrokenGem />
        </div>
      </Container>
    </section>
  );
}
