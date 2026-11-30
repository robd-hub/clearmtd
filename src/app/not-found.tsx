import Link from "next/link";
import { BadgerMascot } from "@/components/badger-mascot";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center sm:py-20">
      <div className="relative mx-auto size-40 rounded-full border border-primary/15 bg-good-soft p-3 sm:size-48">
        <BadgerMascot mood="neutral" className="size-full" />
        <span
          aria-hidden="true"
          className="absolute -top-2 -right-4 font-heading text-4xl font-bold text-primary sm:text-5xl"
        >
          ?
        </span>
      </div>
      <p className="mt-4 text-xs font-semibold tracking-wide text-primary uppercase">404 · Page not found</p>
      <h1 className="mt-2 font-heading text-4xl tracking-tight text-foreground sm:text-5xl">Wrong tunnel</h1>
      <p className="mt-3 text-lg leading-7 text-muted-foreground">
        I dug and dug, but that page isn’t here. Let’s get you back above ground.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium">
        <Link
          href="/deadline-checker"
          className="inline-flex h-11 items-center rounded-lg bg-primary px-5 text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Check your start date
        </Link>
        <Link href="/" className="text-primary hover:underline">
          Software finder
        </Link>
        <Link href="/guides" className="text-primary hover:underline">
          Guides
        </Link>
      </div>
    </div>
  );
}
