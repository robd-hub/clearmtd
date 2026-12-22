import Image from "next/image";
import { providerIcons } from "@/data/provider-icons";
import type { Provider } from "@/data/providers";

function monogram(name: string) {
  const words = name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter(Boolean);
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

/**
 * The provider's own site icon, or its initials when we have no icon.
 * Always sits beside the provider's name, so it is hidden from screen readers.
 */
export function ProviderIcon({ provider }: { provider: Pick<Provider, "id" | "name"> }) {
  if (!providerIcons[provider.id]) {
    return (
      <span
        aria-hidden
        className="grid size-10 shrink-0 place-items-center rounded-lg bg-good-soft font-heading text-sm text-primary"
      >
        {monogram(provider.name)}
      </span>
    );
  }

  return (
    <span aria-hidden className="size-10 shrink-0 overflow-hidden rounded-lg border border-border bg-white">
      <Image
        src={`/provider-icons/${provider.id}.webp`}
        alt=""
        width={40}
        height={40}
        unoptimized
        className="size-full"
      />
    </span>
  );
}
