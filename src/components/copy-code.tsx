"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

/** A read-only code box with a "Copy code" button, for the embed page. */
export function CopyCode({ label, code, rows }: { label: string; code: string; rows: number }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-3">
      <label className="block">
        <span className="sr-only">{label}</span>
        <textarea
          readOnly
          rows={rows}
          value={code}
          spellCheck={false}
          onFocus={(e) => e.currentTarget.select()}
          className="w-full rounded-lg border border-border bg-card p-3 font-mono text-xs leading-5 text-foreground"
        />
      </label>
      <div className="mt-2 flex items-center gap-3">
        <Button type="button" size="touch" onClick={copy}>
          Copy code
        </Button>
        <span aria-live="polite" className="text-sm text-muted-foreground">
          {copied ? "Copied. Now paste it into your page." : ""}
        </span>
      </div>
    </div>
  );
}
