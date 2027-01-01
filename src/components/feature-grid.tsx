import Link from "next/link";
import { Check, Minus, X, type LucideIcon } from "lucide-react";
import { FeatureGridFold } from "@/components/feature-grid-fold";
import { ScrollTable } from "@/components/scroll-table";
import { gridCell, gridColumns, type GridCell, type GridStatus } from "@/data/feature-grid";
import { getFeatureSet } from "@/data/provider-features";
import { profilePath } from "@/data/provider-profiles";
import { audienceLabel, lastVerifiedLabel, providers } from "@/data/providers";
import { defaultFilters, filterProviders } from "@/lib/filters";
import { cn } from "@/lib/utils";

const marks: Record<GridStatus, { icon: LucideIcon; label: string; className: string }> = {
  yes: { icon: Check, label: "Yes", className: "bg-good-soft text-primary" },
  part: { icon: Check, label: "Yes, with a catch", className: "bg-warning-soft text-warning ring-1 ring-warning/40" },
  no: { icon: X, label: "No", className: "bg-muted text-foreground" },
  unknown: { icon: Minus, label: "Not confirmed", className: "text-muted-foreground" },
};

function Mark({ status }: { status: GridStatus }) {
  const { icon: Icon, className } = marks[status];
  return (
    <span aria-hidden className={cn("inline-grid size-6 shrink-0 place-items-center rounded-full", className)}>
      <Icon className="size-4" strokeWidth={2.5} />
    </span>
  );
}

function Cell({ cell }: { cell: GridCell }) {
  return (
    <td className="px-1.5 py-3 text-center">
      <Mark status={cell.status} />
      <span className="sr-only">{marks[cell.status].label}</span>
      {cell.note ? (
        <span className="mt-1 block text-xs leading-4 text-balance text-muted-foreground">
          <span className="sr-only">: </span>
          {cell.note}
        </span>
      ) : null}
    </td>
  );
}

/** "9 Dec 2026" from "9 December 2026". */
function shortDate(label: string) {
  return label.replace(/([A-Z][a-z]{2})[a-z]+/, "$1");
}

/**
 * Ticks and crosses for every feature, one row per tool, in Recommended
 * order. The tool's name stays in view while the table scrolls sideways.
 */
export function FeatureGrid({ size, className }: { size?: number; className?: string }) {
  const rows = filterProviders(defaultFilters).slice(0, size);
  const isShort = rows.length < providers.length;
  return (
    <section id="features" aria-labelledby="features-heading" className={cn("scroll-mt-6", className)}>
      <h2 id="features-heading" className="font-heading text-3xl tracking-tight text-foreground">
        {isShort ? `What the top ${rows.length} can do` : `What all ${rows.length} tools can do`}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
        In Recommended order. Each mark comes from the provider’s own pages or HMRC’s software list. Open a tool for the detail and sources.
        {isShort ? (
          <>
            {" "}
            <Link href="/compare#features" className="font-medium text-primary underline underline-offset-4">
              See all {providers.length} tools
            </Link>
            .
          </>
        ) : null}
      </p>
      <ul className="mt-3 mb-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground">
        {(Object.keys(marks) as GridStatus[]).map((status) => (
          <li key={status} className="flex items-center gap-2">
            <Mark status={status} />
            {marks[status].label}
          </li>
        ))}
      </ul>
      <FeatureGridFold count={rows.length}>
        <ScrollTable surface="card">
          <table className="w-full min-w-[66rem] table-fixed border-separate border-spacing-0 text-left text-sm [&_tbody_td]:border-t [&_tbody_td]:border-border [&_tbody_th]:border-t [&_tbody_th]:border-border">
            <caption className="sr-only">Features of each MTD tool</caption>
            <thead className="text-xs text-foreground">
              <tr className="align-bottom">
                <th scope="col" className="sticky left-0 z-10 w-36 border-r border-border bg-muted px-3 py-2 font-semibold sm:w-44">
                  Software
                </th>
                {gridColumns.map((column) => (
                  <th key={column.key} scope="col" className="bg-muted px-1.5 py-2 text-center font-semibold text-balance">
                    {column.label}
                  </th>
                ))}
                <th scope="col" className="w-28 bg-muted px-3 py-2 font-semibold">Last verified</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((provider) => {
                const features = getFeatureSet(provider.id);
                return (
                  <tr key={provider.id} className="align-top">
                    <th scope="row" className="sticky left-0 z-10 border-r border-border bg-card px-3 py-3 font-medium">
                      <Link
                        href={profilePath(provider)}
                        className="text-foreground underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                      >
                        {provider.name}
                      </Link>
                      <span className="mt-0.5 block text-xs leading-4 font-normal text-muted-foreground">
                        {audienceLabel(provider.audiences)}
                      </span>
                    </th>
                    {gridColumns.map((column) => (
                      <Cell key={column.key} cell={gridCell(provider, column.key)} />
                    ))}
                    <td className="px-3 py-3 text-xs leading-4 text-muted-foreground">
                      <span className="block">Price and filing</span>
                      <span className="block text-foreground">{lastVerifiedLabel(provider)}</span>
                      {features ? (
                        <>
                          <span className="mt-1 block">Features</span>
                          <span className="block text-foreground">{shortDate(features.checked)}</span>
                        </>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ScrollTable>
      </FeatureGridFold>
      <p className="mt-3 max-w-3xl text-xs leading-5 text-muted-foreground">
        “Not confirmed” means the provider’s pages did not say, so ask before you rely on it. Bank feeds were checked with each tool’s Badger Score. Plan prices in the table are before VAT unless the tool’s page says otherwise. CIS is the Construction Industry Scheme.
      </p>
    </section>
  );
}
