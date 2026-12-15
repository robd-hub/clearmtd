import Link from "next/link";
import { getBadgerTest, rankingScore, testKindLabel } from "@/data/badger-tests";
import { profilePath } from "@/data/provider-profiles";
import { audienceLabel, yearEndLabel } from "@/data/providers";
import { defaultFilters, filterProviders } from "@/lib/filters";
import { ScrollTable } from "@/components/scroll-table";

/**
 * The top of the Recommended list as a plain table, so the answer is on the
 * first screen. Same order and same facts as the cards below it.
 */
export function BestSoftwareTable({ size, className }: { size: number; className?: string }) {
  const rows = filterProviders(defaultFilters).slice(0, size);
  return (
    <section className={className}>
      <h2 className="font-heading text-3xl tracking-tight text-foreground">The top {rows.length} at a glance</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
        In Recommended order. Prices are ongoing list prices, as on each tool’s card, not introductory offers.
      </p>
      <ScrollTable className="mt-4">
        <table className="w-full min-w-[44rem] text-left text-sm">
          <thead className="bg-muted/50 text-xs tracking-wide text-muted-foreground uppercase">
            <tr>
              <th scope="col" className="px-3 py-2 font-semibold">#</th>
              <th scope="col" className="px-3 py-2 font-semibold">Software</th>
              <th scope="col" className="px-3 py-2 font-semibold">Badger Score</th>
              <th scope="col" className="px-3 py-2 font-semibold">For</th>
              <th scope="col" className="px-3 py-2 font-semibold">Price</th>
              <th scope="col" className="px-3 py-2 font-semibold">Year-end return</th>
              <th scope="col" className="px-3 py-2 font-semibold">Free via a bank</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((provider, index) => {
              const score = rankingScore(provider.id);
              const test = getBadgerTest(provider.id);
              return (
                <tr key={provider.id} className="align-top">
                  <td className="px-3 py-3 text-muted-foreground">{index + 1}</td>
                  <th scope="row" className="px-3 py-3 font-medium">
                    <Link
                      href={profilePath(provider)}
                      className="text-foreground underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                    >
                      {provider.name}
                    </Link>
                  </th>
                  <td className="px-3 py-3">
                    <span className="font-semibold text-foreground">{score.total}</span>
                    <span className="block text-xs text-muted-foreground">
                      {test ? testKindLabel[test.kind] : "Desk score"}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-foreground">{audienceLabel(provider.audiences)}</td>
                  <td className="px-3 py-3 text-foreground">{provider.priceLabel}</td>
                  <td className="px-3 py-3 text-foreground">{yearEndLabel(provider.yearEnd)}</td>
                  <td className="px-3 py-3 text-foreground">{provider.freeViaBank ? "Yes" : "No"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </ScrollTable>
    </section>
  );
}
