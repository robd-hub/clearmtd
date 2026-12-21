import Link from "next/link";
import { TenantInboxExample } from "@/components/tenant-inbox-example";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Box for Tenant Inbox, the owner's own product. Keep it off the ranking
 * pages, and always say that it is our own.
 */
export function EarlyAccessBox({ className }: { className?: string }) {
  if (!siteConfig.earlyAccess.formOn) return null;
  return (
    <section
      aria-labelledby="tenant-inbox-box"
      className={cn(
        "grid items-center gap-8 rounded-2xl border border-border bg-card p-5 sm:p-7 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]",
        className,
      )}
    >
      <div>
        <p className="text-sm font-semibold text-primary">Our own product, not tax software</p>
        <h2 id="tenant-inbox-box" className="mt-2 font-heading text-3xl tracking-tight text-balance text-foreground">
          Spend too long answering tenants?
        </h2>
        <p className="mt-3 text-base leading-7 text-foreground">
          We are working on Tenant Inbox. It reads your tenants’ emails and drafts a reply to each one. You check it and press send.
        </p>
        <p className="mt-3 text-base leading-7 text-foreground">
          It isn’t ready yet. If enough landlords want it, the first ones will get a free month.
        </p>
        <Link
          href={siteConfig.earlyAccess.path}
          className="mt-5 inline-flex h-11 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Ask for early access
        </Link>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Tenant Inbox is made by the people who run {siteConfig.name}. It is not in our software rankings and does not affect them.
        </p>
      </div>
      <TenantInboxExample />
    </section>
  );
}
