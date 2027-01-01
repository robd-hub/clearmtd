"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * On phones, shows the first 10 rows of the features table with a button for
 * the rest. Every row stays in the page's HTML; wider screens show them all.
 */
export function FeatureGridFold({ count, children }: { count: number; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <div id={id} className={cn(!open && "max-sm:[&_tbody>tr:nth-child(n+11)]:hidden")}>
        {children}
      </div>
      {count > 10 ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="mt-4 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:text-primary sm:hidden"
        >
          {open ? "Show fewer tools" : `Show all ${count} tools`}
          <ChevronDown aria-hidden className={cn("size-4 transition-transform", open && "rotate-180")} />
        </button>
      ) : null}
    </>
  );
}
