import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** "Written by" line with a small photo, linking to the bio on /about. */
export function AuthorByline({ className }: { className?: string }) {
  const { author } = siteConfig;
  return (
    <p className={cn("inline-flex items-center gap-2 text-sm text-muted-foreground", className)}>
      <Image
        src={author.photo}
        alt=""
        width={28}
        height={28}
        className="size-7 rounded-full object-cover"
      />
      <span>
        Written by{" "}
        <Link
          href={`/about#${author.aboutAnchor}`}
          className="font-medium text-foreground underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
        >
          {author.name}
        </Link>
      </span>
    </p>
  );
}
