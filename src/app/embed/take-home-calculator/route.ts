/** The take-home pay calculator as an embeddable frame (code on /embed). */
import { siteConfig } from "@/config/site";
import { calculatorScript, choice, embedLink, embedRates, field } from "@/lib/embed/calculator";
import { takeHomeScript } from "@/lib/embed/maths";
import { embedResponse } from "@/lib/embed/shell";
import { regions, taxYear } from "@/lib/take-home";

const render = `
  var r = takeHome(data.rates, amount("trading"), amount("property"), amount("software") * 12, chosen.region);
  set("total", pounds(r.takeHome));
  set("month", "About " + pounds(r.takeHome / 12) + " a month");
  rows([
    ["Profit before software", pounds(r.profit)],
    ["MTD software", "− " + pounds(r.software)],
    ["Income Tax", "− " + pounds(r.incomeTax)],
    ["Class 4 National Insurance", "− " + pounds(r.class4)],
    ["Take-home for the year", pounds(r.takeHome)]
  ]);
`;

export function GET() {
  return embedResponse({
    title: "Sole trader take-home pay calculator",
    canonicalPath: "/take-home-pay-calculator",
    heading: "What will you take home?",
    intro: `For sole traders and landlords, using ${taxYear} tax and National Insurance rates.`,
    body: `<div class="fields">
${field({ id: "trading", label: "Self-employed profit for the year", hint: "Sales or fees, minus allowable expenses.", value: "35,000" })}
${field({ id: "property", label: "Rental profit (optional)", hint: "Rent, minus allowable property costs.", value: "" })}
${field({ id: "software", label: "MTD software, per month", hint: "Leave it out of the profit figures.", value: "10" })}
</div>
${choice({ group: "region", legend: "Where you live", items: regions, chosen: "ruk", columns: "two" })}
<section class="result" aria-live="polite">
<p class="label">Estimated take-home</p>
<p class="big" id="total"></p>
<p class="muted" id="month"></p>
<ul class="rows" id="rows"></ul>
<div class="links">${embedLink(`${siteConfig.url}/#software`, "Compare MTD software")}</div>
</section>`,
    creditLabel: "Calculator",
    note: "An estimate before student loans, pension contributions, other income and reliefs.",
    data: { rates: embedRates },
    script: calculatorScript(takeHomeScript, render),
  });
}
