import { Button } from "@/components/ui/button";
import {
  audienceLabel,
  getProvider,
  yearEndLabel,
} from "@/data/providers";
import { audienceWord, scoreFor, type TestAudience } from "@/data/badger-tests";
import { featureOptions, featureStatusLabel, getFeatureSet } from "@/data/provider-features";
import { getOutboundUrl, isAffiliateLink, outboundRel } from "@/lib/links";
import { ScrollTable } from "@/components/scroll-table";

export function ComparisonTable({ ids }: { ids: string[] }) {
  const rows = ids.map((id) => getProvider(id));

  // One score row for each kind of user that at least one of these tools covers.
  const scoreLines = (["sole", "landlord"] as TestAudience[])
    .filter((audience) => rows.some((provider) => provider.audiences.includes(audience)))
    .map((audience) => ({
      label: `Badger Score for ${audienceWord[audience]}`,
      values: rows.map((provider) => {
        if (!provider.audiences.includes(audience)) return `Not listed for ${audienceWord[audience]}`;
        const score = scoreFor(provider.id, audience);
        return score ? `${score.total}/100 (${score.how})` : "Not scored";
      }),
    }));

  const lines: { label: string; values: string[] }[] = [
    ...scoreLines,
    { label: "Price", values: rows.map((provider) => provider.priceLabel) },
    {
      label: "Year-end tax return",
      values: rows.map((provider) => yearEndLabel(provider.yearEnd)),
    },
    {
      label: "Who it is listed for",
      values: rows.map((provider) => audienceLabel(provider.audiences)),
    },
    {
      label: "Foreign property",
      values: rows.map((provider) =>
        provider.foreignProperty
          ? "Listed"
          : "Not listed on the checks we used",
      ),
    },
    {
      label: "Spreadsheet bridging",
      values: rows.map((provider) => (provider.bridging ? "Yes" : "No")),
    },
    {
      label: "Free via a UK bank",
      values: rows.map((provider) =>
        provider.freeViaBank ? provider.bankOffer ?? "Yes" : "No",
      ),
    },
    ...featureOptions.map((option) => ({
      label: option.label,
      values: rows.map((provider) => {
        const fact = getFeatureSet(provider.id)?.[option.key];
        return fact ? featureStatusLabel[fact.status] : featureStatusLabel.unknown;
      }),
    })),
    {
      label: "Established",
      values: rows.map((provider) =>
        provider.established
          ? String(provider.established.year)
          : "Not verified",
      ),
    },
    { label: "Best for", values: rows.map((provider) => provider.bestFor) },
    {
      label: "Watch out for",
      values: rows.map((provider) => provider.watchOut),
    },
  ];

  return (
    <ScrollTable surface="card">
      <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="w-40 p-4 font-medium text-muted-foreground" scope="col">
              <span className="sr-only">Feature</span>
            </th>
            {rows.map((provider) => (
              <th
                key={provider.id}
                scope="col"
                className="p-4 font-heading text-2xl font-medium tracking-tight text-foreground"
              >
                {provider.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {lines.map((line) => (
            <tr key={line.label} className="border-b border-border align-top last:border-0">
              <th scope="row" className="p-4 font-semibold text-foreground">
                {line.label}
              </th>
              {line.values.map((value, index) => (
                <td key={`${line.label}-${rows[index].id}`} className="p-4 leading-6 text-muted-foreground">
                  {value}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <th scope="row" className="p-4 font-semibold text-foreground">
              Visit
            </th>
            {rows.map((provider) => {
              const affiliate = isAffiliateLink(provider.id);
              return (
                <td key={provider.id} className="p-4 align-top">
                  <Button
                    nativeButton={false}
                    render={
                      <a
                        href={getOutboundUrl(provider.id, provider.url)}
                        target="_blank"
                        rel={outboundRel(provider.id)}
                        data-provider={provider.id}
                        data-link={affiliate ? "affiliate" : "direct"}
                        data-placement="compare-table"
                      />
                    }
                    size="touch"
                  >
                    Visit {provider.name}
                  </Button>
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
    </ScrollTable>
  );
}
