import { BadgerMark } from "@/components/badger-mark";
import { ShowUntil } from "@/components/show-until";
import { tipsForPath, type Tip } from "@/data/tips";
import { cn } from "@/lib/utils";

/** A small callout with one tip, its GOV.UK source and the date we checked it. */
export function TipBox({ tip, className }: { tip: Tip; className?: string }) {
  return (
    <aside
      aria-label="Badger tip"
      className={cn(
        "flex max-w-3xl gap-4 rounded-xl border border-warning/30 bg-warning-soft p-4 sm:p-5",
        className,
      )}
    >
      <BadgerMark className="mt-0.5 h-10 shrink-0" />
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-warning uppercase">Badger tip</p>
        <p className="mt-1 font-semibold text-foreground">{tip.title}</p>
        <p className="mt-2 text-sm leading-6 text-foreground">{tip.text}</p>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          Source:{" "}
          <a
            href={tip.source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
          >
            {tip.source.label}
          </a>
          . Checked {tip.checked}.
        </p>
      </div>
    </aside>
  );
}

/** Every tip listed for this page, or nothing. */
export function PageTips({ path, className }: { path: string; className?: string }) {
  const tips = tipsForPath(path);
  if (tips.length === 0) return null;
  return (
    <>
      {tips.map((tip) => (
        <ShowUntil key={tip.id} date={tip.until}>
          <TipBox tip={tip} className={className} />
        </ShowUntil>
      ))}
    </>
  );
}
