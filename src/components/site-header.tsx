import Link from "next/link";
import { BadgerMark } from "@/components/badger-mark";
import { MobileNav } from "@/components/mobile-nav";
import { siteConfig } from "@/config/site";

const links = [
  { href: "/", label: "Finder" },
  { href: "/deadline-checker", label: "Deadlines" },
  { href: "/compare", label: "Compare" },
  { href: "/guides", label: "Guides" },
  { href: "/how-we-test", label: "How we test" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="h-1 bg-primary" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <BadgerMark className="size-10 shrink-0" />
          <span>
            <span className="font-heading text-2xl tracking-tight text-foreground">
              MTD<span className="text-primary">badger</span>
            </span>
            <span className="mt-0.5 block text-[11px] tracking-wide text-muted-foreground uppercase">
              Independent UK guide
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <MobileNav />
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-2 text-xs leading-5 text-muted-foreground sm:px-6">
          {siteConfig.shortDisclosure}{" "}
          <Link
            href="/how-we-test#affiliate-links"
            className="font-medium whitespace-nowrap text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
          >
            How we rank
          </Link>
        </p>
      </div>
    </header>
  );
}
