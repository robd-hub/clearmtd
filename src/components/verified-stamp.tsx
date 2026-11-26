import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function VerifiedStamp({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-primary uppercase",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-primary" aria-hidden />
      {siteConfig.verifiedLabel}
    </p>
  );
}
