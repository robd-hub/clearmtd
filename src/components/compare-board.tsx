"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ComparisonTable } from "@/components/comparison-table";
import { useCompare } from "@/components/compare-context";
import { Button } from "@/components/ui/button";
import { providers } from "@/data/providers";

const known = new Set(providers.map((provider) => provider.id));

function parseIds(value: string | null) {
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter((item) => known.has(item))
    .slice(0, 3);
}

export function CompareBoard() {
  const params = useSearchParams();
  const query = params.get("ids");
  const fromQuery = useMemo(() => parseIds(query), [query]);
  const { ids, setIds } = useCompare();
  const selected = fromQuery.length > 0 ? fromQuery : ids;

  if (selected.length < 2) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-card p-6">
        <h2 className="font-heading text-2xl text-foreground">Choose two or three tools</h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
          Open the finder and press Compare on a card. The tray at the bottom of the screen holds up to three, in this browser only. Nothing is sent to a server.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {fromQuery.length >= 2 ? (
        <Button type="button" variant="outline" size="touch" onClick={() => setIds(fromQuery)}>
          Keep this comparison in the tray
        </Button>
      ) : null}
      <ComparisonTable ids={selected} />
    </div>
  );
}
