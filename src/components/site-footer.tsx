import Link from "next/link";
import { siteConfig } from "@/config/site";

const columns = [
  {
    title: "MTD basics",
    links: [
      { href: "/making-tax-digital-for-sole-traders", label: "MTD for sole traders" },
      { href: "/making-tax-digital-for-landlords", label: "MTD for landlords" },
      { href: "/deposits", label: "Deposit guides for landlords" },
      { href: "/deadline-checker", label: "Start-date checker" },
      { href: "/file-it-for-me", label: "Have someone file it" },
      { href: "/guides", label: "All guides" },
    ],
  },
  {
    title: "Find software",
    links: [
      { href: "/", label: "Software finder" },
      { href: "/best-mtd-software", label: "Best MTD software" },
      { href: "/compare", label: "Compare software" },
      { href: "/software", label: "Software A to Z" },
      { href: "/hmrc-recognised-mtd-software", label: "HMRC’s full software list" },
      { href: "/how-we-test", label: "How we test" },
      { href: "/badger-score", label: "Badger Score" },
      { href: "/badges", label: "Badges for software makers" },
    ],
  },
  {
    title: "Free tools",
    links: [
      { href: "/mtd-threshold-calculator", label: "MTD threshold calculator" },
      { href: "/rental-income-tax-calculator", label: "Rental tax calculator" },
      { href: "/take-home-pay-calculator", label: "Take-home pay calculator" },
      { href: "/what-to-charge-calculator", label: "What to charge calculator" },
      { href: "/quarterly-totals-template", label: "Quarterly spreadsheet" },
      { href: "/mtd-landlord-spreadsheet", label: "Landlord spreadsheet" },
      { href: "/mtd-deadline-calendar", label: "Deadline calendar" },
      { href: "/embed", label: "Tools for your website" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "About MTDbadger" },
      { href: "/changelog", label: "What changed" },
      { href: "/contact", label: "Contact and corrections" },
      { href: "/privacy", label: "Privacy and cookies" },
      { href: "/terms", label: "Terms of use" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-6 px-4 py-8 sm:px-6 lg:grid-cols-4">
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {column.title}
            </h2>
            <ul className="mt-2 space-y-1.5">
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
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-5 text-xs leading-5 text-muted-foreground sm:px-6">
          <p>
            {siteConfig.disclosure} {siteConfig.verifiedLabel}. Figures are list prices from provider pages and from HMRC software-finder checks, most recently in December 2026. Each software card shows when it was last verified. They are not a quote. This is general information, not tax advice. HMRC does not endorse {siteConfig.name}.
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
