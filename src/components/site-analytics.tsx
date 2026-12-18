"use client";

import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { track, type BeforeSendEvent } from "@vercel/analytics";

/** Respect Global Privacy Control and Do Not Track: send nothing at all. */
function optedOut() {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.globalPrivacyControl === true || nav.doNotTrack === "1";
}

function beforeSend(event: BeforeSendEvent) {
  return optedOut() ? null : event;
}

/**
 * Cookieless page-view analytics (Vercel Web Analytics), plus custom events
 * when someone follows a link to a provider. Links opt in with
 * `data-provider` (the provider id), `data-link` ("affiliate" or "direct")
 * and `data-placement` (where the link sits, such as "card").
 *
 * Every provider link sends "Provider click" (provider, link type). Affiliate
 * links also send "Affiliate click: <provider id>" with the page path and
 * placement, so each partner's clicks can be counted by page and spot. Vercel
 * Pro keeps only two properties per event, hence the provider in the name.
 *
 * Free downloads (links with `data-download`, such as the deadline calendar)
 * send "Download: <file>" with the page path and placement.
 *
 * Nothing about the visitor's own answers is sent, and nothing is sent at all
 * from browsers with Global Privacy Control or Do Not Track on.
 *
 * Vercel only collects data on deployments where Web Analytics is turned on
 * in the project settings; in local development the script logs instead.
 */
export function SiteAnalytics() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const download = target.closest<HTMLAnchorElement>("a[data-download]");
      if (download && !optedOut()) {
        track(`Download: ${download.dataset.download}`, {
          page: window.location.pathname,
          placement: download.dataset.placement ?? "other",
        });
        return;
      }
      const link = target.closest<HTMLAnchorElement>("a[data-provider]");
      if (!link || optedOut()) return;
      const provider = link.dataset.provider ?? "unknown";
      const linkType = link.dataset.link ?? "direct";
      track("Provider click", { provider, link: linkType });
      if (linkType === "affiliate") {
        track(`Affiliate click: ${provider}`, {
          page: window.location.pathname,
          placement: link.dataset.placement ?? "other",
        });
      }
    }
    // Capture phase, so the event is queued before a new tab opens.
    document.addEventListener("click", onClick, { capture: true });
    // Middle-click and ctrl-click open links without a "click" event.
    document.addEventListener("auxclick", onClick, { capture: true });
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("auxclick", onClick, { capture: true });
    };
  }, []);

  return <Analytics beforeSend={beforeSend} />;
}
