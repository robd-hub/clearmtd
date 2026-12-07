import Link from "next/link";
import { Award } from "lucide-react";
import type { BadgerPick } from "@/lib/picks";
import { cn } from "@/lib/utils";

/** "Badger’s pick for landlords" and so on. Links to the rules. */
export function PickTag({ pick, className }: { pick: BadgerPick; className?: string }) {
  return (
    <Link
      href="/how-we-test#badgers-picks"
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full border border-[#e6b445]/60 bg-[#fbf1d6] px-2.5 py-1 text-xs font-semibold text-[#6b4c0f] transition-colors hover:border-[#c9962a] dark:border-[#e6b445]/40 dark:bg-[#e6b445]/15 dark:text-[#f0cd7a]",
        className,
      )}
    >
      <Award aria-hidden className="size-3.5 shrink-0" />
      Badger’s pick {pick.group.label}
    </Link>
  );
}
