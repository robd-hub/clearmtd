"use client";

import Link from "next/link";
import { useCompare } from "@/components/compare-context";
import { Button } from "@/components/ui/button";
import { providers } from "@/data/providers";

export function CompareTray() {
  const { ids, remove, clear, limitMessage } = useCompare();
  if (ids.length === 0 && !limitMessage) return null;

  const href = ids.length > 0 ? `/compare?ids=${ids.join(",")}` : "/compare";

  return (
    <>
      <div className="h-28" aria-hidden />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Comparing {ids.length} of 3
            </p>
            <ul className="mt-1 flex flex-wrap gap-2">
              {ids.map((id) => {
                const provider = providers.find((item) => item.id === id);
                if (!provider) return null;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => remove(id)}
                      className="rounded-full border border-border bg-background px-3 py-1 text-sm"
                    >
                      {provider.name}
                      <span className="sr-only">, remove</span>
                      <span aria-hidden> ×</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {limitMessage ? (
              <p className="mt-1 text-xs text-warning">{limitMessage}</p>
            ) : null}
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="ghost" onClick={clear}>
              Clear
            </Button>
            {ids.length >= 2 ? (
              <Button nativeButton={false} render={<Link href={href} />} size="touch">
                Compare side by side
              </Button>
            ) : (
              <Button type="button" size="touch" disabled>
                Compare side by side
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
