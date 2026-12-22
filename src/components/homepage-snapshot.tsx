import Image from "next/image";
import type { Provider } from "@/data/providers";
import { homepageSnapshots, snapshotSize } from "@/data/homepage-snapshots";
import { getOutboundUrl, isAffiliateLink, outboundRel } from "@/lib/links";
import { cn } from "@/lib/utils";

const longDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Dated picture of a provider's own homepage, linked to their site. */
export function HomepageSnapshot({
  provider,
  className,
}: {
  provider: Provider;
  className?: string;
}) {
  const snapshot = homepageSnapshots[provider.id];
  if (!snapshot) return null;

  return (
    <figure className={cn("w-full max-w-md", className)}>
      <a
        href={getOutboundUrl(provider.id, snapshot.url)}
        target="_blank"
        rel={outboundRel(provider.id)}
        data-provider={provider.id}
        data-link={isAffiliateLink(provider.id) ? "affiliate" : "direct"}
        data-placement="profile-snapshot"
        className="block overflow-hidden rounded-xl border border-border bg-card hover:border-primary/40"
      >
        <Image
          src={`/homepages/${provider.id}.webp`}
          alt={`${provider.name} website homepage`}
          width={snapshotSize.width}
          height={snapshotSize.height}
          sizes="(min-width: 1024px) 352px, (min-width: 480px) 448px, 100vw"
          className="h-auto w-full"
        />
      </a>
      <figcaption className="mt-2 text-sm text-muted-foreground">
        {provider.name}’s homepage on{" "}
        <time dateTime={snapshot.date}>{longDate.format(new Date(snapshot.date))}</time>
      </figcaption>
    </figure>
  );
}
