import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";
import { pageMeta } from "@/lib/seo";

const title = "Terms of use";
const description =
  "The terms for using MTDbadger: general information only, not tax advice, prices can change, and some links, but not all, may be affiliate links.";

export const metadata: Metadata = pageMeta({ title, description, path: "/terms" });

export default function TermsPage() {
  const { legal } = siteConfig;
  return (
    <LegalPage
        description={description}
        pageType="WebPage"
      title="Terms of use"
      path="/terms"
      updated={legal.lastUpdated}
      intro={
        <p>
          By using {siteConfig.name} you agree to these terms. The site is run by <a href={legal.runBy.url}>{legal.runBy.label}</a>.
        </p>
      }
      sections={[
        {
          heading: "General information, not advice",
          body: (
            <p>
              Everything on this site is general information about Making Tax Digital for Income Tax and the software that supports it. It is not tax, legal or financial advice, and it does not take your circumstances into account. Check your own start date and obligations with{" "}
              <a href="https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax" target="_blank" rel="noopener noreferrer">
                GOV.UK
              </a>{" "}
              or a qualified adviser before you act.
            </p>
          ),
        },
        {
          heading: "Prices and listings",
          body: (
            <p>
              We check prices and HMRC listings against their sources and show the month we did so. Providers change prices, plans and offers, and HMRC updates its list. Always confirm the current price and listing with the provider before you buy. We are not responsible for a provider’s product, service or billing.
            </p>
          ),
        },
        {
          heading: "Affiliate links",
          body: (
            <p>
              Some links to providers may be affiliate links, but not all of them are. If you buy through one, we may earn a commission. Affiliate links do not affect our rankings. See <Link href="/about">About</Link> for how the site makes money.
            </p>
          ),
        },
        {
          heading: "Our liability",
          body: (
            <p>
              We take care to keep the site accurate, but we cannot promise it is complete, current or free of errors. To the extent the law allows, we are not liable for any loss arising from your use of the site or from relying on its content. Nothing in these terms limits liability that cannot be limited by law.
            </p>
          ),
        },
        {
          heading: "Using our content",
          body: (
            <p>
              You may link to any page and quote short extracts with credit. Please do not copy whole pages or the provider data without asking.
            </p>
          ),
        },
        {
          heading: "Law",
          body: (
            <p>
              These terms are governed by the law of England and Wales. Questions:{" "}
              <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
