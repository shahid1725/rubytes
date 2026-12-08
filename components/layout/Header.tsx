"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { buttonClasses } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { MobileMenu } from "./MobileMenu";
import type { ServiceIconKey } from "@/content/services";

export type NavService = { slug: string; title: string; summary: string; icon: ServiceIconKey };
export type NavLink = { label: string; href: string };

export function Header({ services, nav }: { services: NavService[]; nav: NavLink[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  // Solid after scroll; hide on scroll down, show on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > 160);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setServicesOpen(false);
    setMobileOpen(false);
  }

  // Close services panel on outside click / Escape.
  useEffect(() => {
    if (!servicesOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        servicesButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  const openOnHover = useCallback(() => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setServicesOpen(true);
  }, []);
  const closeOnLeave = useCallback(() => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setServicesOpen(false), 160);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const solid = scrolled || servicesOpen;

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[70] -translate-y-24 rounded-btn bg-gold px-4 py-2 font-medium text-onyx focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 text-ivory transition-[transform,background-color,border-color] duration-300 ease-out-soft",
          solid
            ? "border-b border-line-dark/80 bg-onyx/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
          hidden && !servicesOpen && !mobileOpen ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div className="mx-auto flex h-18 w-full max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" className="-m-1 shrink-0 rounded-btn p-1" aria-label="Rubytes home">
            <Logo variant="dark" priority className="h-7 sm:h-8" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              <li>
                <div
                  ref={servicesRef}
                  className="relative"
                  onPointerEnter={openOnHover}
                  onPointerLeave={closeOnLeave}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false);
                  }}
                >
                  <button
                    ref={servicesButtonRef}
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls={panelId}
                    onClick={() => setServicesOpen((v) => !v)}
                    className={cn(
                      "inline-flex h-11 items-center gap-1 rounded-btn px-3.5 text-[0.9375rem] font-medium transition-colors hover:text-white",
                      isActive("/services") ? "text-white" : "text-ivory/80",
                    )}
                  >
                    Services
                    <ChevronDown
                      aria-hidden="true"
                      className={cn("size-4 transition-transform duration-200", servicesOpen && "rotate-180")}
                    />
                  </button>
                  <div
                    id={panelId}
                    hidden={!servicesOpen}
                    className="absolute top-full left-1/2 w-[640px] -translate-x-1/2 pt-3"
                  >
                    <div className="rounded-card border border-line-dark bg-onyx p-3">
                      <ul className="grid grid-cols-2 gap-1">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              className="group flex gap-3 rounded-btn p-3 transition-colors hover:bg-onyx-soft"
                            >
                              <span className="grid size-10 shrink-0 place-items-center rounded-btn border border-line-dark text-gold transition-colors group-hover:border-ruby/60">
                                <ServiceIcon name={s.icon} className="size-5" />
                              </span>
                              <span>
                                <span className="block font-medium text-ivory">{s.title}</span>
                                <span className="mt-0.5 block text-sm/5 text-mist">{s.summary}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            href="/services"
                            className="group flex h-full items-center justify-between gap-3 rounded-btn border border-line-dark p-3 pl-4 text-ivory transition-colors hover:border-ruby/60"
                          >
                            <span className="font-mono text-eyebrow tracking-eyebrow text-gold uppercase">
                              All services
                            </span>
                            <ArrowRight
                              aria-hidden="true"
                              className="size-4 transition-transform group-hover:translate-x-1"
                            />
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "inline-flex h-11 items-center rounded-btn px-3.5 text-[0.9375rem] font-medium transition-colors hover:text-white",
                      isActive(item.href) ? "text-white" : "text-ivory/80",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <Link href="/contact#quote" className={buttonClasses()}>
                Get a quote
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="-mr-2 grid size-11 place-items-center rounded-btn text-ivory lg:hidden"
            >
              <Menu aria-hidden="true" className="size-6" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} services={services} nav={nav} />
    </>
  );
}
