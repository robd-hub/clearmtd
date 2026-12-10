"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { CopyCode } from "@/components/copy-code";

export type BadgeOption = {
  id: string;
  name: string;
  basis: string;
  profilePath: string;
  styles: {
    id: string;
    label: string;
    src: string;
    width: number;
    height: number;
    html: string;
    markdown: string;
  }[];
};

const selectClass =
  "h-11 w-full cursor-pointer appearance-none rounded-lg border border-border bg-card pr-10 pl-4 text-sm font-medium text-foreground transition-colors hover:border-primary/40 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";

/** Pick a tool and a style, see the badge, copy the code. Opens on #<tool id>. */
export function BadgePicker({ options }: { options: BadgeOption[] }) {
  const [toolId, setToolId] = useState(options[0]?.id ?? "");
  const [styleId, setStyleId] = useState(options[0]?.styles[0]?.id ?? "light");

  useEffect(() => {
    function fromHash(scroll: boolean) {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!options.some((option) => option.id === id)) return;
      setToolId(id);
      if (scroll) document.getElementById("get-badge")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const onHashChange = () => fromHash(true);
    fromHash(false);
    addEventListener("hashchange", onHashChange);
    return () => removeEventListener("hashchange", onHashChange);
  }, [options]);

  const tool = options.find((option) => option.id === toolId) ?? options[0];
  if (!tool) return null;
  const style = tool.styles.find((entry) => entry.id === styleId) ?? tool.styles[0];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="font-medium text-foreground">Your tool</span>
          <span className="relative mt-1.5 flex">
            <select value={tool.id} onChange={(event) => setToolId(event.target.value)} className={selectClass}>
              {options.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.name}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          </span>
        </label>
        <fieldset className="text-sm">
          <legend className="font-medium text-foreground">Style</legend>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {tool.styles.map((entry) => (
              <label
                key={entry.id}
                className="flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-3 has-[:checked]:border-primary has-[:checked]:bg-good-soft"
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
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Preview</p>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element -- the badge itself, exactly as makers will show it */}
          <img src={style.src} alt="" width={style.width} height={style.height} className="max-w-full" />
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {tool.name}: {tool.basis}. It links to{" "}
          <a href={tool.profilePath} className="font-medium text-primary hover:underline">
            its profile on MTDbadger
          </a>
          .
        </p>
      </div>

      <div>
        <h3 className="font-heading text-xl tracking-tight">HTML, for your website</h3>
        <CopyCode label={`Badge code for ${tool.name}`} code={style.html} rows={4} />
      </div>
      <div>
        <h3 className="font-heading text-xl tracking-tight">Markdown, for a README or help centre</h3>
        <CopyCode label={`Markdown badge for ${tool.name}`} code={style.markdown} rows={3} />
      </div>
    </div>
  );
}
