import Link from "next/link";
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
        <Link href="/" className="group">
          <span className="font-heading text-2xl tracking-tight text-foreground">
            Clear<span className="text-primary">MTD</span>
          </span>
          <span className="mt-0.5 block text-[11px] tracking-wide text-muted-foreground uppercase">
            Independent UK guide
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
      <p className="border-t border-border px-4 py-2 text-center text-xs leading-5 text-muted-foreground sm:px-6">
        {siteConfig.disclosure}
      </p>
    </header>
  );
}
