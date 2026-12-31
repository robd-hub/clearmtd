#!/usr/bin/env node
/**
 * Checks that the embeddable calculators give the same answers as the site's
 * own. The frames repeat the sums as plain script (src/lib/embed/maths.ts), so
 * run `npm run check-embeds` after changing take-home.ts, qualifying-income.ts
 * or rental-tax.ts. It also checks the rental sums against GOV.UK's examples.
 * Needs Node 22.18 or later, which runs TypeScript files directly.
 */
import assert from "node:assert/strict";
import { qualifyingScript, rentalTaxScript, takeHomeScript } from "../src/lib/embed/maths.ts";
import { qualifyingIncome, thresholdYears } from "../src/lib/qualifying-income.ts";
import { rentalTax, rentalTaxYears } from "../src/lib/rental-tax.ts";
import * as tax from "../src/lib/take-home.ts";

const embed = new Function(
  `${qualifyingScript}${takeHomeScript}${rentalTaxScript}return { qualifyingIncome, takeHome, profitForTakeHome, rentalTax };`,
)();
const { personalAllowance, allowanceTaperStart, incomeTaxBands, class4 } = tax;
// Through JSON, as the frames receive it.
const rates = JSON.parse(JSON.stringify({ personalAllowance, allowanceTaperStart, incomeTaxBands, class4 }));
const close = (a, b, what) => assert.ok(Math.abs(a - b) < 0.02, `${what}: site ${a}, embed ${b}`);

const edges = [0, 1, 7_105, 12_570, 12_571, 20_000, 20_001, 30_000, 30_001, 50_000, 50_001, 50_270, 100_000, 125_140, 200_000];
const amounts = [...edges, ...Array.from({ length: 25 }, (_, i) => i * 6_137.5)];
let checked = 0;
for (const a of amounts) {
  for (const b of amounts) {
    for (const year of thresholdYears) {
      const site = qualifyingIncome({ takings: a, rent: b, expenses: 0, yearId: year.id });
      const frame = embed.qualifyingIncome(thresholdYears, a, b, year.id);
      const pick = ({ qualifying, year: y, over, later }) => ({ qualifying, y: y.id, over, later: later?.id ?? null });
      assert.deepEqual(pick(frame), pick(site));
      checked++;
    }
    for (const region of ["ruk", "scotland"]) {
      for (const software of [0, 120, 300]) {
        const site = tax.takeHome({ tradingProfit: a, propertyProfit: b, softwareYearly: software, region });
        const frame = embed.takeHome(rates, a, b, software, region);
        const what = `${region} ${a} + ${b}, software ${software}`;
        for (const key of ["takeHome", "incomeTax", "class4"]) close(site[key], frame[key], `${key}, ${what}`);
        checked++;
      }
    }
  }
  for (const region of ["ruk", "scotland"]) {
    close(tax.profitForTakeHome(a, 120, region), embed.profitForTakeHome(rates, a, 120, region), `profit for ${a}, ${region}`);
    checked++;
  }
}

// Rental tax: the frame against the site, for both years.
const frameYears = JSON.parse(JSON.stringify(rentalTaxYears));
const rentalAmounts = [0, 1_000, 9_000, 12_570, 14_400, 26_000, 50_270, 90_000, 101_001, 125_140, 200_000];
rentalTaxYears.forEach((year, i) => {
  for (const region of ["ruk", "scotland"])
    for (const rent of rentalAmounts)
      for (const costs of [0, 2_400, 15_000])
        for (const interest of [0, 5_000, 40_000])
          for (const otherIncome of rentalAmounts) {
            const site = rentalTax(year, { rent, costs, interest, otherIncome, region });
            const frame = embed.rentalTax(rates, frameYears[i], rent, costs, interest, otherIncome, region);
            for (const key of Object.keys(site)) close(site[key], frame[key], `rental ${key}, ${year.id} ${region} ${rent}/${costs}/${interest}/${otherIncome}`);
            assert.ok(site.relief >= 0 && site.taxBeforeRelief >= -0.01);
            checked++;
          }
});

// GOV.UK's own worked examples. The landlord case studies use 2016 to 2017 bands.
const [thisYear, nextYear] = rentalTaxYears;
const caseBands = [[32_000, 0.2], [139_000, 0.4], [Infinity, 0.45]].map(([upTo, rate]) => ({ name: "", upTo, rate, property: rate }));
const caseYear = { ...thisYear, bands: { ruk: caseBands, scotland: caseBands } };
const caseRates = { ...rates, personalAllowance: 11_000 };
const total = (r, year, rent, costs, interest, other) =>
  embed.rentalTax(r, year, rent, costs, interest, other, "ruk").tax + embed.rentalTax(r, year, other, 0, 0, 0, "ruk").tax;
close(total(caseRates, caseYear, 52_000, 9_000, 20_000, 0), 2_400, "GOV.UK example 1");
close(total(caseRates, caseYear, 18_000, 2_000, 8_000, 35_000), 8_000, "GOV.UK example 2");
close(total(caseRates, caseYear, 20_000, 7_000, 15_000, 36_000), 6_200, "GOV.UK example 4");
// Technical note example, at the 22% rate it was written for: £660 less £220.
const noteYear = { ...nextYear, reliefRate: 0.22, bands: { ruk: nextYear.bands.ruk.map((b) => ({ ...b, property: b.rate + 0.02 })) } };
close(rentalTax(noteYear, { rent: 3_000, costs: 0, interest: 1_000, otherIncome: 30_000, region: "ruk" }).tax, 440, "technical note example");
checked += 4;
console.log(`Embeds match the site on ${checked} checks.`);
