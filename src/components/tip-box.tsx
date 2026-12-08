import Image from "next/image";
import badgerHead from "@/assets/badger-head.webp";
import { tips, type TipId } from "@/data/tips";
import { cn } from "@/lib/utils";

/** A small "Badger tip" callout. The text and its source live in src/data/tips.ts. */
export function TipBox({ id, className }: { id: TipId; className?: string }) {
  const tip = tips[id];
  return (
    <aside
      aria-label="Tip"
      className={cn(
        "flex gap-4 rounded-xl border border-primary/25 bg-primary/5 p-4 sm:p-5",
        className,
      )}
    >
      <Image
        src={badgerHead}
        alt=""
        aria-hidden="true"
        sizes="48px"
        className="mt-0.5 h-10 w-auto shrink-0 sm:h-12"
      />
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-wide text-primary uppercase">Badger tip</p>
        <p className="mt-1 font-semibold text-foreground">{tip.title}</p>
        <p className="mt-1 text-sm leading-6 text-foreground">{tip.text}</p>
        {tip.followUp ? (
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{tip.followUp}</p>
        ) : null}
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          Source:{" "}
          <a
            className="font-medium text-primary underline decoration-primary/30 underline-offset-4"
            href={tip.source.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {tip.source.label}
          </a>
          . Checked {tip.checked}.
        </p>
      </div>
    </aside>
  );
}
