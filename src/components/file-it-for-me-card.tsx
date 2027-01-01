import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BadgerHandover } from "@/components/badger-handover";
import { fileItForMePath } from "@/data/file-it-for-me";
import { cn } from "@/lib/utils";

const copy = {
  general: {
    heading: "Rather have someone file it for you?",
    text: "You can hand your figures to an accountant or bookkeeper, and they send everything to HMRC. See what it costs and what to ask.",
  },
  spreadsheet: {
    heading: "Want to hand your spreadsheet to someone?",
    text: "An accountant or bookkeeper can take the file each quarter and send it to HMRC for you. See what it costs and what to ask.",
  },
};

/** Small box that points people who don't want software to /file-it-for-me. */
export function FileItForMeCard({
  topic = "general",
  className,
}: {
  topic?: keyof typeof copy;
  className?: string;
}) {
  const { heading, text } = copy[topic];
  return (
    <section
      aria-label={heading}
      className={cn("flex items-center gap-4 rounded-2xl border border-border bg-card p-5 sm:gap-6 sm:p-6", className)}
    >
      <BadgerHandover className="w-20 self-start sm:w-24 sm:self-center" />
      <div className="min-w-0">
        <h2 className="font-heading text-2xl tracking-tight text-balance text-foreground">{heading}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{text}</p>
        <Link
          href={fileItForMePath}
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          How handing it over works
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </section>
  );
}
