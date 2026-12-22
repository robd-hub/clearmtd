/**
 * The sums behind the embeddable calculators, as plain browser script.
 *
 * The frames load no framework, so these repeat the logic in
 * `qualifying-income.ts` and `take-home.ts`. Rates and thresholds are not
 * repeated: they are passed in from those files. After changing either file,
 * run `npm run check-embeds`, which compares the two on thousands of inputs.
 */
export const amountScript = `
function parseAmount(raw){
  var clean = raw.replace(/[£,\\s]/g, "").toLowerCase();
  if (!clean) return 0;
  var k = clean.slice(-1) === "k", value = parseFloat(k ? clean.slice(0, -1) : clean);
  if (!isFinite(value) || value < 0) return 0;
  return Math.min(10000000, k ? value * 1000 : value);
}
`;

/** `years` is `thresholdYears`. */
export const qualifyingScript = `
function qualifyingIncome(years, takings, rent, yearId){
  var i = 0;
  while (years[i].id !== yearId) i++;
  var year = years[i], total = takings + rent, over = total > year.threshold, later = null;
  for (var j = i + 1; !over && !later && j < years.length; j++) if (total > years[j].threshold) later = years[j];
  return { qualifying: total, year: year, over: over, later: later };
}
`;

/** `rates` is `embedRates` below. A band with no top has `upTo: null` once it has been through JSON. */
export const takeHomeScript = `
function taxAndNi(rates, trading, property, region){
  var income = trading + property;
  var allowance = Math.max(0, rates.personalAllowance - Math.floor(Math.max(0, income - rates.allowanceTaperStart) / 2));
  var left = Math.max(0, income - allowance), floor = 0, tax = 0;
  rates.incomeTaxBands[region].forEach(function(band){
    var top = band.upTo === null ? Infinity : band.upTo, amount = Math.min(left, top - floor);
    tax += amount * band.rate; left -= amount; floor = top;
  });
  var c = rates.class4;
  var ni = Math.max(0, Math.min(trading, c.upperProfitsLimit) - c.lowerProfitsLimit) * c.mainRate + Math.max(0, trading - c.upperProfitsLimit) * c.additionalRate;
  return { allowance: allowance, tax: tax, ni: ni };
}
function takeHome(rates, trading, property, software, region){
  var fromTrading = Math.min(trading, software), fromProperty = Math.min(property, software - fromTrading);
  var t = taxAndNi(rates, trading - fromTrading, property - fromProperty, region);
  return { profit: trading + property, software: software, incomeTax: t.tax, class4: t.ni, takeHome: trading + property - software - t.tax - t.ni };
}
function profitForTakeHome(rates, target, software, region){
  if (target === 0) return software;
  var low = 0, high = Math.max(1000, target * 2 + software);
  function at(profit){ return takeHome(rates, profit, 0, software, region).takeHome; }
  while (at(high) < target && high < 1e9) high *= 2;
  for (var i = 0; i < 80 && high - low > 0.005; i++) {
    var mid = (low + high) / 2;
    if (at(mid) < target) low = mid; else high = mid;
  }
  return high;
}
`;
