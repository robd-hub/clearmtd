import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy and cookies",
  description:
    "What MTDbadger collects, why, how long we keep it, and your rights under UK data protection law. The checker does not send your income anywhere.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const { legal } = siteConfig;
  return (
    <LegalPage
      title="Privacy and cookies"
      path="/privacy"
      updated={legal.lastUpdated}
      intro={
        <p>
          We collect as little as we can. You do not need an account, and the start-date checker and software finder work in your browser without sending your answers to us.
        </p>
      }
      sections={[
        {
          heading: "Who is responsible for your data",
          body: (
            <p>
              The data controller is {legal.operatorName}
              {legal.operatorAddress ? `, ${legal.operatorAddress}` : ""}. Contact:{" "}
              <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>.
              {legal.icoRegistration ? ` ICO registration: ${legal.icoRegistration}.` : ""}
            </p>
          ),
        },
        {
          heading: "What we collect",
          body: (
            <ul>
              <li>
                <strong>Server logs.</strong> Our hosting provider, Vercel, records technical details of each request, such as IP address, browser type, the page requested and the time. These are used to run the site securely and fix faults.
              </li>
              <li>
                <strong>Emails you send us.</strong> If you email us, we keep your address and message so we can reply and act on it.
              </li>
              <li>
                <strong>Nothing from the checker or finder.</strong> The income band and filters you choose stay in your browser. We do not receive them.
              </li>
            </ul>
          ),
        },
        {
          heading: "Why we use it",
          body: (
            <p>
              We rely on legitimate interests under UK GDPR: keeping the site running and secure, and answering messages you send us. We do not sell your data, and we do not use it for advertising profiles.
            </p>
          ),
        },
        {
          heading: "How long we keep it",
          body: (
            <p>
              Hosting logs are kept for the short period set by Vercel and are then deleted. We keep emails for up to two years after the conversation ends, unless you ask us to delete them sooner.
            </p>
          ),
        },
        {
          heading: "Who we share it with",
          body: (
            <p>
              Only with the services that run the site, mainly Vercel for hosting, which may process data outside the UK under approved safeguards. We do not share it with software providers.
            </p>
          ),
        },
        {
          heading: "Cookies and browser storage",
          body: (
            <>
              <p>
                {siteConfig.name} does not set advertising or tracking cookies. If you add tools to the comparison tray, your browser’s local storage remembers which ones you picked, so the tray survives a page reload. That stays on your device, and you can clear it in your browser settings.
              </p>
              <p>
                When you follow a link to a provider, including an affiliate link, that provider’s site may set its own cookies. Its own privacy notice covers those.
              </p>
            </>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              You can ask to see, correct or delete the personal data we hold about you, or object to how we use it. Email{" "}
              <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>. If you are unhappy with our reply, you can complain to the{" "}
              <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
                Information Commissioner’s Office
              </a>
              .
            </p>
          ),
        },
        {
          heading: "Changes",
          body: (
            <p>
              If we add analytics or anything else that collects more data, we will update this page first and change the date at the top.
            </p>
          ),
        },
      ]}
    />
  );
}
