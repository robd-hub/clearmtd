import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { SiteVideo } from "@/components/site-video";
import { siteConfig } from "@/config/site";
import {
  audienceWord,
  badgerTests,
  scoreFor,
  testedCriteria,
  testedTotal,
  testKindLabel,
  type TestedCriterion,
} from "@/data/badger-tests";
import { profilePath } from "@/data/provider-profiles";
import { getProvider } from "@/data/providers";
import { defaultFilters, filterProviders } from "@/lib/filters";
import { videoForPath } from "@/data/videos";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";
import { KeepReading } from "@/components/keep-reading";
import { keepReading } from "@/data/hubs";
import { ScrollTable } from "@/components/scroll-table";

const title = "How the Badger Score works";
const description =
  "The Badger Score explained: seven criteria, each marked out of 5, how marks become a score out of 100, and how software providers can send corrections.";

export const metadata: Metadata = pageMeta({ title, description, path: "/badger-score" });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "How we test", path: "/how-we-test" },
  { name: "Badger Score", path: "/badger-score" },
];

/** What earns a high or low mark, for each criterion. */
const markingGuide: Record<TestedCriterion, string> = {
  filing:
    "Taken from HMRC’s software finder. 5 if HMRC lists the tool for quarterly updates and the year-end tax return. 3 if it is listed for quarterly updates only, so you need something else for the return. 0 if it is not listed, and then the whole score is capped at 40.",
  ease:
    "How sign-up and setup went when we used the app: how long it took, whether the steps were clear, and whether you can see and try the tool before handing over your HMRC sign-in. Confusing steps, missing guidance and dead ends lower the mark. Where we only checked the website and help pages, ease gets a cautious 3.",
  records:
    "How you get income and expenses in: bank feeds, receipt capture, spreadsheet import or bridging. We do not link a bank account, so bank feeds are marked from what the provider publishes.",
  value:
    "The cheapest plan that can file, before VAT. 5 for £0, 4 up to £5 a month, 3 up to £10, 2 up to £15, and 1 above £15. A tool sold on its own is marked at its own price, even if a bank gives it away to its customers. A tool that only comes with a bank account counts as £0 for that bank’s customers.",
  fit: "How well it suits the people it says it is for. For landlords that means things like per-property records and joint ownership. For sole traders it means things like invoicing and expense categories. A tool is not marked down for leaving out something it never claims to do.",
  support:
    "The help channels the provider publishes, such as phone, email, chat and a help centre, and how useful its help pages were when we used them.",
  transparency:
    "Whether the price is clear and says whether VAT is included, whether you can export your data, whether cancelling is explained, and whether anything important only shows up after you sign up, such as filing needing a paid plan.",
};

const exampleId = "freeagent";
const example = badgerTests[exampleId]?.sole;

const faqs = [
  {
    question: "Can a software provider pay for a higher score?",
    answer:
      "No. Scores are not for sale, and affiliate links never change a mark, a pick or the order of the list. Some tools we link to with affiliate links score lower than tools we earn nothing from.",
  },
  {
    question: "Why do you not connect to HMRC?",
    answer:
      "Connecting needs a real Government Gateway account and a live tax record. We test everything up to that step, and take filing coverage from HMRC’s own software finder. The one tool we have connected is Hammock, which we have used for real for five months and filed quarterly through.",
  },
  {
    question: "Why does a tool have two scores?",
    answer:
      "Tools built for both sole traders and landlords are marked twice, because fit and features can differ. The finder shows the score that matches the choice you make.",
  },
  {
    question: "How often are scores updated?",
    answer:
      "When we test a tool again, when HMRC’s listing changes, or when a provider changes its plans or prices. Each score shows the date we last checked it.",
  },
];

export default function BadgerScorePage() {
  const video = videoForPath("/badger-score");
  const ranked = filterProviders(defaultFilters);
  const contactEmail = siteConfig.legal.contactEmail;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 *:max-w-3xl">
      <JsonLd data={webPageJsonLd({ name: title, description, path: "/badger-score" })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6">
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
          How the Badger Score works
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          The Badger Score is our own mark out of 100 for Making Tax Digital software. It is written for people choosing software and for the companies that make it, so both can see exactly how a number was reached.
        </p>
      </header>

      <div className="mt-8 space-y-8 text-base leading-7">
        <section>
          <h2 className="font-heading text-3xl tracking-tight">The short version</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Every tool is marked 0 to 5 on seven criteria.</li>
            <li>Each criterion carries a set number of points, adding up to 100.</li>
            <li>A tool that HMRC does not list for filing cannot score more than 40.</li>
            <li>Tools for both sole traders and landlords get a score for each.</li>
            <li>Marks come from using the tool and from published facts: HMRC’s software finder and the provider’s own pages. Never from reviews or third-party sites.</li>
            <li>We don’t connect to HMRC to test a tool, and we never link a bank account. The one tool we have connected is Hammock, which we have used for real for five months and filed quarterly through.</li>
            <li>Affiliate links never change a mark.</li>
          </ul>
        </section>

        {video ? <SiteVideo video={video} /> : null}

        <section>
          <h2 className="font-heading text-3xl tracking-tight">The seven criteria</h2>
          <ScrollTable className="mt-4">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-card">
                  <th className="p-3 font-semibold">Criterion</th>
                  <th className="p-3 font-semibold">Points</th>
                  <th className="p-3 font-semibold">How it is marked</th>
                </tr>
              </thead>
              <tbody>
                {testedCriteria.map((criterion) => (
                  <tr key={criterion.id} className="border-b border-border align-top last:border-0">
                    <td className="p-3 font-medium">{criterion.label}</td>
                    <td className="p-3">{criterion.weight}</td>
                    <td className="p-3 text-muted-foreground">{markingGuide[criterion.id]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
        </section>

        <section>
          <h2 className="font-heading text-3xl tracking-tight">From marks to a score</h2>
          <p className="mt-3">
            Each mark out of 5 is turned into points for its criterion. A 4 out of 5 on a 15-point criterion is worth 12 points. The points are added up to give the score out of 100.
          </p>
          {example ? (
            <>
              <p className="mt-3">
                For example, {getProvider(exampleId).name} for sole traders:
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {testedCriteria.map((criterion) => (
                  <li key={criterion.id}>
                    {criterion.label}: {example.marks[criterion.id]} out of 5, so{" "}
                    {(example.marks[criterion.id] / 5) * criterion.weight} of {criterion.weight} points
                  </li>
                ))}
              </ul>
              <p className="mt-3 font-semibold">Badger Score: {testedTotal(example)} out of 100.</p>
            </>
          ) : null}
        </section>

        <section>
          <h2 className="font-heading text-3xl tracking-tight">Tested, checked and desk scores</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <span className="font-semibold">{testKindLabel.tested}</span>: we signed up and used the app, at least up to the point where it asks to connect to HMRC.
            </li>
            <li>
              <span className="font-semibold">{testKindLabel.checked}</span>: we went through the website, pricing and help pages but did not use the app, so ease of use gets a cautious 3.
            </li>
            <li>
              <span className="font-semibold">Desk score</span>: tools we have not reached yet are marked only from published information, on six criteria with no mark for ease of use. Because the weights differ, desk-scored tools are listed after tested and checked ones.
            </li>
          </ul>
          <p className="mt-3">
            The full desk-score weights and how we choose Badger’s picks are on <Link href="/how-we-test#badger-score" className="font-medium text-primary hover:underline">How we test</Link>.
          </p>
          <p className="mt-3">
            Software makers can show their score on their own website with a <Link href="/badges" className="font-medium text-primary hover:underline">Badger Score badge</Link>.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-3xl tracking-tight">How the score orders the list</h2>
          <p className="mt-3">
            Under Recommended, tools that file the year-end return come first. Then tested and checked tools come before desk-scored ones, and the highest Badger Score comes first. If scores match, the lower price wins, then the tool with more extras, then the name A to Z.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-3xl tracking-tight">Current scores</h2>
          <p className="mt-3">
            All {ranked.length} tools, in Recommended order. Each score says how we reached it.
          </p>
          <ScrollTable className="mt-4">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-card">
                  <th scope="col" className="p-3 font-semibold">Software</th>
                  <th scope="col" className="p-3 font-semibold">Sole traders</th>
                  <th scope="col" className="p-3 font-semibold">Landlords</th>
                </tr>
              </thead>
              <tbody>
                {ranked.map((provider) => (
                  <tr key={provider.id} className="border-b border-border align-top last:border-0">
                    <th scope="row" className="p-3 font-medium">
                      <Link href={profilePath(provider)} className="text-primary hover:underline">
                        {provider.name}
                      </Link>
                    </th>
                    {(["sole", "landlord"] as const).map((audience) => {
                      const score = provider.audiences.includes(audience) ? scoreFor(provider.id, audience) : null;
                      return (
                        <td key={audience} className="p-3">
                          {score ? (
                            <>
                              <span className="font-semibold">{score.total}/100</span>
                              <span className="block text-xs text-muted-foreground">{score.how}</span>
                            </>
                          ) : (
                            <span className="text-muted-foreground">Not listed for {audienceWord[audience]}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
          <p className="mt-3 text-sm text-muted-foreground">
            Each tool’s page shows its marks, the reason for each one and the pages we used.
          </p>
        </section>

        <section id="for-software-providers" className="scroll-mt-6">
          <h2 className="font-heading text-3xl tracking-tight">For software providers</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Scores are not for sale. Affiliate deals do not change marks, picks or the order of the list.</li>
            <li>We only use your own published pages and HMRC’s software finder, so anything we score can be checked by anyone.</li>
            <li>Filing coverage follows HMRC’s listing. If HMRC lists something new, such as the year-end return, tell us and we will recheck.</li>
            <li>Prices are taken from your pricing page, before VAT, for the cheapest plan that can file.</li>
          </ul>
          <p className="mt-3">
            If something is wrong or out of date, email{" "}
            <a href={`mailto:${contactEmail}`} className="font-medium text-primary hover:underline">{contactEmail}</a>{" "}
            with a link to the page on your site or on GOV.UK that shows the correct fact. We will check it, update the mark if it changes, and update the date on the score. We cannot use information that is not published, because readers need to be able to check it too.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-3xl tracking-tight">Questions</h2>
          <div className="mt-4">
            <FaqList faqs={faqs} />
          </div>
        </section>
      </div>
      <KeepReading links={keepReading("all")} />
    </div>
  );
}
