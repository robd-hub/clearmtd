import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { FreeDownloads } from "@/components/free-downloads";
import { JsonLd } from "@/components/json-ld";
import { KeepReading } from "@/components/keep-reading";
import { ShareLinks } from "@/components/share-links";
import { UpdatedStamp } from "@/components/updated-stamp";
import { keepReading } from "@/data/hubs";
import {
  calendarEvents,
  calendarFileName,
  calendarFilePath,
  calendarPagePath,
  calendarSubscribeLinks,
  longDate,
  reminderDays,
  type CalendarEvent,
} from "@/lib/calendar";
import { calendarChecked, calendarSources, calendarTaxYears } from "@/lib/deadlines";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const path = calendarPagePath;
const title = "Free MTD Deadline Calendar: Add Every Date to Your Phone";
const description =
  "Every Making Tax Digital quarterly update and tax return deadline in one free calendar file, with a reminder a week before. Works on iPhone, Android and Outlook.";

export const metadata: Metadata = pageMeta({ title, description, path });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "MTD deadline calendar", path },
];

const events = calendarEvents();
const links = calendarSubscribeLinks();
const firstYear = calendarTaxYears[0];
const lastYear = calendarTaxYears.at(-1)!;

const kindLabel: Record<CalendarEvent["kind"], string> = {
  update: "Quarterly update",
  return: "Tax return",
  start: "MTD starts",
};

const howTo = [
  {
    device: "iPhone or iPad",
    text: "Tap “Add the dates to my calendar”, then “Add all”. Or tap “Subscribe on iPhone or Mac” so the dates update by themselves.",
  },
  {
    device: "Android or Google Calendar",
    text: "Tap “Add to Google Calendar” and confirm. The dates show in the Google Calendar app on your phone. Google may not copy the reminders, so add a notification in the calendar’s settings if you want one.",
  },
  {
    device: "Outlook",
    text: "Download the file and open it, or in Outlook choose Add calendar, then Upload from file.",
  },
  {
    device: "Mac",
    text: "Download the file and open it in Calendar, or use “Subscribe on iPhone or Mac”.",
  },
];

const faqs = [
  {
    question: "Which dates do I need?",
    answer:
      "It depends on when you join. If you started on 6 April 2026, every date applies to you. If you start on 6 April 2027, your first quarterly update is due 7 August 2027. If you start on 6 April 2028, your first is due 7 August 2028. Our free start-date checker tells you which applies.",
  },
  {
    question: "Why does each update start on 6 April?",
    answer:
      "GOV.UK says each quarterly update covers the tax year so far, from 6 April to the end of the update period. So the second update includes the first quarter too.",
  },
  {
    question: "What time is each deadline?",
    answer:
      "The events are all-day events on the deadline day. Send the update before the end of that day, and earlier if you can.",
  },
  {
    question: "Will the dates change?",
    answer:
      "If you subscribe, your calendar picks up any change we make. If you download the file, it is a copy as it is today, so check back here each spring. We check the dates on GOV.UK and show the date we checked.",
  },
  {
    question: "Do you need my email address?",
    answer: "No. The calendar is a plain file. There is no sign-up, and we never see what is in your calendar.",
  },
];

export default function DeadlineCalendarPage() {
  const byYear = calendarTaxYears.map((y) => ({
    label: `${y} to ${y + 1} tax year`,
    rows: events.filter((e) => e.taxYear === `${y} to ${y + 1}`),
  }));
  const starts = events.filter((e) => e.kind === "start");
  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />

      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Free download</p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
          MTD deadline calendar
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Every Making Tax Digital quarterly update and tax return date from {firstYear} to {lastYear + 2}, in your own calendar. Each one comes with a reminder {reminderDays} days before. Free, and no sign-up.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={calendarFilePath}
            download={calendarFileName}
            className="inline-flex h-11 items-center rounded-lg bg-primary px-5 text-base font-medium text-primary-foreground hover:bg-primary/90"
            data-download="calendar"
            data-placement="calendar-page"
          >
            Add the dates to my calendar
          </a>
          <a
            href={links.google}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground hover:border-primary/40 hover:text-primary"
            data-download="calendar-google"
            data-placement="calendar-page"
          >
            Add to Google Calendar
          </a>
          <a
            href={links.webcal}
            className="inline-flex h-11 items-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground hover:border-primary/40 hover:text-primary"
            data-download="calendar-subscribe"
            data-placement="calendar-page"
          >
            Subscribe on iPhone or Mac
          </a>
        </div>
        <ShareLinks
          className="mt-5"
          path={path}
          text="Free calendar with every Making Tax Digital deadline, and a reminder a week before each one:"
        />
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <UpdatedStamp path={path} />
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">
            Dates checked on GOV.UK {longDate(calendarChecked)}
          </p>
        </div>
      </header>

      <div className="mt-12 max-w-3xl space-y-12">
        <section>
          <h2 className="font-heading text-3xl tracking-tight text-foreground">The dates in the calendar</h2>
          <p className="mt-3 text-base leading-7 text-foreground">
            Each quarterly update covers the tax year so far, from 6 April. The tax return for the year is due by 31 January after it ends, and you send it through your MTD software.
          </p>
          {byYear.map((year) => (
            <div key={year.label} className="mt-6">
              <h3 className="font-heading text-xl tracking-tight text-foreground">{year.label}</h3>
              <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-card">
                <table className="w-full text-left text-sm">
                  <thead className="bg-muted/60">
                    <tr>
                      <th scope="col" className="px-4 py-2 font-semibold">Due by</th>
                      <th scope="col" className="px-4 py-2 font-semibold">What</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {year.rows.map((event) => (
                      <tr key={event.id} className="align-top">
                        <td className="px-4 py-2.5 font-semibold whitespace-nowrap">{longDate(event.date)}</td>
                        <td className="px-4 py-2.5">
                          {kindLabel[event.kind]}
                          {event.period ? `: ${event.period}` : null}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <h3 className="mt-6 font-heading text-xl tracking-tight text-foreground">Start dates</h3>
          <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-card text-sm">
            {starts.map((event) => (
              <li key={event.id} className="flex flex-wrap justify-between gap-x-4 gap-y-1 px-4 py-2.5">
                <span className="font-semibold">{longDate(event.date)}</span>
                <span>{event.title.replace("MTD for Income Tax starts", "Starts")}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            GOV.UK says HMRC will not give penalty points for late quarterly updates in the 2026 to 2027 tax year. Not sure when you start?{" "}
            <Link href="/deadline-checker" className="font-medium text-primary underline decoration-primary/30 underline-offset-4">
              Check your start date
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="font-heading text-3xl tracking-tight text-foreground">How to add it</h2>
          <dl className="mt-4 space-y-4">
            {howTo.map((item) => (
              <div key={item.device}>
                <dt className="font-semibold text-foreground">{item.device}</dt>
                <dd className="mt-1 text-base leading-7 text-foreground">{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="font-heading text-3xl tracking-tight text-foreground">Questions</h2>
          <div className="mt-4">
            <FaqList faqs={faqs} />
          </div>
        </section>

        <FreeDownloads items={["spreadsheet"]} placement="calendar-page" heading="Landlord? Keep your records in this" />

        <section>
          <h2 className="font-heading text-3xl tracking-tight text-foreground">Sources</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Checked on GOV.UK on {longDate(calendarChecked)}.</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6">
            {calendarSources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">This is general information, not tax advice.</p>
        </section>
      </div>
      <KeepReading links={keepReading("all")} />
    </article>
  );
}
