"use client";

import { Check, Link2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Share a free download page: WhatsApp, Facebook and "Copy link". Plain links,
 * so nothing loads from those sites until someone taps one.
 */
export function ShareLinks({ path, text, className }: { path: string; text: string; className?: string }) {
  const url = `${siteConfig.url}${path}`;
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const pill =
    "inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground hover:border-primary/40 hover:text-primary";

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className="mr-1 text-sm font-medium text-muted-foreground">Share it:</span>
      <a
        className={pill}
        href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        data-share="whatsapp"
      >
        <MessageCircle aria-hidden className="size-4" />
        WhatsApp
      </a>
      <a
        className={pill}
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        data-share="facebook"
      >
        Facebook
      </a>
      <button type="button" className={pill} onClick={copy}>
        {copied ? <Check aria-hidden className="size-4" /> : <Link2 aria-hidden className="size-4" />}
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
