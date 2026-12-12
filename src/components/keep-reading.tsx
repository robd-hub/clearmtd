import Link from "next/link";
import type { RelatedLink } from "@/data/launch-pages";
import { cn } from "@/lib/utils";

/** Related links at the end of a page. */
export function KeepReading({
  links,
  heading = "Keep reading",
  columns = 4,
  className,
}: {
  links: RelatedLink[];
  heading?: string;
  /** Four across on wide screens, or two for narrow pages. */
  columns?: 2 | 4;
  className?: string;
}) {
  return (
    <aside className={cn("mt-12", className)}>
      <h2 className="font-heading text-3xl tracking-tight text-foreground">{heading}</h2>
      <div className={cn("mt-4 grid gap-3 sm:grid-cols-2", columns === 4 && "lg:grid-cols-4")}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-xl border border-border bg-card p-4 hover:border-primary/40"
          >
            <span className="font-medium text-foreground">{link.title}</span>
            <span className="mt-1 block text-sm leading-6 text-muted-foreground">{link.description}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
