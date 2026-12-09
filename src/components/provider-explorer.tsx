"use client";

import { ChevronDown, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ProviderCard } from "@/components/provider-card";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { providers } from "@/data/providers";
import {
  defaultFilters,
  filterProviders,
  sortOptions,
  type Filters,
  type SortKey,
  type UserTypeFilter,
} from "@/lib/filters";
import { cn } from "@/lib/utils";

const userTypes: { id: UserTypeFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "sole", label: "Sole trader & freelancer" },
  { id: "landlord", label: "Landlord" },
  { id: "both", label: "Both" },
];

const toggles: { key: "yearEnd" | "freeBank" | "bridging" | "under15"; label: string }[] = [
  { key: "yearEnd", label: "Supports year-end filing" },
  { key: "freeBank", label: "Free via UK bank" },
  { key: "bridging", label: "Spreadsheet bridging" },
  { key: "under15", label: "From under £15/mo" },
];

function Chip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "min-h-10 rounded-full border px-3.5 py-1.5 text-left text-sm font-medium transition-colors",
        pressed
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground hover:border-primary/40",
      )}
    >
      {children}
    </button>
  );
}

function FilterControls({
  filters,
  setFilters,
}: {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}) {
  return (
    <div className="grid gap-4 lg:flex lg:flex-wrap lg:gap-x-10 lg:gap-y-4">
      <fieldset>
        <legend className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          User type
        </legend>
        <div className="flex flex-wrap gap-2">
          {userTypes.map((type) => (
            <Chip
              key={type.id}
              pressed={filters.userType === type.id}
              onClick={() => setFilters((current) => ({ ...current, userType: type.id }))}
            >
              {type.label}
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Must include
        </legend>
        <div className="flex flex-wrap gap-2">
          {toggles.map((toggle) => (
            <Chip
              key={toggle.key}
              pressed={filters[toggle.key]}
              onClick={() =>
                setFilters((current) => ({
                  ...current,
                  [toggle.key]: !current[toggle.key],
                }))
              }
            >
              {toggle.label}
            </Chip>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

export function ProviderExplorer({
  preset,
  onlyIds,
  title = "Recognised software",
  intro,
}: {
  preset?: Partial<Filters>;
  onlyIds?: string[];
  title?: string;
  intro?: string;
}) {
  const initial = useMemo<Filters>(() => ({ ...defaultFilters, ...preset }), [preset]);
  const [filters, setFilters] = useState<Filters>(initial);
  const results = useMemo(
    () => filterProviders(filters, onlyIds),
    [filters, onlyIds],
  );
  const universe = onlyIds ? onlyIds.length : providers.length;

  return (
    <section id="software" className="scroll-mt-6">
      <div className="max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight text-foreground sm:text-4xl">{title}</h2>
        {intro ? <p className="mt-2 text-base leading-7 text-muted-foreground">{intro}</p> : null}
      </div>

      <div className="mt-5 hidden rounded-xl border border-border bg-card p-5 lg:block">
        <FilterControls filters={filters} setFilters={setFilters} />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing <span className="font-semibold text-foreground">{results.length}</span> of {universe}
          {preset ? (
            <>
              {" · "}
              <button
                type="button"
                onClick={() => setFilters(initial)}
                className="font-medium text-primary hover:underline"
              >
                Reset to this page
              </button>
            </>
          ) : null}
        </p>
        <div className="flex items-center gap-3">
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" size="touch" />}>
                <SlidersHorizontal aria-hidden />
                Filters
              </SheetTrigger>
              <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl">
                <SheetHeader>
                  <SheetTitle>Filter software</SheetTitle>
                  <SheetDescription>
                    Narrow the shortlist. Prices stay the verified figures.
                  </SheetDescription>
                </SheetHeader>
                <div className="px-4 pb-6">
                  <FilterControls filters={filters} setFilters={setFilters} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
          <label className="flex items-center gap-2.5 text-sm">
            <span className="text-muted-foreground">Sort</span>
            <span className="relative inline-flex">
              <select
                value={filters.sort}
                onChange={(event) =>
                  setFilters((current) => ({
                    ...current,
                    sort: event.target.value as SortKey,
                  }))
                }
                className="h-11 cursor-pointer appearance-none rounded-lg border border-border bg-card pr-10 pl-4 text-sm font-medium text-foreground transition-colors hover:border-primary/40 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </span>
          </label>
        </div>
      </div>
      {filters.freeBank && !preset?.freeBank ? (
        <p className="mt-4 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-sm leading-6 text-foreground">
          Already have a business account?{" "}
          <Link href="/free-mtd-software-via-uk-banks#bank-picker" className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
            Pick your bank to see what comes free with it
          </Link>
          .
        </p>
      ) : null}
      <p className="mt-2 text-xs leading-5 text-muted-foreground">
        Recommended puts year-end filing first, then a higher Badger Score, then a lower ongoing price. Affiliate links never change the order.
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-border bg-card p-6">
          <p className="font-medium text-foreground">Nothing matches these filters.</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
            A few recognised tools only send quarterly updates, and some cost more than £15 a month. Clear a toggle, or reset this page, to widen the list.
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-4"
            size="touch"
            onClick={() => setFilters(initial)}
          >
            Reset filters
          </Button>
        </div>
      ) : (
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {results.map((provider) => (
            <ProviderCard key={provider.id} provider={provider} />
          ))}
        </div>
      )}
    </section>
  );
}
