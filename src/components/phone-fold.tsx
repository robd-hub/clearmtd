"use client";

import { ChevronDown } from "lucide-react";
import { Children, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Written out in full so Tailwind can see each class. */
const foldClass = {
  4: "max-sm:[&>*:nth-child(n+5)]:hidden",
  6: "max-sm:[&>*:nth-child(n+7)]:hidden",
} as const;

/**
 * A long list that shows its first few items on phones, with a button for the
 * rest. Every item stays in the page's HTML (only hidden with CSS), so search
 * engines still see it, and wider screens always show the whole list.
 */
export function PhoneFold({
  as: List = "div",
  limit,
  noun,
  className,
  children,
}: {
  as?: "div" | "ul";
  limit: keyof typeof foldClass;
  /** What the list holds, for the button: "Show all 26 tools". */
  noun: string;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const list = useRef<HTMLElement | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const count = Children.count(children);

  function toggle() {
    const next = !open;
    setOpen(next);
    // Wait for the list to change size, then keep the reader's place.
    requestAnimationFrame(() => {
      if (next) {
        // Keyboard and screen reader users carry on from the first new item.
        const item = list.current?.children[limit];
        const target = item?.matches("a, button") ? item : item?.querySelector("a, button");
        (target as HTMLElement | null | undefined)?.focus({ preventScroll: true });
      } else {
        button.current?.scrollIntoView({ block: "center" });
      }
    });
  }

  return (
    <>
      <List
        id={id}
        ref={(node: HTMLElement | null) => {
          list.current = node;
        }}
        className={cn(className, !open && foldClass[limit])}
      >
        {children}
      </List>
      {count > limit ? (
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={toggle}
          className="mt-4 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:text-primary sm:hidden"
        >
          {open ? `Show fewer ${noun}` : `Show all ${count} ${noun}`}
          <ChevronDown aria-hidden className={cn("size-4 transition-transform", open && "rotate-180")} />
        </button>
      ) : null}
    </>
  );
}
