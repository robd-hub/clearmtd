#!/usr/bin/env node
/**
 * Checks that the embeddable calculators give the same answers as the site's
 * own. The frames repeat the sums as plain script (src/lib/embed/maths.ts), so
 * run `npm run check-embeds` after changing take-home.ts or qualifying-income.ts.
 * Needs Node 22.18 or later, which runs TypeScript files directly.
 */
import assert from "node:assert/strict";
import { qualifyingScript, takeHomeScript } from "../src/lib/embed/maths.ts";
import { qualifyingIncome, thresholdYears } from "../src/lib/qualifying-income.ts";
import * as tax from "../src/lib/take-home.ts";

const embed = new Function(
  `${qualifyingScript}${takeHomeScript}return { qualifyingIncome, takeHome, profitForTakeHome };`,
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
console.log(`Embeds match the site on ${checked} checks.`);
