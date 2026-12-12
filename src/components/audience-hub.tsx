import Link from "next/link";
import { audienceHubs, type HubAudience } from "@/data/hubs";

/** A hub of every page for one audience, grouped by topic. */
export function AudienceHub({ audience }: { audience: HubAudience }) {
  const hub = audienceHubs[audience];
  return (
    <section className="mt-12" aria-labelledby={`hub-${audience}`}>
      <h2 id={`hub-${audience}`} className="font-heading text-3xl tracking-tight text-foreground">
        {hub.heading}
      </h2>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {hub.groups.map((group) => (
          <div key={group.heading} className="rounded-xl border border-border bg-card p-4">
            <h3 className="text-xs font-semibold tracking-wide text-primary uppercase">{group.heading}</h3>
            <ul className="mt-3 space-y-2 text-sm leading-6">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-medium text-foreground hover:text-primary hover:underline">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
