import Link from "next/link";
import { BadgerMark } from "@/components/badger-mark";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "/", label: "Finder" },
  { href: "/making-tax-digital-for-sole-traders", label: "Sole traders" },
  { href: "/making-tax-digital-for-landlords", label: "Landlords" },
  { href: "/deadline-checker", label: "Deadlines" },
  { href: "/compare", label: "Compare" },
  { href: "/guides", label: "Guides" },
  { href: "/how-we-test", label: "How we test" },
  { href: "/embed", label: "For accountants" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="h-1 bg-primary" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <BadgerMark className="shrink-0" />
          <span>
            <span className="font-heading text-2xl tracking-tight text-foreground">
              MTD<span className="text-primary">badger</span>
            </span>
            <span className="mt-0.5 block text-[11px] tracking-wide whitespace-nowrap text-muted-foreground uppercase">
              Independent UK guide
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-1">
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-2.5 py-2 text-sm font-medium whitespace-nowrap xl:px-3 text-foreground hover:bg-muted"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
