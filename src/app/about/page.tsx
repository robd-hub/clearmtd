import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";
import { affiliatePartnerNames, joinNames } from "@/lib/links";
import { pageMeta } from "@/lib/seo";

const title = "About MTDbadger";
const description =
  "Who runs MTDbadger, how it makes money, and why its rankings do not depend on affiliate deals.";

export const metadata: Metadata = pageMeta({ title, description, path: "/about" });

export default function AboutPage() {
  const { legal, author } = siteConfig;
  return (
    <>
      <LegalPage
        description={description}
        pageType="AboutPage"
        title="About MTDbadger"
        path="/about"
        intro={
          <p>
            {siteConfig.name} is an independent UK guide to software for Making Tax Digital for Income Tax. It is written for sole traders and landlords who need to choose a tool before their start date.
          </p>
        }
        sections={[
          {
            heading: "Who runs this site",
            body: (
              <>
                <p>
                  {siteConfig.name} is written and checked by{" "}
                  <Link href={author.bioPath}>{author.name}</Link>, and run by{" "}
                  <a href={legal.runBy.url}>{legal.runBy.label}</a>. You can reach Rob at{" "}
                  <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>.
                </p>
                <p>
                  We are not HMRC and we are not GOV.UK. HMRC does not endorse this site or any product on it.
                </p>
              </>
            ),
          },
          {
            heading: "How the site makes money",
            body: (
              <>
                <p>
                  Some buttons to providers may be affiliate links. If you follow one and buy, we may earn a commission, at no extra cost to you.
                </p>
                {affiliatePartnerNames().length > 0 ? (
                  <p>
                    We currently have an affiliate link with {joinNames(affiliatePartnerNames())}. Every other provider link is a direct link that earns us nothing.
                  </p>
                ) : null}
                <p>
                  Commission never changes the order of the list, the Badger Scores, the badges, or which tools are included. No provider can pay to be listed or to move up. Some of the tools we rank highly pay us nothing.
                </p>
                {siteConfig.earlyAccess.formOn ? (
                  <p>
                    We are also asking landlords whether they want{" "}
                    <Link href={siteConfig.earlyAccess.path}>Tenant Inbox</Link>, our own product for answering tenants’ emails. It is not tax software, so it is not in our rankings and does not affect them.
                  </p>
                ) : null}
              </>
            ),
          },
          {
            heading: "How we choose and rank tools",
            body: (
              <p>
                Every tool is checked against HMRC’s list of recognised software and the provider’s own pricing. The default order puts tools that also file the year-end return first, then sorts by the lower ongoing price. The full method, including what we do not check, is on{" "}
                <Link href="/how-we-test">How we test</Link>.
              </p>
            ),
          },
          {
            heading: "Not tax advice",
            body: (
              <p>
                This site gives general information. It is not tax, legal or financial advice. For your own position, check{" "}
                <a href="https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax" target="_blank" rel="noopener noreferrer">
                  GOV.UK
                </a>{" "}
                or speak to an accountant or tax adviser.
              </p>
            ),
          },
          {
            heading: "Spotted a mistake?",
            body: (
              <p>
                Prices and HMRC listings change. If something here is out of date, please{" "}
                <Link href="/contact">tell us</Link> and we will check it against the source.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
