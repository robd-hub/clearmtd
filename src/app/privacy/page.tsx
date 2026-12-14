import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";
import { pageMeta } from "@/lib/seo";

const title = "Privacy and cookies";
const description =
  "What MTDbadger collects, why, how long we keep it, and your rights under UK data protection law. The checker does not send your income anywhere.";

export const metadata: Metadata = pageMeta({ title, description, path: "/privacy" });

export default function PrivacyPage() {
  const { legal, waitlist } = siteConfig;
  return (
    <LegalPage
        description={description}
        pageType="WebPage"
      title="Privacy and cookies"
      path="/privacy"
      updated={legal.lastUpdated}
      intro={
        <p>
          We collect as little as we can. You do not need an account, and the start-date checker and software finder work in your browser without sending your answers to us. We count visits to the site without cookies.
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
                <strong>Visit statistics.</strong> We count page views, and clicks on links to software providers, without cookies and without knowing who you are. See{" "}
                <a href="#visit-statistics">Visit statistics</a> below.
              </li>
              <li>
                <strong>Emails you send us.</strong> If you email us, we keep your address and message so we can reply and act on it.
              </li>
              <li>
                <strong>Waiting list.</strong> If you join the waiting list for our possible filing tool, we keep your email address and, if you tell us, whether you are a sole trader, landlord, both or an accountant. See{" "}
                <a href="#waiting-list">The waiting list</a> below.
              </li>
              <li>
                <strong>Nothing from the checker or finder.</strong> The income band and filters you choose stay in your browser. We do not receive them.
              </li>
            </ul>
          ),
        },
        {
          heading: "The waiting list",
          id: "waiting-list",
          body: (
            <>
              <p>
                We are thinking about building a simple {siteConfig.name} tool for sending Making Tax Digital updates. The waiting list tells us whether enough people want it, and lets us tell you if it goes ahead.
              </p>
              {waitlist.formAction ? (
                <p>
                  The sign-up form sends your email address straight to{" "}
                  <a href={waitlist.providerPrivacyUrl} target="_blank" rel="noopener noreferrer">
                    {waitlist.provider}
                  </a>
                  , the email list service we use. It stores the list for us and sends our emails. {waitlist.provider} is based in the United States, so your email address is stored outside the UK. Its privacy notice explains how it handles data.
                </p>
              ) : (
                <p>
                  At the moment you join by emailing us. We keep your email address on a list in our inbox.
                </p>
              )}
              <p>
                We use your email only to tell you about the tool: if it launches, how to try it, or if we decide not to build it. We rely on your consent, and you can withdraw it at any time by using the unsubscribe link in any email or by emailing{" "}
                <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>. We do not share the list with software providers or anyone else.
              </p>
              <p>
                We delete the list once the tool launches and we have told you, or if we decide not to build it, and in any case by 31 December 2028.
              </p>
            </>
          ),
        },
        {
          heading: "Visit statistics",
          id: "visit-statistics",
          body: (
            <>
              <p>
                We use Vercel Web Analytics to see which pages people read, how they found us and which software providers they go on to visit. This helps us decide what to write and check next, and shows us roughly how much our affiliate links are used.
              </p>
              <p>
                For each page you view, a small script sends Vercel the page address, the site you came from (if your browser shares it), your country or region worked out from your connection, your browser, operating system and type of device, and the time. When you click a link to a software provider, it also sends which provider it was and whether the link was an affiliate link. It does not send the income band, filters or other answers you choose.
              </p>
              <p>
                The script does not use cookies to recognise you. Vercel tells repeat page views apart using a code made from your request, which it throws away after 24 hours, so it cannot follow you from one day to the next or across other websites. We only ever see totals, such as how many people visited a page. We cannot pick out you or your IP address.
              </p>
              <p>
                If your browser sends a Global Privacy Control or Do Not Track signal, the script sends nothing at all. Content and ad blockers will usually block it too.
              </p>
            </>
          ),
        },
        {
          heading: "Why we use it",
          body: (
            <p>
              We rely on legitimate interests under UK GDPR: keeping the site running and secure, understanding how the site is used so we can improve it, and answering messages you send us. For the waiting list we rely on your consent. We do not sell your data, and we do not use it for advertising profiles.
            </p>
          ),
        },
        {
          heading: "How long we keep it",
          body: (
            <p>
              Hosting logs are kept for the short period set by Vercel and are then deleted. Visit statistics are totals that cannot identify you; Vercel shows them to us for 12 months. We keep emails for up to two years after the conversation ends, unless you ask us to delete them sooner.
            </p>
          ),
        },
        {
          heading: "Who we share it with",
          body: (
            <p>
              Only with the services that run the site, mainly Vercel for hosting and visit statistics, which may process data outside the UK under approved safeguards{waitlist.formAction ? `, and ${waitlist.provider} for the waiting list` : ""}. We do not share it with software providers.
            </p>
          ),
        },
        {
          heading: "Cookies and browser storage",
          body: (
            <>
              <p>
                {siteConfig.name} does not set advertising or tracking cookies, and our visit statistics work without cookies. If you add tools to the comparison tray, your browser’s local storage remembers which ones you picked, so the tray survives a page reload. That stays on your device, and you can clear it in your browser settings.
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
              If we start collecting anything more, or change the services we use, we will update this page first and change the date at the top.
            </p>
          ),
        },
      ]}
    />
  );
}
