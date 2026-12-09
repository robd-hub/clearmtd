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

const govUkUrl =
  "https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax";

function absolute(href: string) {
  return href.startsWith("/") ? `${siteConfig.url}${href}` : href;
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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

const styles = `
*{box-sizing:border-box}
html,body{margin:0;background:transparent}
body{font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#2b3440}
.box{border:1px solid #ddd5c6;border-radius:12px;background:#fdfcf8;padding:16px;max-width:720px}
h1{font:600 1.35rem/1.2 Georgia,"Times New Roman",serif;margin:0}
p{margin:.5rem 0 0}
.muted{color:#5b6470;font-size:.875rem}
fieldset{border:0;margin:14px 0 0;padding:0}
legend{font-size:.72rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#5b6470;margin-bottom:6px}
.grid{display:grid;gap:8px}
.bands{grid-template-columns:repeat(2,minmax(0,1fr))}
.people{grid-template-columns:repeat(3,minmax(0,1fr))}
button{min-height:44px;padding:6px 10px;border-radius:8px;border:1px solid #ddd5c6;background:#fff;color:#2b3440;font:500 .875rem/1.25 system-ui,sans-serif;cursor:pointer}
button small{display:block;font-size:.75rem;font-weight:400;opacity:.8}
button:hover{border-color:#1f5c52}
button[aria-pressed="true"]{background:#1f5c52;border-color:#1f5c52;color:#fbf9f3}
button:focus-visible,a:focus-visible{outline:2px solid #1f5c52;outline-offset:2px}
.result{margin-top:14px;border:1px solid #c7ddd6;border-radius:8px;background:#ecf6f1;padding:14px}
.label{font-size:.72rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#1f5c52;margin:0}
.status{font:600 2rem/1.1 Georgia,"Times New Roman",serif;margin:4px 0 0}
ol{margin:10px 0 0;padding-left:20px;font-size:.875rem}
li+li{margin-top:6px}
.links{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:12px;font-size:.875rem;font-weight:500}
a{color:#1f5c52}
.credit{margin-top:14px;font-size:.75rem;color:#5b6470}
.verdict{font-weight:600;color:#1f5c52;margin-top:6px}
.count{font:600 1.2rem/1.3 Georgia,"Times New Roman",serif;margin-top:8px}
.count b{color:#1f5c52}
@media (prefers-reduced-motion:no-preference){.result{animation:pop .38s ease-out both}@keyframes pop{from{opacity:.4;transform:translateY(6px)}to{opacity:1;transform:none}}}
`;

const script = `
(function(){
  var data = JSON.parse(document.getElementById("results").textContent);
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
  // Report the height of the checker itself. The page's scrollHeight is never less than the frame, so it could not shrink.
  var lastHeight = 0;
  function postHeight(){
    var h = Math.ceil(document.body.getBoundingClientRect().height);
    if (!h || h === lastHeight) return;
    lastHeight = h;
    try { parent.postMessage({ mtdbadgerHeight: h }, "*"); } catch (e) {}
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
  if (window.ResizeObserver) new ResizeObserver(postHeight).observe(document.body);
  addEventListener("load", postHeight);
  addEventListener("resize", postHeight);
  postHeight();
})();
`;

function page() {
  const results = JSON.stringify(buildResults()).replace(/</g, "\\u003c");
  const name = escapeHtml(siteConfig.name);
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>MTD start-date checker · ${name}</title>
<link rel="canonical" href="${siteConfig.url}/deadline-checker">
<style>${styles}</style>
</head>
<body>
<main class="box">
<h1>When do you start Making Tax Digital?</h1>
<p class="muted">Qualifying income is gross self-employment plus property income, before expenses. HMRC’s test is “more than” the threshold, on an earlier tax return.</p>
<fieldset><legend>Income band</legend><div class="grid bands">${choiceButtons("band", incomeBands)}</div></fieldset>
<fieldset><legend>You are</legend><div class="grid people">${choiceButtons("person", personTypes)}</div></fieldset>
<section id="result" class="result" aria-live="polite" hidden></section>
<p class="credit">Checker by <a href="${siteConfig.url}/" target="_blank" rel="noopener">${name}</a>. General information, not tax advice.</p>
</main>
<script type="application/json" id="results">${results}</script>
<script>${script}</script>
</body>
</html>`;
}

export function GET() {
  return new Response(page(), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Content-Security-Policy": "frame-ancestors *",
    },
  });
}
