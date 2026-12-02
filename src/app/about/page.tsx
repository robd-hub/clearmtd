import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";
import { pageMeta, personJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About MTDbadger",
  description:
    "Who runs MTDbadger, how it makes money, and why its rankings do not depend on affiliate deals.",
  path: "/about",
});

export default function AboutPage() {
  const { legal, author } = siteConfig;
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <LegalPage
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
            id: author.aboutAnchor,
            body: (
              <>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <Image
                    src={author.photo}
                    alt={author.photoAlt}
                    width={160}
                    height={160}
                    className="size-32 shrink-0 rounded-2xl object-cover sm:size-40"
                  />
                  <div className="space-y-3">
                    <p className="font-heading text-xl tracking-tight text-foreground">{author.name}</p>
                    {author.bio.map((line) => (
                      <p key={line.slice(0, 40)}>{line}</p>
                    ))}
                    <p>
                      {siteConfig.name} is one of my Labs projects. You can read{" "}
                      <a href={author.labsUrl}>how I built it</a> on Designimp.com.
                    </p>
                  </div>
                </div>
                <p>
                  {siteConfig.name} is run by <a href={legal.runBy.url}>{legal.runBy.label}</a>. You can reach Rob at{" "}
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
                  Some buttons to providers may be affiliate links. If you follow one and buy, we may earn a commission, at no extra cost to you. Each of those buttons is labelled Affiliate link. Every other button is labelled Direct link.
                </p>
                <p>
                  Commission never changes the order of the list, the badges, or which tools are included. No provider can pay to be listed or to move up. Some of the tools we rank highly pay us nothing.
                </p>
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
