/** The rental income tax calculator as an embeddable frame (code on /embed). */
import { siteConfig } from "@/config/site";
import { calculatorScript, choice, embedLink, embedRates, field } from "@/lib/embed/calculator";
import { rentalTaxScript } from "@/lib/embed/maths";
import { embedResponse } from "@/lib/embed/shell";
import { rentalExample, rentalTaxSources, rentalTaxYears } from "@/lib/rental-tax";
import { regions } from "@/lib/take-home";

const [thisYear, nextYear] = rentalTaxYears;
const amount = (value: number) => value.toLocaleString("en-GB");

const render = `
  var rent = amount("rent"), costs = amount("costs"), interest = amount("interest"), other = amount("other");
  var r = data.years.map(function(year){ return rentalTax(data.rates, year, rent, costs, interest, other, chosen.region); });
  var now = r[0], next = r[1], change = Math.round(next.tax) - Math.round(now.tax);
  set("total", pounds(next.tax));
  set("verdict", change > 0 ? "That is " + pounds(change) + " more than in " + data.years[0].label + "." : "That is the same as in " + data.years[0].label + ".");
  function cells(id, key, minus){
    r.forEach(function(x, i){ var n = Math.round(x[key]); set(id + i, (minus && n > 0 ? "− " : "") + pounds(n)); });
  }
  cells("profit", "profit"); cells("before", "taxBeforeRelief"); cells("relief", "relief", true); cells("tax", "tax"); cells("left", "left");
  set("loss", now.loss > 0
    ? "Your costs are " + pounds(now.loss) + " more than your rent, so there is no tax on it. A loss can usually be set against later rental profit."
    : next.interestCarriedForward > 0 ? "Some of your mortgage interest gets no tax relief this year. It carries forward to later years." : "");
`;

const row = (id: string, label: string, total = false) =>
  `<tr${total ? ' class="total"' : ""}><th scope="row">${label}</th><td id="${id}0"></td><td id="${id}1"></td></tr>`;

export function GET() {
  return embedResponse({
    title: "Rental income tax calculator",
    canonicalPath: "/rental-income-tax-calculator",
    heading: "How much tax will you pay on your rent?",
    intro: "For landlords who own in their own name. See this tax year next to the higher rates planned from 6 April 2027.",
    body: `<div class="fields">
${field({ id: "rent", label: "Rent for the year", hint: "For a joint let, enter your share of everything.", value: amount(rentalExample.rent) })}
${field({ id: "costs", label: "Property costs", hint: "Repairs, agent fees, insurance. Not the mortgage.", value: amount(rentalExample.costs) })}
${field({ id: "interest", label: "Mortgage interest", hint: "Interest only, not the capital you pay back.", value: amount(rentalExample.interest) })}
${field({ id: "other", label: "Other income", hint: "Salary, pension or self-employed profit, before tax.", value: amount(rentalExample.otherIncome) })}
</div>
${choice({ group: "region", legend: "Where you live", items: regions, chosen: rentalExample.region, columns: "two" })}
<section class="result" aria-live="polite">
<p class="label">Income Tax on your rent, ${nextYear.label}</p>
<p class="big" id="total"></p>
<p class="verdict" id="verdict"></p>
<table class="years">
<thead><tr><th scope="col"><span class="sr">Figure</span></th><th scope="col">${thisYear.id.replace("-", "/")}</th><th scope="col">${nextYear.id.replace("-", "/")}</th></tr></thead>
<tbody>
${row("profit", "Rental profit")}
${row("before", "Tax before relief")}
${row("relief", "Mortgage interest relief")}
${row("tax", "Tax on your rent", true)}
${row("left", "Left after costs, interest and tax")}
</tbody>
</table>
<p class="muted" id="loss"></p>
<div class="links">${embedLink(`${siteConfig.url}/rental-income-tax-calculator`, "How this is worked out")}${embedLink(rentalTaxSources[1].href, "GOV.UK: the new rates")}</div>
</section>`,
    creditLabel: "Calculator",
    note: "An estimate for residential lets. The 2027 rates are announced but not yet law.",
    data: { rates: embedRates, years: rentalTaxYears },
    script: calculatorScript(rentalTaxScript, render),
  });
}
