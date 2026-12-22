/** The MTD threshold calculator as an embeddable frame (code on /embed). */
import { siteConfig } from "@/config/site";
import { calculatorScript, choice, embedLink, field } from "@/lib/embed/calculator";
import { qualifyingScript } from "@/lib/embed/maths";
import { embedResponse } from "@/lib/embed/shell";
import { qualifyingSources, thresholdYears } from "@/lib/qualifying-income";

const render = `
  var takings = amount("takings"), rent = amount("rent");
  var r = qualifyingIncome(data.years, takings, rent, chosen.year);
  set("total", pounds(r.qualifying));
  set("for", "for " + r.year.label);
  set("verdict", r.over
    ? "That is more than " + pounds(r.year.threshold) + ", so you use MTD from " + r.year.start + "."
    : "That is not more than " + pounds(r.year.threshold) + ", so you do not need MTD from " + r.year.start + ".");
  set("later", r.later ? "If your " + r.later.label + " income is the same, it is more than " + pounds(r.later.threshold) + ", so you would start on " + r.later.start + "." : "");
`;

export function GET() {
  return embedResponse({
    title: "MTD threshold calculator",
    canonicalPath: "/mtd-threshold-calculator",
    heading: "Are you over the Making Tax Digital threshold?",
    intro: "HMRC tests your takings and rent before expenses. PAYE salary, pensions and dividends stay out.",
    body: `${choice({
      group: "year",
      legend: "Tax year your figures are for",
      items: thresholdYears.map((year) => ({
        id: year.id,
        label: year.id.replace("-", "/"),
        detail: `£${year.threshold.toLocaleString("en-GB")} test`,
      })),
      chosen: "2025-26",
      columns: "three",
    })}
<div class="fields">
${field({ id: "takings", label: "Self-employed takings", hint: "Sales or fees for the year, before expenses.", value: "18,000" })}
${field({ id: "rent", label: "Rent received", hint: "Before costs. For a joint let, enter your share.", value: "14,400" })}
</div>
<section class="result" aria-live="polite">
<p class="label">Your qualifying income</p>
<p class="big" id="total"></p>
<p class="muted" id="for"></p>
<p class="verdict" id="verdict"></p>
<p class="muted" id="later"></p>
<div class="links">${embedLink(`${siteConfig.url}/#software`, "Compare MTD software")}${embedLink(qualifyingSources[0].href, "GOV.UK: qualifying income")}</div>
</section>`,
    creditLabel: "Calculator",
    data: { years: thresholdYears },
    script: calculatorScript(qualifyingScript, render),
  });
}
