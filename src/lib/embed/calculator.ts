import { amountScript } from "@/lib/embed/maths";
import { escapeHtml } from "@/lib/embed/shell";
import { allowanceTaperStart, class4, incomeTaxBands, personalAllowance } from "@/lib/take-home";

/** The rates the take-home and day-rate frames work from, straight from `take-home.ts`. */
export const embedRates = { personalAllowance, allowanceTaperStart, incomeTaxBands, class4 };

export function field({
  id,
  label,
  hint,
  value,
  suffix,
}: {
  id: string;
  label: string;
  hint: string;
  value: string;
  /** Shown after the figure. Without one, the field is in pounds. */
  suffix?: string;
}) {
  return `<div class="field"><label for="${id}">${escapeHtml(label)}</label><p class="hint" id="${id}-hint">${escapeHtml(hint)}</p><div class="input ${suffix ? "suf" : "pre"}"><span aria-hidden="true">${suffix ? escapeHtml(suffix) : "£"}</span><input id="${id}" type="text" inputmode="decimal" autocomplete="off" aria-describedby="${id}-hint" value="${escapeHtml(value)}"></div></div>`;
}

export function choice({
  group,
  legend,
  items,
  chosen,
  columns,
}: {
  group: string;
  legend: string;
  items: { id: string; label: string; detail?: string }[];
  chosen: string;
  columns: "two" | "three";
}) {
  const buttons = items
    .map(
      (item) =>
        `<button type="button" data-group="${group}" data-id="${escapeHtml(item.id)}" aria-pressed="${item.id === chosen}">${escapeHtml(item.label)}${item.detail ? `<small>${escapeHtml(item.detail)}</small>` : ""}</button>`,
    )
    .join("");
  return `<fieldset><legend>${escapeHtml(legend)}</legend><div class="grid ${columns}">${buttons}</div></fieldset>`;
}

/**
 * Wraps a calculator's `render()`: it runs on load and whenever a field or a
 * button changes. `render` can use `data`, `chosen` (by group), `amount(id)`,
 * `pounds(n)`, `set(id, text)` and `rows(list)`.
 */
export function calculatorScript(maths: string, render: string) {
  return `
(function(){
${amountScript}${maths}
var data = JSON.parse(document.getElementById("data").textContent), chosen = {};
var format = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
function pounds(n){ return format.format(n); }
function amount(id){ return parseAmount(document.getElementById(id).value); }
function set(id, text){ var n = document.getElementById(id); n.textContent = text; n.hidden = !text; }
function rows(list){
  var ul = document.getElementById("rows");
  ul.textContent = "";
  list.forEach(function(r){
    var li = document.createElement("li");
    r.forEach(function(text){ var s = document.createElement("span"); s.textContent = text; li.appendChild(s); });
    ul.appendChild(li);
  });
}
function render(){
${render}
}
document.querySelectorAll("button[data-group]").forEach(function(b){
  var group = b.getAttribute("data-group");
  if (b.getAttribute("aria-pressed") === "true") chosen[group] = b.getAttribute("data-id");
  b.addEventListener("click", function(){
    chosen[group] = b.getAttribute("data-id");
    document.querySelectorAll('button[data-group="' + group + '"]').forEach(function(o){ o.setAttribute("aria-pressed", String(o === b)); });
    render();
  });
});
document.querySelectorAll("input").forEach(function(i){ i.addEventListener("input", render); });
render();
})();
`;
}

/** A link inside a frame, opening our site in a new tab. */
export function embedLink(href: string, label: string) {
  return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`;
}
