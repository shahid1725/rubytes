import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "secondary-light" | "ghost" | "ivory";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex min-h-11 items-center justify-center gap-2 rounded-btn font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 ease-out-soft hover:-translate-y-px active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-ruby text-white hover:bg-garnet",
  /** Outline button for dark backgrounds. */
  secondary: "border border-ivory/25 text-ivory hover:border-ivory/60 hover:bg-ivory/5",
  /** Outline button for light backgrounds. */
  "secondary-light": "border border-onyx/20 text-onyx hover:border-onyx/60 hover:bg-onyx/[0.03]",
  ghost: "text-current hover:bg-current/5",
  /** Solid light button, for use on Ruby backgrounds. */
  ivory: "bg-ivory text-onyx hover:bg-white",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-13 px-7 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps & { href: string } & Omit<
    ComponentProps<typeof Link>,
    "href" | "className" | "children"
  >;
type ButtonAsButton = CommonProps & { href?: undefined } & Omit<
    ComponentProps<"button">,
    "className" | "children"
  >;

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

function Arrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="size-4 transition-transform duration-200 ease-out-soft group-hover/btn:translate-x-1"
    />
  );
}

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant, size, arrow, className, children } = props;
  const classes = buttonClasses({ variant, size, className });

  if (props.href !== undefined) {
    const { variant: _v, size: _s, arrow: _a, className: _c, children: _ch, href, ...rest } = props;
    void _v;
    void _s;
    void _a;
    void _c;
    void _ch;
    const isExternal = /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
          {arrow && <Arrow />}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
        {arrow && <Arrow />}
      </Link>
    );
  }

  const { variant: _v, size: _s, arrow: _a, className: _c, children: _ch, type = "button", ...rest } = props;
  void _v;
  void _s;
  void _a;
  void _c;
  void _ch;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
