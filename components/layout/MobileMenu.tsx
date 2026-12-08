"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { buttonClasses } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { siteConfig, whatsappHref } from "@/lib/site-config";
import type { NavLink, NavService } from "./Header";

/** Full-screen accessible mobile menu with focus trap, Escape to close and scroll lock. */
export function MobileMenu({
  open,
  onClose,
  services,
  nav,
}: {
  open: boolean;
  onClose: () => void;
  services: NavService[];
  nav: NavLink[];
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-[60] flex animate-page-in flex-col overflow-y-auto bg-onyx text-ivory lg:hidden"
    >
      <div className="flex h-18 shrink-0 items-center justify-between px-5 sm:px-8">
        <Link href="/" onClick={onClose} aria-label="Rubytes home" className="-m-1 rounded-btn p-1">
          <Logo variant="dark" className="h-7" />
        </Link>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="-mr-2 grid size-11 place-items-center rounded-btn"
        >
          <X aria-hidden="true" className="size-6" />
        </button>
      </div>

      <nav aria-label="Mobile" className="flex-1 px-5 pt-4 pb-10 sm:px-8">
        <p className="font-mono text-eyebrow tracking-eyebrow text-gold uppercase">Services</p>
        <ul className="mt-3 divide-y divide-line-dark border-y border-line-dark">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                onClick={onClose}
                className="flex min-h-14 items-center gap-3 py-3"
              >
                <ServiceIcon name={s.icon} className="size-5 text-gold" />
                <span className="font-medium">{s.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-8 space-y-1">
          {[{ label: "All services", href: "/services" }, ...nav].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className="flex min-h-12 items-center font-display text-[1.75rem] font-bold tracking-tightish"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3">
          <Link href="/contact#quote" onClick={onClose} className={buttonClasses({ size: "lg" })}>
            Get a quote
          </Link>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ variant: "secondary", size: "lg" })}
          >
            <SocialIcon name="whatsapp" className="size-5" />
            Chat on WhatsApp
          </a>
        </div>

        <ul className="mt-10 flex gap-2">
          {siteConfig.socials.map((s) => (
            <li key={s.key}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-11 place-items-center rounded-btn border border-line-dark text-mist hover:text-ivory"
              >
                <SocialIcon name={s.key} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
