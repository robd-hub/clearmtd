import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EarlyAccessForm } from "@/components/early-access-form";
import { JsonLd } from "@/components/json-ld";
import { TenantInboxExample } from "@/components/tenant-inbox-example";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const { path, formOn } = siteConfig.earlyAccess;
const title = "Tenant Inbox Early Access for Landlords";
const description =
  "Tenant Inbox reads your tenants’ emails and drafts a reply for you to check and send. It isn’t ready yet. Ask for early access and a free month.";

export const metadata: Metadata = pageMeta({ title, description, path });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Tenant Inbox", path },
];

const aims = [
  "Sort each message: a repair, a payment, a complaint or something else.",
  "Draft a reply using the rules you give it, such as how you handle repairs.",
  "Pick out anything urgent, such as a gas smell or a leak, so you see it first.",
  "Leave the decisions to you, such as refunds, deposits and anything legal.",
];

export default function TenantInboxPage() {
  if (!formOn) notFound();
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
        <div>
          <p className="text-sm font-semibold text-primary">An idea we are testing</p>
          <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
            Would an AI inbox help with your tenants?
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Tenant Inbox reads the emails your tenants send and drafts a reply to each one. Nothing goes to a tenant until you press send.
          </p>
          <p className="mt-3 text-lg leading-8 text-muted-foreground">
            We have an early version, but it isn’t ready for landlords to use. Tell us if you’d want it. If enough people do, we’ll get it ready and invite the first landlords to try it free for a month.
          </p>
          <div className="mt-6">
            <TenantInboxExample />
          </div>
          <h2 className="mt-8 font-heading text-2xl tracking-tight text-foreground">What it is meant to do</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-foreground">
            {aims.map((aim) => (
              <li key={aim}>{aim}</li>
            ))}
          </ul>
          <h2 className="mt-8 font-heading text-2xl tracking-tight text-foreground">What happens next</h2>
          <p className="mt-3 text-base leading-7 text-foreground">
            We’ll email you when we know whether the trial is going ahead, either way. If it does, we’ll tell you the monthly price before your free month starts, so you can decide.
          </p>
          <h2 className="mt-8 font-heading text-2xl tracking-tight text-foreground">Who is behind it</h2>
          <p className="mt-3 text-base leading-7 text-foreground">
            Tenant Inbox is our own product, made by {siteConfig.author.name}, who runs {siteConfig.name}. It is not tax software. It is not in our rankings and does not affect them.
          </p>
        </div>
        <section aria-labelledby="join" className="rounded-2xl border border-border bg-card p-5 sm:p-7">
          <h2 id="join" className="font-heading text-3xl tracking-tight text-foreground">
            Ask for early access
          </h2>
          <p className="mt-2 text-base leading-7 text-muted-foreground">Five quick questions. No card, and nothing to pay.</p>
          <EarlyAccessForm className="mt-5" />
        </section>
      </div>
    </div>
  );
}
