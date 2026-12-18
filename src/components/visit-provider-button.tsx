import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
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
            data-placement="profile-top"
          />
        }
        size="touch"
      >
        Visit {provider.name}
        <ExternalLink aria-hidden />
      </Button>
    </div>
  );
}
