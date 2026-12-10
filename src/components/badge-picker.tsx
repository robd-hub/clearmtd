"use client";

import { useEffect, useState } from "react";
import { CopyCode } from "@/components/copy-code";

export type BadgeStyleChoice = {
  id: string;
  label: string;
  /** Site-relative image path, for the preview. */
  previewSrc: string;
  imageUrl: string;
  width: number;
  height: number;
  snippet: string;
  markdown: string;
};

export type BadgeChoice = {
  id: string;
  name: string;
  summary: string;
  profileUrl: string;
  alt: string;
  styles: BadgeStyleChoice[];
};

/** Pick a tool, see its badge and copy the code. Opens on the tool in the URL hash, if any. */
export function BadgePicker({ badges }: { badges: BadgeChoice[] }) {
  const [id, setId] = useState(badges[0]?.id ?? "");
  const [styleId, setStyleId] = useState(badges[0]?.styles[0]?.id ?? "light");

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
  const style = badge.styles.find((entry) => entry.id === styleId) ?? badge.styles[0];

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

      <fieldset className="mt-4">
        <legend className="text-sm font-semibold text-foreground">Style</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {badge.styles.map((entry) => (
            <label
              key={entry.id}
              className="flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-3 text-sm text-foreground has-[:checked]:border-primary has-[:checked]:bg-good-soft"
            >
              <input
                type="radio"
                name="badge-style"
                value={entry.id}
                checked={entry.id === style.id}
                onChange={() => setStyleId(entry.id)}
                className="accent-[var(--primary)]"
              />
              {entry.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-6 lg:grid-cols-[auto_1fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Preview</p>
          <div className="mt-2 rounded-lg bg-background p-4">
            {/* eslint-disable-next-line @next/next/no-img-element -- the same SVG makers embed */}
            <img src={style.previewSrc} alt={badge.alt} width={style.width} height={style.height} className="max-w-full h-auto" />
          </div>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">{badge.summary}</p>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Badge code</p>
          <CopyCode label={`Badge code for ${badge.name}`} code={style.snippet} rows={5} />
          <details className="mt-4 text-sm leading-6 text-muted-foreground">
            <summary className="cursor-pointer font-medium text-foreground">Your site doesn’t take HTML?</summary>
            <p className="mt-2">
              Add an image from this address: <span className="break-all font-mono text-xs text-foreground">{style.imageUrl}</span>
            </p>
            <p className="mt-1">
              Then link the image to: <span className="break-all font-mono text-xs text-foreground">{badge.profileUrl}</span>
            </p>
          </details>
          <details className="mt-3 text-sm leading-6 text-muted-foreground">
            <summary className="cursor-pointer font-medium text-foreground">Markdown, for a README or help centre</summary>
            <CopyCode label={`Markdown badge for ${badge.name}`} code={style.markdown} rows={3} />
          </details>
        </div>
      </div>
    </div>
  );
}
