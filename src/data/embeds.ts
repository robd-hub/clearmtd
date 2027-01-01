import { siteConfig } from "@/config/site";

/**
 * The free tools other sites can embed, in the order /embed lists them. Each
 * `path` is a route handler in `src/app/embed/`. The id is the hash that opens
 * the tool on /embed, so keep it once it has been used in an email.
 */
export type EmbedTool = {
  id: string;
  name: string;
  /** The frame's title, read out by screen readers. */
  frameTitle: string;
  /** Who it suits and what it shows, in one sentence. */
  summary: string;
  path: string;
  /** The same tool on our own site. */
  sitePath: string;
  /**
   * The frame's height before the script fits it, and for good on sites that
   * strip scripts. Tall enough for the longest answer in a frame 600px or wider.
   */
  height: number;
};

export const embedTools: EmbedTool[] = [
  {
    id: "start-date-checker",
    name: "Start-date checker",
    frameTitle: "MTD start-date checker",
    summary: "Pick an income band and see when Making Tax Digital starts, the test HMRC uses and what to do next.",
    path: "/embed/checker",
    sitePath: "/deadline-checker",
    height: 1100,
  },
  {
    id: "threshold-calculator",
    name: "Threshold calculator",
    frameTitle: "MTD threshold calculator",
    summary: "Add takings and rent together and see if the total is over the £50,000, £30,000 or £20,000 threshold.",
    path: "/embed/threshold-calculator",
    sitePath: "/mtd-threshold-calculator",
    height: 640,
  },
  {
    id: "deadline-countdown",
    name: "Deadline countdown",
    frameTitle: "MTD deadline countdown",
    summary: "A live clock to the next quarterly update. It moves on to the next deadline by itself.",
    path: "/embed/deadline-countdown",
    sitePath: "/",
    height: 300,
  },
  {
    id: "rental-tax-calculator",
    name: "Rental tax calculator",
    frameTitle: "Rental income tax calculator",
    summary: "Work out the tax on rent after mortgage interest relief, now and at the higher rates planned from April 2027.",
    path: "/embed/rental-tax-calculator",
    sitePath: "/rental-income-tax-calculator",
    height: 960,
  },
  {
    id: "take-home-calculator",
    name: "Take-home pay calculator",
    frameTitle: "Take-home pay calculator",
    summary: "Turn a year’s profit into take-home pay after Income Tax, National Insurance and software.",
    path: "/embed/take-home-calculator",
    sitePath: "/take-home-pay-calculator",
    height: 860,
  },
  {
    id: "day-rate-calculator",
    name: "Day rate calculator",
    frameTitle: "Day rate calculator",
    summary: "Start from the pay someone wants and see the day rate and hourly rate that gets them there.",
    path: "/embed/day-rate-calculator",
    sitePath: "/what-to-charge-calculator",
    height: 1200,
  },
];

/** The code people paste into their own page. */
export function embedSnippet(tool: EmbedTool) {
  return `<iframe src="${siteConfig.url}${tool.path}" title="${tool.frameTitle}" width="100%" height="${tool.height}" style="border:0;max-width:720px" loading="lazy"></iframe>
<p>by <a href="${siteConfig.url}/">${siteConfig.name}</a></p>
<script>
addEventListener("message", function (e) {
  if (e.origin !== "${siteConfig.url}" || !e.data || !e.data.mtdbadgerHeight) return;
  document.querySelectorAll("iframe").forEach(function (f) {
    if (f.contentWindow === e.source) f.style.height = e.data.mtdbadgerHeight + "px";
  });
});
</script>`;
}
