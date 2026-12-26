"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MoveRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Wraps a wide table so that, when it does not fit, people can see there is
 * more to the side: a "Swipe for more" hint above it and a fade on the edge
 * that still has hidden columns. Both appear only once the page has measured
 * the table, so a table that fits never shows them.
 */
export function ScrollTable({
  children,
  className,
  label = "Swipe sideways to see more columns",
  surface = "background",
}: {
  children: ReactNode;
  className?: string;
  label?: string;
  /** The table's own background, so the edge fade matches it. */
  surface?: "background" | "card";
}) {
  const fadeFrom = surface === "card" ? "from-card" : "from-background";
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<{ overflow: boolean; atStart: boolean; atEnd: boolean } | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = () => {
      const max = element.scrollWidth - element.clientWidth;
      setState({
        overflow: max > 1,
        atStart: element.scrollLeft <= 1,
        atEnd: element.scrollLeft >= max - 1,
      });
    };
    update();
    element.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => {
      element.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const showHint = state?.overflow ?? false;

  return (
    // min-w-0 lets the table scroll inside its own box when this sits in a grid or
    // flex row. "relative" on the scroller keeps screen-reader-only text in the
    // table from widening the page.
    <div className={cn("min-w-0", className)}>
      {showHint ? (
        <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          {label}
          <MoveRight aria-hidden className="size-4 text-primary motion-safe:animate-pulse" />
        </p>
      ) : null}
      <div className="relative">
        <div ref={ref} className={cn("relative overflow-x-auto rounded-xl border border-border", surface === "card" && "bg-card")}>
          {children}
        </div>
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-px left-px w-12 rounded-l-xl bg-gradient-to-r to-transparent transition-opacity",
            fadeFrom,
            state?.overflow && !state.atStart ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-px right-px w-16 rounded-r-xl bg-gradient-to-l to-transparent transition-opacity",
            fadeFrom,
            state?.overflow && !state.atEnd ? "opacity-100" : "opacity-0",
          )}
        />
      </div>
    </div>
  );
}
