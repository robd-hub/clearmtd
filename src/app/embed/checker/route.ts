/**
 * The start-date checker as a standalone page that other sites can put in an
 * iframe (see /embed for the copy-and-paste code).
 *
 * It is a route handler rather than a page so it renders without the site
 * header and footer. The answers come from the same `deadlineResult()` as the
 * site's own checker, so the two can never disagree. It reads nothing from
 * the request, so Next.js prerenders it at build time.
 */
import { siteConfig } from "@/config/site";
import {
  deadlineResult,
  firstUpdateDue,
  incomeBands,
  personTypes,
  type DeadlineResult,
} from "@/lib/deadlines";
import { embedResponse, escapeHtml } from "@/lib/embed/shell";

const govUkUrl =
  "https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax";

function absolute(href: string) {
  return href.startsWith("/") ? `${siteConfig.url}${href}` : href;
}

type EmbedResult = Pick<DeadlineResult, "status" | "when" | "test" | "steps"> & {
  verdict: string;
  /** First quarterly due date ("YYYY-MM-DD") before joining, or "next" once in, or null. */
  due: string | null;
  links: { href: string; label: string }[];
};

function buildResults() {
  const results: Record<string, EmbedResult> = {};
  for (const band of incomeBands) {
    for (const person of personTypes) {
      const result = deadlineResult(band.id, person.id);
      const links = [{ href: absolute(result.softwareHref), label: result.softwareLabel }];
      if (result.guideHref && result.guideLabel) {
        links.push({ href: absolute(result.guideHref), label: result.guideLabel });
      }
      links.push({ href: govUkUrl, label: "GOV.UK eligibility guidance" });
      results[`${band.id}:${person.id}`] = {
        status: result.status,
        verdict: result.badgerLine,
        due: band.id === "under20" ? null : (firstUpdateDue[band.id] ?? "next"),
        when: result.when,
        test: result.test,
        steps: result.steps,
        links,
      };
    }
  }
  return results;
}

function choiceButtons(group: string, items: { id: string; label: string; detail?: string }[]) {
  return items
    .map(
      (item) =>
        `<button type="button" data-group="${group}" data-id="${escapeHtml(item.id)}" aria-pressed="false">${escapeHtml(item.label)}${item.detail ? `<small>${escapeHtml(item.detail)}</small>` : ""}</button>`,
    )
    .join("");
}

const script = `
(function(){
  var data = JSON.parse(document.getElementById("data").textContent);
  var chosen = { band: null, person: null };
  var out = document.getElementById("result");
  function el(tag, cls, text){ var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  function dayNo(y, m, d){ return Math.round(Date.UTC(y, m - 1, d) / 86400000); }
  function countdown(due){
    if (!due) return null;
    var t = new Date(), now = dayNo(t.getFullYear(), t.getMonth() + 1, t.getDate());
    if (due !== "next") {
      var p = due.split("-").map(Number), days = dayNo(p[0], p[1], p[2]) - now;
      if (days >= 0) return { which: "first", days: days, label: p[2] + " " + months[p[1] - 1] + " " + p[0] };
    }
    for (var y = t.getFullYear(); y <= t.getFullYear() + 1; y++) {
      for (var i = 0, ms = [2, 5, 8, 11]; i < ms.length; i++) {
        var n = dayNo(y, ms[i], 7) - now;
        if (n >= 0) return { which: "next", days: n, label: "7 " + months[ms[i] - 1] + " " + y };
      }
    }
    return null;
  }
  function render(){
    out.textContent = "";
    out.style.animation = "none"; void out.offsetWidth; out.style.animation = "";
    var r = chosen.band && chosen.person ? data[chosen.band + ":" + chosen.person] : null;
    if (!r) { out.hidden = true; postHeight(); return; }
    out.hidden = false;
    out.appendChild(el("p", "label", "Start date"));
    out.appendChild(el("p", "status", r.status));
    out.appendChild(el("p", "verdict", r.verdict));
    var c = countdown(r.due);
    if (c) {
      var cp = el("p", "count");
      if (c.days === 0) { cp.textContent = "Your " + c.which + " quarterly update is due today"; }
      else { var b = el("b", null, c.days.toLocaleString("en-GB") + (c.days === 1 ? " day" : " days")); cp.appendChild(b); cp.appendChild(document.createTextNode(" to your " + c.which + " quarterly update")); }
      out.appendChild(cp);
      out.appendChild(el("p", "muted", "Due " + c.label + "."));
    }
    out.appendChild(el("p", null, r.when));
    out.appendChild(el("p", "muted", r.test));
    var ol = el("ol");
    r.steps.forEach(function(s){ ol.appendChild(el("li", null, s)); });
    out.appendChild(ol);
    var links = el("div", "links");
    r.links.forEach(function(l){ var a = el("a", null, l.label); a.href = l.href; a.target = "_blank"; a.rel = "noopener"; links.appendChild(a); });
    out.appendChild(links);
    postHeight();
  }
  document.querySelectorAll("button[data-group]").forEach(function(b){
    b.addEventListener("click", function(){
      var group = b.getAttribute("data-group");
      chosen[group] = b.getAttribute("data-id");
      document.querySelectorAll('button[data-group="' + group + '"]').forEach(function(o){ o.setAttribute("aria-pressed", String(o === b)); });
      render();
    });
  });
})();
`;

export function GET() {
  return embedResponse({
    title: "MTD start-date checker",
    canonicalPath: "/deadline-checker",
    heading: "When do you start Making Tax Digital?",
    intro:
      "Qualifying income is gross self-employment plus property income, before expenses. HMRC’s test is “more than” the threshold, on an earlier tax return.",
    body: `<fieldset><legend>Income band</legend><div class="grid bands">${choiceButtons("band", incomeBands)}</div></fieldset>
<fieldset><legend>You are</legend><div class="grid people">${choiceButtons("person", personTypes)}</div></fieldset>
<section id="result" class="result" aria-live="polite" hidden></section>`,
    creditLabel: "Checker",
    data: buildResults(),
    script,
  });
}
