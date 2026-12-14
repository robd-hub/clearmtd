import { datesFor } from "@/lib/seo";
import { cn } from "@/lib/utils";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-12-13" to "13 December 2026". */
function longDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${months[month - 1]} ${year}`;
}

/** "Updated 13 December 2026": when this page's content last changed. */
export function UpdatedStamp({ path, className }: { path: string; className?: string }) {
  const { updated } = datesFor(path);
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      Updated <time dateTime={updated}>{longDate(updated)}</time>
    </p>
  );
}
