import Link from "next/link";
import { siteConfig } from "@/config/site";
import { badgerTests } from "@/data/badger-tests";
import { cn } from "@/lib/utils";

const tests = Object.values(badgerTests);
const tested = tests.filter((test) => test.kind === "tested").length;
const checked = tests.filter((test) => test.kind === "checked").length;
const months = [...new Set(tests.map((test) => test.date.split(" ").slice(1).join(" ")))];

/**
 * A short "how we tested" box for the pages that rank software. Every number
 * comes from the hands-on test data, so it changes when a new wave is added.
 */
export function TestingNote({ className }: { className?: string }) {
  return (
    <aside className={cn("max-w-3xl rounded-xl border border-border bg-card p-4 sm:p-5", className)}>
      <h2 className="text-xs font-semibold tracking-wide text-primary uppercase">How we tested</h2>
      <p className="mt-2 text-sm leading-6 text-foreground">
        {siteConfig.author.name} signed up and used {tested} tools in {months.join(" and ")}, up to the
        step where they connect to HMRC, and checked {checked} more from their websites and help pages. Hammock is
        the one we also use for real and have filed quarterly through. We never link a bank, and filing marks come from HMRC’s software list and each provider’s own
        pages. {siteConfig.name} does not sell accounting software or accounting services, and affiliate links
        never change the order.
      </p>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <Link href="/how-we-test" className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
          How we test
        </Link>
        <Link href="/badger-score" className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
          Every Badger Score
        </Link>
      </p>
    </aside>
  );
}
