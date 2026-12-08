import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentProps } from "react";
import { SmartImage } from "@/components/ui/SmartImage";

/** Image with caption for MDX: <Figure src="/images/x.jpg" alt="…" width={1600} height={1000} caption="…" /> */
function Figure({
  src,
  alt,
  width = 1600,
  height = 1000,
  caption,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}) {
  return (
    <figure className="my-10">
      <SmartImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 720px, 100vw"
        className="h-auto w-full rounded-btn border border-line"
      />
      {caption && <figcaption className="mt-3 text-sm text-stone">{caption}</figcaption>}
    </figure>
  );
}

function A({ href = "", ...rest }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...rest} />;
  if (href.startsWith("#")) return <a href={href} {...rest} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest} />;
}

/** Note box for MDX: <Note>…</Note> */
function Note({ children }: { children: React.ReactNode }) {
  return (
    <aside className="rounded-btn border border-line bg-white p-5 text-[0.9375rem] text-onyx">
      {children}
    </aside>
  );
}

const components = { a: A, Figure, Note };

/** Renders MDX source (from /content) as React Server Components. */
export function MDXContent({ source }: { source: string }) {
  return (
    <div className="prose-rubytes">
      <MDXRemote source={source} components={components} />
    </div>
  );
}
