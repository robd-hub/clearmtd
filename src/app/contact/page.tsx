import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";
import { pageMeta } from "@/lib/seo";

const title = "Contact MTDbadger";
const description =
  "How to contact MTDbadger about corrections, privacy requests or providers. We cannot give personal tax advice.";

export const metadata: Metadata = pageMeta({ title, description, path: "/contact" });

export default function ContactPage() {
  const { legal } = siteConfig;
  return (
    <LegalPage
        description={description}
        pageType="ContactPage"
      title="Contact"
      path="/contact"
      intro={
        <p>
          Email <a className="font-medium text-primary underline decoration-primary/30 underline-offset-4" href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>. We read every message.
        </p>
      }
      sections={[
        {
          heading: "Corrections",
          body: (
            <p>
              If a price, a feature or an HMRC listing is wrong, tell us which tool and page, and link to the source if you can. We check it against the provider or HMRC and update the page.
            </p>
          ),
        },
        {
          heading: "Providers",
          body: (
            <p>
              If you make MTD software and want us to check your listing, send the link to your HMRC-recognised product and your current pricing page. Being listed is free. We do not sell placements or higher positions.
            </p>
          ),
        },
        {
          heading: "Privacy requests",
          body: (
            <p>
              To ask what we hold about you, or to have it deleted, email the same address. Our <Link href="/privacy">privacy notice</Link> explains what we collect.
            </p>
          ),
        },
        {
          heading: "Tax questions",
          body: (
            <p>
              We cannot answer questions about your own tax. For that, use{" "}
              <a href="https://www.gov.uk/contact-hmrc" target="_blank" rel="noopener noreferrer">
                HMRC’s contact page
              </a>{" "}
              or an accountant.
            </p>
          ),
        },
        {
          heading: "Who we are",
          body: (
            <p>
              {siteConfig.name} is run by <a href={legal.runBy.url}>{legal.runBy.label}</a>
              {legal.operatorAddress ? `, ${legal.operatorAddress}` : ""}.
            </p>
          ),
        },
      ]}
    />
  );
}
