"use client";

import { useEffect, useState } from "react";
import { CopyCode } from "@/components/copy-code";

export type BadgeChoice = {
  id: string;
  name: string;
  summary: string;
  /** Site-relative image path, for the preview. */
  previewSrc: string;
  imageUrl: string;
  profileUrl: string;
  width: number;
  height: number;
  alt: string;
  snippet: string;
};

/** Pick a tool, see its badge and copy the code. Opens on the tool in the URL hash, if any. */
export function BadgePicker({ badges }: { badges: BadgeChoice[] }) {
  const [id, setId] = useState(badges[0]?.id ?? "");

  useEffect(() => {
    function fromHash(scroll: boolean) {
      const hash = window.location.hash.slice(1);
      if (!badges.some((badge) => badge.id === hash)) return;
      setId(hash);
      if (scroll) document.getElementById("badge-picker")?.scrollIntoView({ block: "start" });
    }
    fromHash(false);
    const onHashChange = () => fromHash(true);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [badges]);

  const badge = badges.find((entry) => entry.id === id) ?? badges[0];
  if (!badge) return null;

  return (
    <div id="badge-picker" className="scroll-mt-6 rounded-xl border border-border bg-card p-5 sm:p-6">
      <label className="block text-sm font-semibold text-foreground" htmlFor="badge-tool">
        Your tool
      </label>
      <select
        id="badge-tool"
        value={badge.id}
        onChange={(event) => {
          setId(event.target.value);
          history.replaceState(null, "", `#${event.target.value}`);
        }}
        className="mt-2 h-11 w-full max-w-sm rounded-lg border border-border bg-background px-3 text-base text-foreground"
      >
        {badges.map((entry) => (
          <option key={entry.id} value={entry.id}>
            {entry.name}
          </option>
        ))}
      </select>

      <div className="mt-5 grid gap-6 lg:grid-cols-[auto_1fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Preview</p>
          <div className="mt-2 rounded-lg bg-background p-4">
            {/* eslint-disable-next-line @next/next/no-img-element -- the same SVG makers embed */}
            <img src={badge.previewSrc} alt={badge.alt} width={badge.width} height={badge.height} />
          </div>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">{badge.summary}</p>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Badge code</p>
          <CopyCode label={`Badge code for ${badge.name}`} code={badge.snippet} rows={5} />
          <details className="mt-4 text-sm leading-6 text-muted-foreground">
            <summary className="cursor-pointer font-medium text-foreground">Your site doesn’t take HTML?</summary>
            <p className="mt-2">
              Add an image from this address: <span className="break-all font-mono text-xs text-foreground">{badge.imageUrl}</span>
            </p>
            <p className="mt-1">
              Then link the image to: <span className="break-all font-mono text-xs text-foreground">{badge.profileUrl}</span>
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}
