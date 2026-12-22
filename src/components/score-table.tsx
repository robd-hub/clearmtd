import { ScrollTable } from "@/components/scroll-table";

/** One Badger Score, criterion by criterion, as a plain table. */
export function ScoreTable<Id extends string>({
  caption,
  total,
  criteria,
  marks,
  reasons,
}: {
  /** Read out by screen readers, such as "Pandle Badger Score for landlords". */
  caption: string;
  total: number;
  criteria: { id: Id; label: string; weight: number }[];
  marks: Record<Id, number>;
  reasons: Record<Id, string>;
}) {
  return (
    <ScrollTable surface="card">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-muted/50 text-xs tracking-wide text-muted-foreground uppercase">
          <tr>
            <th scope="col" className="px-3 py-2 font-semibold sm:px-4">Criterion</th>
            <th scope="col" className="px-3 py-2 font-semibold sm:px-4">Mark</th>
            <th scope="col" className="px-3 py-2 font-semibold sm:px-4">Why</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {criteria.map((criterion) => (
            <tr key={criterion.id} className="align-top">
              <th scope="row" className="w-28 px-3 py-3 font-medium text-foreground sm:w-48 sm:px-4">
                {criterion.label}
                <span className="block text-xs font-normal text-muted-foreground">{criterion.weight} points</span>
              </th>
              <td className="px-3 py-3 whitespace-nowrap text-foreground sm:px-4">{marks[criterion.id]}/5</td>
              <td className="px-3 py-3 leading-6 text-foreground sm:px-4">{reasons[criterion.id]}</td>
            </tr>
          ))}
          <tr>
            <th scope="row" className="px-3 py-3 font-semibold text-foreground sm:px-4">Badger Score</th>
            <td colSpan={2} className="px-3 py-3 font-semibold text-foreground sm:px-4">{total}/100</td>
          </tr>
        </tbody>
      </table>
    </ScrollTable>
  );
}
