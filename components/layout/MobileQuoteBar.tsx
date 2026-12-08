"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/** Sticky bottom "Get a quote" bar on phones (the header button takes over from 640px). Hidden on the contact page. */
export function MobileQuoteBar() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-dark bg-onyx/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <p className="hidden min-w-0 flex-1 truncate text-sm text-mist min-[420px]:block">
          {siteConfig.replyPromise}
        </p>
        <Link
          href="/contact#quote"
          className="group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-btn bg-ruby px-5 font-medium text-white transition-colors hover:bg-garnet min-[420px]:flex-none"
        >
          Get a quote
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
