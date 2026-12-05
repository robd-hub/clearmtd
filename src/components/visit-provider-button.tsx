import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import type { Provider } from "@/data/providers";
import { getOutboundUrl, isAffiliateLink, outboundRel } from "@/lib/links";
import { cn } from "@/lib/utils";

/** Labelled outbound button to a provider's site, for the top of a profile page. */
export function VisitProviderButton({
  provider,
  className,
}: {
  provider: Provider;
  className?: string;
}) {
  const affiliate = isAffiliateLink(provider.id);

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <Button
        nativeButton={false}
        render={
          <a
            href={getOutboundUrl(provider.id, provider.url)}
            target="_blank"
            rel={outboundRel(provider.id)}
            data-provider={provider.id}
            data-link={affiliate ? "affiliate" : "direct"}
          />
        }
        size="touch"
      >
        Visit {provider.name}
        <ExternalLink aria-hidden />
      </Button>
      <span className="text-xs text-muted-foreground">{affiliate ? "Affiliate link" : "Direct link"}</span>
      {affiliate ? (
        <p className="w-full text-xs leading-5 text-muted-foreground">
          {siteConfig.affiliateNote}{" "}
          <Link href="/how-we-test#affiliate-links" className="font-medium text-primary hover:underline">
            How we rank
          </Link>
        </p>
      ) : null}
    </div>
  );
}
