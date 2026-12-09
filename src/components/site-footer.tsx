import Link from "next/link";
import { siteConfig } from "@/config/site";
import { comparisonPages, guidePages, segmentPages } from "@/data/launch-pages";

export function SiteFooter() {
  const columns = [
    {
      title: "Find software",
      links: [
        { href: "/", label: "Software finder" },
        { href: "/making-tax-digital-for-sole-traders", label: "MTD for sole traders" },
        { href: "/making-tax-digital-for-landlords", label: "MTD for landlords" },
        { href: "/deadline-checker", label: "Start-date checker" },
        { href: "/compare", label: "Compare up to 3" },
        { href: "/software", label: "Software A to Z" },
        { href: "/how-we-test", label: "How we test" },
        { href: "/badger-score", label: "How the Badger Score works" },
        { href: "/take-home-pay-calculator", label: "Take-home pay calculator" },
        { href: "/what-to-charge-calculator", label: "What to charge calculator" },
        { href: "/quarterly-totals-template", label: "Free quarterly spreadsheet" },
        { href: "/embed", label: "Embed the checker" },
        { href: "/guides", label: "All guides" },
      ],
    },
    {
      title: "About",
      links: [
        { href: "/about", label: "About MTDbadger" },
        { href: "/waiting-list", label: "Tool waiting list" },
        { href: "/contact", label: "Contact and corrections" },
        { href: "/privacy", label: "Privacy and cookies" },
        { href: "/terms", label: "Terms of use" },
      ],
    },
    {
      title: "Best for",
      links: segmentPages.map((page) => ({ href: page.path, label: page.h1 })),
    },
    {
      title: "Head to head",
      links: comparisonPages.map((page) => ({
        href: `/compare/${page.slug}`,
        label: page.h1,
      })),
    },
    {
      title: "Guides",
      links: guidePages.map((page) => ({ href: page.path, label: page.h1 })),
    },
  ];

  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 lg:grid-cols-5">
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {column.title}
            </h2>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm leading-5 text-foreground hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-6 text-xs leading-5 text-muted-foreground sm:px-6">
          <p>{siteConfig.disclosure}</p>
          <p>
            {siteConfig.verifiedLabel}. Figures are list prices from provider pages and from HMRC software-finder checks published in November 2026. They are not a quote. This is general information, not tax advice. HMRC does not endorse {siteConfig.name}.
          </p>
          <p>
            © {siteConfig.name}, run by{" "}
            <a href={siteConfig.legal.runBy.url} className="underline underline-offset-2 hover:text-foreground">
              {siteConfig.legal.runBy.label}
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
