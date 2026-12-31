import { DepositDeadlineCalculator } from "@/components/deposit-deadline-calculator";
import { InlineText } from "@/components/inline-text";
import { CHECKED_ON, SOURCES, type SourceKey } from "@/data/deposit-rules";
import type { DepositBlock } from "@/data/deposit-guides";
import { longDate } from "@/lib/calendar";

/** The "not yet checked by a solicitor" note at the top of every deposit page. */
export function DepositUncheckedNote() {
  return (
    <div role="note" className="max-w-3xl rounded-xl border border-warning/30 bg-warning-soft p-4 sm:p-5">
      <p className="text-xs font-semibold tracking-[0.16em] text-warning uppercase">Not yet checked by a solicitor</p>
      <p className="mt-2 text-sm leading-6 text-foreground">
        The rules here were read from the official government pages on {longDate(CHECKED_ON)}. They are a plain summary, not legal advice. Check the linked source, and take advice before you rely on it for a real deposit.
      </p>
    </div>
  );
}

export function DepositTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted/60">
          <tr>
            {head.map((cell, index) => (
              <th key={index} scope="col" className="px-4 py-2 font-semibold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, index) => (
            <tr key={index} className="align-top">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-2.5 font-semibold">
                    <InlineText text={cell} />
                  </th>
                ) : (
                  <td key={i} className="px-4 py-2.5 leading-6">
                    <InlineText text={cell} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DepositBlocks({ blocks }: { blocks: DepositBlock[] }) {
  return (
    <div className="max-w-3xl space-y-4">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={index} className="pt-6 font-heading text-3xl tracking-tight text-foreground">
                {block.text}
              </h2>
            );
          case "p":
            return (
              <p key={index} className="text-base leading-7 text-foreground">
                <InlineText text={block.text} />
              </p>
            );
          case "ul":
            return (
              <ul key={index} className="list-disc space-y-1.5 pl-5 text-base leading-7 text-foreground">
                {block.items.map((item) => (
                  <li key={item}>
                    <InlineText text={item} />
                  </li>
                ))}
              </ul>
            );
          case "table":
            return <DepositTable key={index} head={block.head} rows={block.rows} />;
          case "practice":
            return (
              <div key={index} className="rounded-xl bg-muted/60 p-4 text-base leading-7 text-foreground sm:p-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">Common practice, not law</p>
                <p className="mt-2">
                  <InlineText text={block.text} />
                </p>
              </div>
            );
          case "calculator":
            return <DepositDeadlineCalculator key={index} />;
        }
      })}
    </div>
  );
}

export function DepositSources({ sources }: { sources: SourceKey[] }) {
  if (!sources.length) return null;
  return (
    <section className="mt-12 max-w-3xl">
      <h2 className="font-heading text-2xl tracking-tight text-foreground">Sources</h2>
      <ul className="mt-3 space-y-1.5 text-sm leading-6 text-foreground">
        {sources.map((key) => (
          <li key={key}>
            <InlineText text={`[${SOURCES[key].title}](${SOURCES[key].url})`} />, read {longDate(CHECKED_ON)}
          </li>
        ))}
      </ul>
    </section>
  );
}
