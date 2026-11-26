"use client";

import { useCompare } from "@/components/compare-context";
import { Button } from "@/components/ui/button";

export function AddPairButton({ ids }: { ids: string[] }) {
  const { setIds } = useCompare();
  return (
    <Button type="button" size="touch" variant="outline" onClick={() => setIds(ids)}>
      Add both to the comparison tray
    </Button>
  );
}
