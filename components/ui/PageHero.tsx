import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { cn } from "@/lib/cn";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-mist">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5 text-mist/60" />}
            {c.href ? (
              <Link href={c.href} className="link-draw hover:text-ivory">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ivory">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Dark hero used at the top of every inner page (keeps the header consistent). */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  aside,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-onyx pt-32 pb-18 text-ivory sm:pt-40 sm:pb-24",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="byte-pattern pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_80%_at_70%_20%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/3 right-[-15%] -z-10 aspect-square w-[min(760px,110vw)] rounded-full bg-[radial-gradient(circle,rgb(176_18_59/0.18),transparent_62%)]"
      />
      <Container className={cn(aside && "grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8")}>
        <div className={cn(aside && "lg:col-span-7")}>
          {crumbs && <Breadcrumbs items={crumbs} />}
          {eyebrow && (
            <div className={cn(crumbs ? "mt-10" : "")}>
              {typeof eyebrow === "string" ? <Eyebrow>{eyebrow}</Eyebrow> : eyebrow}
            </div>
          )}
          <h1 className="mt-5 max-w-[18ch] text-[clamp(2.5rem,1.6rem+3.6vw,4.5rem)] leading-[1.04] tracking-[-0.03em]">
            {title}
          </h1>
          {lead && <p className="mt-6 max-w-[38rem] text-lg/7 text-mist sm:text-xl/8">{lead}</p>}
          {children}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </Container>
    </section>
  );
}
