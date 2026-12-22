/**
 * The countdown to the next quarterly update as an embeddable frame (code on
 * /embed). The dates are listed at build time from the same functions as the
 * home page clock; the browser picks the next one.
 */
import { siteConfig } from "@/config/site";
import { calendarSources, countdownFor, mtdStartDates, ukEndOfDay } from "@/lib/deadlines";
import { embedLink } from "@/lib/embed/calculator";
import { embedResponse } from "@/lib/embed/shell";

/** The first deadline to list. Fixed, so the page stays static. */
const firstDay = "2026-12-01";
const howMany = 40;

function nextDay(date: string) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
}

function updates() {
  const list: { end: number; due: string; period: string }[] = [];
  let from = firstDay;
  while (list.length < howMany) {
    const next = countdownFor("over50", from);
    if (!next) break;
    list.push({ end: ukEndOfDay(next.dueDate), due: next.dueLabel, period: next.period });
    from = nextDay(next.dueDate);
  }
  return list;
}

const script = `
(function(){
  var data = JSON.parse(document.getElementById("data").textContent);
  var reduced = matchMedia("(prefers-reduced-motion: reduce)");
  var ukDay = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" });
  function get(id){ return document.getElementById(id); }
  function set(id, text){ var n = get(id); if (n.textContent !== text) n.textContent = text; }
  function two(n){ return (n < 10 ? "0" : "") + n; }
  function dayCount(n){ return n.toLocaleString("en-GB") + (n === 1 ? " day" : " days"); }
  function tick(){
    var now = Date.now(), next = null, start = null, i;
    for (i = 0; i < data.updates.length && !next; i++) if (data.updates[i].end > now) next = data.updates[i];
    if (!next) { get("clock").hidden = true; return; }
    var left = next.end - now, days = Math.floor(left / 86400000);
    set("days", days.toLocaleString("en-GB"));
    set("days-label", days === 1 ? "Day" : "Days");
    set("hours", two(Math.floor(left / 3600000) % 24));
    set("mins", two(Math.floor(left / 60000) % 60));
    set("secs", two(Math.floor(left / 1000) % 60));
    get("secs-unit").hidden = reduced.matches;
    set("said", dayCount(days) + " until the next quarterly update.");
    set("due", "Quarterly update due " + next.due + ", for " + next.period + ".");
    var today = Date.parse(ukDay.format(now) + "T00:00:00Z");
    for (i = 0; i < data.starts.length && !start; i++) if (Date.parse(data.starts[i].date + "T00:00:00Z") >= today) start = data.starts[i];
    if (start) {
      var date = new Date(start.date + "T00:00:00Z"), wait = Math.round((date - today) / 86400000);
      set("start", wait === 0
        ? "MTD starts today for income over " + start.threshold + "."
        : "MTD starts for income over " + start.threshold + " on " + date.toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" }) + ", in " + dayCount(wait) + ".");
    } else set("start", "");
  }
  tick();
  setInterval(tick, 1000);
})();
`;

const unit = (id: string, label: string) =>
  `<div class="unit" id="${id}-unit"><b id="${id}">00</b><small id="${id}-label">${label}</small></div>`;

export function GET() {
  return embedResponse({
    title: "MTD deadline countdown",
    canonicalPath: "/",
    heading: "Next Making Tax Digital deadline",
    body: `<p class="sr" id="said"></p>
<div class="clock" id="clock" aria-hidden="true">${unit("days", "Days")}${unit("hours", "Hrs")}${unit("mins", "Mins")}${unit("secs", "Secs")}</div>
<p id="due"></p>
<p class="muted" id="start"></p>
<div class="links">${embedLink(`${siteConfig.url}/deadline-checker`, "Check your start date")}${embedLink(calendarSources[0].url, "GOV.UK: quarterly updates")}</div>`,
    creditLabel: "Countdown",
    data: { updates: updates(), starts: mtdStartDates },
    script,
  });
}
