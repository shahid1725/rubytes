import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Accessible accordion built on native <details>/<summary>:
 * keyboard and screen-reader friendly with zero JavaScript.
 */
export function Accordion({
  items,
  tone = "light",
  className,
}: {
  items: { question: string; answer: string }[];
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn("border-t", tone === "dark" ? "border-line-dark" : "border-line", className)}>
      {items.map((item, i) => (
        <details
          key={item.question}
          name="faq"
          open={i === 0}
          className={cn(
            "group border-b [&::details-content]:h-0 [&::details-content]:overflow-hidden [&::details-content]:transition-[height,content-visibility] [&::details-content]:transition-discrete [&::details-content]:duration-300 open:[&::details-content]:h-auto",
            tone === "dark" ? "border-line-dark" : "border-line",
          )}
        >
          <summary
            className={cn(
              "flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-h3 font-bold tracking-tightish [&::-webkit-details-marker]:hidden",
              tone === "dark" ? "text-ivory" : "text-onyx",
            )}
          >
            {item.question}
            <span
              aria-hidden="true"
              className={cn(
                "grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color] duration-200 group-open:rotate-45 group-open:border-ruby group-open:bg-ruby group-open:text-white",
                tone === "dark" ? "border-line-dark" : "border-line",
              )}
            >
              <Plus className="size-4" />
            </span>
          </summary>
          <p className={cn("max-w-[62ch] pr-12 pb-6", tone === "dark" ? "text-mist" : "text-stone")}>
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
