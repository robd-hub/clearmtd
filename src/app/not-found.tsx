import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="text-xs font-semibold tracking-wide text-primary uppercase">404</p>
      <h1 className="mt-2 font-heading text-4xl text-foreground">That page is not on MTDbadger</h1>
      <p className="mt-3 text-muted-foreground">
        The finder, the start-date checker and the guides are still here.
      </p>
      <div className="mt-6 flex justify-center gap-4 text-sm font-medium">
        <Link href="/" className="text-primary hover:underline">
          Software finder
        </Link>
        <Link href="/deadline-checker" className="text-primary hover:underline">
          Start-date checker
        </Link>
      </div>
    </div>
  );
}
