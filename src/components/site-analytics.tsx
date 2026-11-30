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
 * Cookieless page-view analytics (Vercel Web Analytics), plus one custom
 * event when someone follows a link to a provider. Links opt in with
 * `data-provider` (the provider id) and `data-link` ("affiliate" or
 * "direct"). Nothing about the visitor's own answers is sent, and nothing is
 * sent at all from browsers with Global Privacy Control or Do Not Track on.
 *
 * Vercel only collects data on deployments where Web Analytics is turned on
 * in the project settings; in local development the script logs instead.
 */
export function SiteAnalytics() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[data-provider]");
      if (!link || optedOut()) return;
      track("Provider click", {
        provider: link.dataset.provider ?? "unknown",
        link: link.dataset.link ?? "direct",
      });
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
