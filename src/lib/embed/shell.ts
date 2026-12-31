/**
 * The shared page around every embeddable tool (see /embed). Each tool is a
 * route handler that returns this small standalone page, so it renders without
 * the site header and footer. It reads nothing from the request, so Next.js
 * prerenders it at build time. No cookies, no analytics, nothing sent anywhere.
 */
import { siteConfig } from "@/config/site";

export function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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
.fields{display:grid;gap:14px;margin-top:14px}
@media (min-width:520px){.fields{grid-template-columns:repeat(2,minmax(0,1fr))}}
.field label{display:block;font-size:.875rem;font-weight:600}
.field .hint{margin:2px 0 6px;font-size:.75rem;color:#5b6470}
.field{display:flex;flex-direction:column}
.field .input{position:relative;margin-top:auto}
.field input{width:100%;height:44px;border:1px solid #ddd5c6;border-radius:8px;background:#fff;color:#2b3440;font:400 1rem system-ui,sans-serif;padding:0 12px}
.field .pre input{padding-left:26px}
.field .suf input{padding-right:64px}
.field .input span{position:absolute;top:0;line-height:44px;color:#5b6470}
.field .pre span{left:12px}
.field .suf span{right:12px;font-size:.875rem}
input:focus-visible{outline:2px solid #1f5c52;outline-offset:1px}
.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.three{grid-template-columns:repeat(3,minmax(0,1fr))}
.big{font:600 2.25rem/1.1 Georgia,"Times New Roman",serif;margin:4px 0 0;font-variant-numeric:tabular-nums}
.big small{font-size:1.1rem;color:#5b6470}
.rows{list-style:none;margin:10px 0 0;padding:0;font-size:.875rem}
.rows li{display:flex;justify-content:space-between;gap:16px;padding:8px 0;margin:0;border-top:1px solid #c7ddd6}
.rows li:last-child{font-weight:600}
.rows span:last-child{font-variant-numeric:tabular-nums;white-space:nowrap}
.years{width:100%;margin-top:10px;border-collapse:collapse;font-size:.875rem}
.years th,.years td{padding:8px 0 8px 10px;text-align:right;vertical-align:top;font-variant-numeric:tabular-nums}
.years td{white-space:nowrap}
.years th:first-child{padding-left:0;text-align:left;font-weight:400}
.years thead th{font-size:.75rem;font-weight:600;color:#1f5c52}
.years tbody tr{border-top:1px solid #c7ddd6}
.years .total th,.years .total td{font-weight:600}
.clock{display:flex;gap:8px;margin-top:12px}
.unit{flex:1;max-width:96px;border:1px solid #c7ddd6;border-radius:8px;background:#fff;padding:10px 4px;text-align:center}
.unit b{display:block;font:600 1.9rem/1 Georgia,"Times New Roman",serif;font-variant-numeric:tabular-nums}
.unit small{display:block;margin-top:4px;font-size:.7rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#5b6470}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:no-preference){.result{animation:pop .38s ease-out both}@keyframes pop{from{opacity:.4;transform:translateY(6px)}to{opacity:1;transform:none}}}
`;

/** Tells the page around the frame how tall the tool is. Tools can also call `postHeight()`. */
const heightScript = `
// Report the height of the tool itself. The page's scrollHeight is never less than the frame, so it could not shrink.
var lastHeight = 0;
function postHeight(){
  var h = Math.ceil(document.body.getBoundingClientRect().height);
  if (!h || h === lastHeight) return;
  lastHeight = h;
  try { parent.postMessage({ mtdbadgerHeight: h }, "*"); } catch (e) {}
}
if (window.ResizeObserver) new ResizeObserver(postHeight).observe(document.body);
addEventListener("load", postHeight);
addEventListener("resize", postHeight);
postHeight();
`;

type EmbedPage = {
  title: string;
  /** The page on our own site with the same tool. */
  canonicalPath: string;
  heading: string;
  intro?: string;
  /** Trusted HTML, built from our own data. */
  body: string;
  /** "Checker", "Calculator" or "Countdown", for "… by MTDbadger". */
  creditLabel: string;
  /** Extra sentence after "General information, not tax advice." */
  note?: string;
  /** Read by the script from the element with the id "data". */
  data: unknown;
  script: string;
};

export function embedResponse(page: EmbedPage) {
  const name = escapeHtml(siteConfig.name);
  const canonical = page.canonicalPath === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${page.canonicalPath}`;
  const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escapeHtml(page.title)} · ${name}</title>
<link rel="canonical" href="${canonical}">
<style>${styles}</style>
</head>
<body>
<main class="box">
<h1>${escapeHtml(page.heading)}</h1>
${page.intro ? `<p class="muted">${escapeHtml(page.intro)}</p>` : ""}
${page.body}
<p class="credit">${escapeHtml(page.creditLabel)} by <a href="${siteConfig.url}/" target="_blank" rel="noopener">${name}</a>. General information, not tax advice.${page.note ? ` ${escapeHtml(page.note)}` : ""}</p>
</main>
<script type="application/json" id="data">${JSON.stringify(page.data).replace(/</g, "\\u003c")}</script>
<script>${heightScript}</script>
<script>${page.script}</script>
</body>
</html>`;
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Content-Security-Policy": "frame-ancestors *",
    },
  });
}
