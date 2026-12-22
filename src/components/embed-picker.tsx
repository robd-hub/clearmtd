"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CopyCode } from "@/components/copy-code";
import { EmbedPreview } from "@/components/embed-preview";
import type { EmbedTool } from "@/data/embeds";
import { cn } from "@/lib/utils";

/** Pick a tool, try it and copy its code. Opens on the tool in the URL hash, if any. */
export function EmbedPicker({ tools }: { tools: (EmbedTool & { snippet: string })[] }) {
  const [id, setId] = useState(tools[0].id);

  useEffect(() => {
    function fromHash() {
      const hash = window.location.hash.slice(1);
      if (!tools.some((tool) => tool.id === hash)) return;
      setId(hash);
      document.getElementById("embed-picker")?.scrollIntoView({ block: "start" });
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tools]);

  const tool = tools.find((entry) => entry.id === id) ?? tools[0];

  return (
    <section id="embed-picker" aria-label="Choose a tool" className="mt-8 scroll-mt-6">
      <h2 className="font-heading text-3xl tracking-tight">Choose a tool</h2>
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {tools.map((entry) => (
          <button
            key={entry.id}
            type="button"
            aria-pressed={entry.id === tool.id}
            onClick={() => {
              setId(entry.id);
              history.replaceState(null, "", `#${entry.id}`);
            }}
            className={cn(
              "flex flex-col rounded-lg border p-3 text-left transition-colors",
              entry.id === tool.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-good-soft",
            )}
          >
            <span className="text-sm font-semibold">{entry.name}</span>
            <span className={cn("mt-1 text-xs leading-5", entry.id === tool.id ? "opacity-90" : "text-muted-foreground")}>
              {entry.summary}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="min-w-0">
          <h3 className="font-heading text-2xl tracking-tight">Preview: {tool.name.toLowerCase()}</h3>
          <EmbedPreview key={tool.id} src={tool.path} title={`${tool.frameTitle} preview`} initialHeight={tool.height} />
        </div>
        <div className="min-w-0">
          <h3 className="font-heading text-2xl tracking-tight">Embed code</h3>
          <CopyCode key={tool.id} label={`Embed code for the ${tool.name.toLowerCase()}`} code={tool.snippet} rows={12} />
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            The short script fits the frame to the tool. If your site removes scripts, the tool still works: it is tall enough for the longest answer on most screens, and scrolls on small phones.
          </p>
          {tool.sitePath === "/" ? null : (
            <p className="mt-3 text-sm leading-6">
              <Link href={tool.sitePath} className="font-medium text-primary hover:underline">
                See the full version on our site
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
