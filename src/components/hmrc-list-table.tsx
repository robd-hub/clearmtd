"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ScrollTable } from "@/components/scroll-table";
import { hmrcList, hmrcProductUrl, type HmrcProduct } from "@/data/hmrc-software-list";
import { cn } from "@/lib/utils";

type FilterKey = "taxReturn" | "free" | "bridging" | "soleTrader" | "ukProperty" | "foreignProperty";

const filterOptions: { key: FilterKey; label: string }[] = [
  { key: "taxReturn", label: "Files the tax return" },
  { key: "free", label: "Free version" },
  { key: "bridging", label: "Spreadsheet bridging" },
  { key: "soleTrader", label: "Sole trader" },
  { key: "ukProperty", label: "UK property" },
  { key: "foreignProperty", label: "Foreign property" },
];

function incomeLabel(product: HmrcProduct) {
  return [
    product.soleTrader && "Sole trader",
    product.ukProperty && "UK property",
    product.foreignProperty && "Foreign property",
  ]
    .filter(Boolean)
    .join(", ");
}

function typeLabel(product: HmrcProduct) {
  if (product.records && product.bridging) return "Records and bridging";
  return product.bridging ? "Bridging" : "Records";
}

/** HMRC's full list, A to Z, with simple filters. Every row is server-rendered. */
export function HmrcListTable({ profiles }: { profiles: Record<string, string> }) {
  const [active, setActive] = useState<FilterKey[]>([]);
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const words = query.trim().toLowerCase();
    return hmrcList.products.filter(
      (product) =>
        active.every((key) => product[key]) && (!words || product.name.toLowerCase().includes(words)),
    );
  }, [active, query]);

  function toggle(key: FilterKey) {
    setActive((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]));
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {filterOptions.map((option) => {
          const on = active.includes(option.key);
          return (
            <button
              key={option.key}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(option.key)}
              className={cn(
                "h-10 rounded-full border px-4 text-sm font-medium transition-colors",
                on
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary/40",
              )}
            >
              {option.label}
            </button>
          );
        })}
        <label className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
          <span className="sr-only sm:not-sr-only">Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Product name"
            className="h-10 w-48 rounded-lg border border-border bg-card px-3 text-sm text-foreground"
          />
        </label>
      </div>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        Showing {shown.length} of {hmrcList.products.length} products.
      </p>
      <ScrollTable surface="card" className="mt-3">
        <table className="w-full min-w-[46rem] border-collapse rounded-xl bg-card text-left text-sm">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th scope="col" className="p-3 font-medium">Product</th>
              <th scope="col" className="p-3 font-medium">Price</th>
              <th scope="col" className="p-3 font-medium">Type</th>
              <th scope="col" className="p-3 font-medium">Sends</th>
              <th scope="col" className="p-3 font-medium">Income sources</th>
              <th scope="col" className="p-3 font-medium">
                <span className="sr-only">Links</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.map((product) => (
              <tr key={product.productId} className="border-b border-border last:border-0">
                <th scope="row" className="p-3 font-medium text-foreground">
                  {product.name}
                </th>
                <td className="p-3">{product.free ? "Free version" : "Paid"}</td>
                <td className="p-3">{typeLabel(product)}</td>
                <td className="p-3">{product.taxReturn ? "Quarterly + tax return" : "Quarterly only"}</td>
                <td className="p-3">{incomeLabel(product)}</td>
                <td className="p-3 whitespace-nowrap">
                  {product.providerId && profiles[product.providerId] ? (
                    <Link href={profiles[product.providerId]} className="mr-3 font-medium text-primary hover:underline">
                      Our review
                    </Link>
                  ) : null}
                  <a
                    href={hmrcProductUrl(product)}
                    className="text-primary hover:underline"
                    rel="noopener"
                    target="_blank"
                  >
                    HMRC page<span className="sr-only"> for {product.name} (opens in a new tab)</span>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollTable>
    </div>
  );
}
