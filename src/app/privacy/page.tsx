import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";
import { pageMeta } from "@/lib/seo";

const title = "Privacy and cookies";
const description =
  "What MTDbadger collects, why, how long we keep it, and your rights under UK data protection law. The checker does not send your income anywhere.";

export const metadata: Metadata = pageMeta({ title, description, path: "/privacy" });

export default function PrivacyPage() {
  const { legal, earlyAccess } = siteConfig;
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
                <strong>Visit statistics.</strong> We count page views, downloads of our free files, and clicks on links to software providers, without cookies and without knowing who you are. See{" "}
                <a href="#visit-statistics">Visit statistics</a> below.
              </li>
              <li>
                <strong>Emails you send us.</strong> If you email us, we keep your address and message so we can reply and act on it.
              </li>
              {earlyAccess.formOn ? (
                <li>
                  <strong>Tenant Inbox sign-ups.</strong> If you ask for early access, we keep your name, your email address and your answers on the form. See{" "}
                  <a href="#tenant-inbox">Tenant Inbox early access</a> below.
                </li>
              ) : null}
              <li>
                <strong>Nothing from the checker or finder.</strong> The income band and filters you choose stay in your browser. We do not receive them.
              </li>
            </ul>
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
                For each page you view, a small script sends Vercel the page address, the site you came from (if your browser shares it), your country or region worked out from your connection, your browser, operating system and type of device, and the time. When you click a link to a software provider, it also sends which provider it was, whether the link was an affiliate link, the page you were on and where on the page the link was (for example, a software card or a comparison table). When you download one of our free files, such as the deadline calendar, it sends which file, the page you were on and where on the page the button was. It does not send the income band, filters or other answers you choose.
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
        ...(earlyAccess.formOn
          ? [
              {
                heading: "Tenant Inbox early access",
                id: "tenant-inbox",
                body: (
                  <>
                    <p>
                      Tenant Inbox is our own product, and it is not ready yet. The sign-up form asks for your name, your email address, how many homes you let, how tenants usually contact you and, if you want to say, what they message you about most. We use this to decide whether to run a trial, to choose who to invite, and to email you about Tenant Inbox. We rely on your consent.
                    </p>
                    <p>
                      The form sends your details straight to{" "}
                      <a href={earlyAccess.providerPrivacyUrl} target="_blank" rel="noopener noreferrer">
                        {earlyAccess.provider}
                      </a>
                      , the email list service we use. It stores the list for us and sends our emails. {earlyAccess.provider} is based in the United States, so your details are stored outside the UK. Its privacy notice explains how it handles data.
                    </p>
                    <p>
                      You can withdraw your consent at any time with the unsubscribe link in any email, or by emailing{" "}
                      <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>, and we will delete your details. If we decide not to run a trial, we will tell you and then delete the list. We will delete it by {earlyAccess.deleteBy} in any case, unless you are using Tenant Inbox by then.
                    </p>
                  </>
                ),
              },
            ]
          : []),
        {
          heading: "Why we use it",
          body: (
            <p>
              We rely on legitimate interests under UK GDPR: keeping the site running and secure, understanding how the site is used so we can improve it, and answering messages you send us.{earlyAccess.formOn ? " For Tenant Inbox sign-ups we rely on your consent." : ""} We do not sell your data, and we do not use it for advertising profiles.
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
              Only with the services that run the site, mainly Vercel for hosting and visit statistics, which may process data outside the UK under approved safeguards{earlyAccess.formOn ? `, and ${earlyAccess.provider} for Tenant Inbox sign-ups` : ""}. We do not share it with software providers.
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
