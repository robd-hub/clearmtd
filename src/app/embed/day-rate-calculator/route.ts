/** The what to charge calculator as an embeddable frame (code on /embed). */
import { siteConfig } from "@/config/site";
import { calculatorScript, choice, embedLink, embedRates, field } from "@/lib/embed/calculator";
import { takeHomeScript } from "@/lib/embed/maths";
import { embedResponse } from "@/lib/embed/shell";
import { regions, taxYear, vatRegistration } from "@/lib/take-home";

const render = `
  var target = amount("target") * (chosen.per === "month" ? 12 : 1), expenses = amount("expenses"), software = amount("software") * 12;
  var days = Math.min(52, amount("weeks")) * Number(chosen.days), hours = Math.min(24, amount("hours"));
  var profit = profitForTakeHome(data.rates, target, software, chosen.region);
  var r = takeHome(data.rates, profit, 0, software, chosen.region);
  var turnover = profit + expenses, ready = target > 0 && days > 0, rate = ready ? turnover / days : 0;
  set("total", pounds(Math.ceil(rate)));
  set("hour", ready && hours > 0 ? "or " + pounds(Math.ceil(rate / hours)) + " an hour" : "Add your hours for an hourly rate");
  rows([
    ["Turnover you need, over " + Math.round(days) + " billable days", pounds(turnover)],
    ["Business expenses", "− " + pounds(expenses)],
    ["MTD software", "− " + pounds(r.software)],
    ["Income Tax", "− " + pounds(r.incomeTax)],
    ["Class 4 National Insurance", "− " + pounds(r.class4)],
    ["Take-home for the year", pounds(r.takeHome)]
  ]);
  set("vat", ready && turnover > data.vat
    ? "This is over the " + pounds(data.vat) + " VAT registration threshold, so you would register for VAT and add it on top of these rates."
    : "If you are VAT-registered, add VAT on top of these rates.");
`;

export function GET() {
  return embedResponse({
    title: "Sole trader day rate calculator",
    canonicalPath: "/what-to-charge-calculator",
    heading: "What should you charge?",
    intro: `The day rate a sole trader needs for the take-home pay they want, using ${taxYear} tax rates.`,
    body: `<div class="fields">
${field({ id: "target", label: "Take-home pay you want", hint: "After tax, National Insurance and costs.", value: "30,000" })}
${field({ id: "expenses", label: "Business expenses for the year", hint: "Travel, equipment, phone, insurance.", value: "3,000" })}
${field({ id: "weeks", label: "Weeks you work a year", hint: "52, minus holidays and sick days.", value: "46", suffix: "weeks" })}
${field({ id: "hours", label: "Hours you bill in a day", hint: "Used for the hourly rate.", value: "7", suffix: "hours" })}
${field({ id: "software", label: "MTD software, per month", hint: "Leave it out of your expenses above.", value: "10" })}
</div>
${choice({ group: "per", legend: "Take-home is per", items: [{ id: "year", label: "Year" }, { id: "month", label: "Month" }], chosen: "year", columns: "two" })}
${choice({ group: "days", legend: "Days you can bill each week", items: ["3", "4", "5"].map((id) => ({ id, label: `${id} days` })), chosen: "4", columns: "three" })}
${choice({ group: "region", legend: "Where you live", items: regions, chosen: "ruk", columns: "two" })}
<section class="result" aria-live="polite">
<p class="label">Charge at least</p>
<p class="big"><span id="total"></span> <small>a day</small></p>
<p class="muted" id="hour"></p>
<ul class="rows" id="rows"></ul>
<p class="muted" id="vat"></p>
<div class="links">${embedLink(`${siteConfig.url}/deadline-checker`, "Check when MTD starts for you")}</div>
</section>`,
    creditLabel: "Calculator",
    note: "An estimate for self-employed income only, before student loans, pension contributions and reliefs.",
    data: { rates: embedRates, vat: vatRegistration.threshold },
    script: calculatorScript(takeHomeScript, render),
  });
}
