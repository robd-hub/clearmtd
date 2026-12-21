import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const input =
  "mt-1.5 w-full rounded-lg border border-muted-foreground/60 bg-background px-3 text-base text-foreground";
const label = "text-base font-medium text-foreground";

const choices = [
  { name: "homes", legend: "How many homes do you let?", options: ["1", "2 to 3", "4 to 10", "11 or more"] },
  {
    name: "contact",
    legend: "How do tenants usually contact you?",
    options: ["Email", "WhatsApp or text", "Phone", "My agent handles it"],
  },
];

/**
 * Tenant Inbox sign-up. A plain form that posts to Buttondown, so it needs no
 * JavaScript and the page stays static. Fields named `metadata__…` are saved
 * with the subscriber.
 */
export function EarlyAccessForm({ className }: { className?: string }) {
  const { formAction, provider } = siteConfig.earlyAccess;
  return (
    <form action={formAction} method="post" className={cn("space-y-5", className)}>
      <input type="hidden" name="embed" value="1" />
      <input type="hidden" name="metadata__list" value="tenant-inbox" />
      <label className="block">
        <span className={label}>Your name</span>
        <input type="text" name="metadata__name" required maxLength={100} autoComplete="name" className={cn(input, "h-12")} />
      </label>
      <label className="block">
        <span className={label}>Your email</span>
        <input type="email" name="email" required autoComplete="email" className={cn(input, "h-12")} />
      </label>
      {choices.map((choice) => (
        <fieldset key={choice.name}>
          <legend className={label}>{choice.legend}</legend>
          <div className="mt-1 grid gap-x-3 sm:grid-cols-2">
            {choice.options.map((option) => (
              <label key={option} className="flex min-h-11 items-center gap-2.5 text-base text-foreground">
                <input type="radio" name={`metadata__${choice.name}`} value={option} required className="size-5 accent-primary" />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <div>
        <label htmlFor="tenant-topics" className={label}>
          What do tenants message you about most? <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="tenant-topics"
          name="metadata__topics"
          rows={3}
          maxLength={500}
          aria-describedby="tenant-topics-help"
          className={cn(input, "py-2.5")}
        />
        <p id="tenant-topics-help" className="mt-1 text-sm leading-6 text-muted-foreground">
          Please leave out tenants’ names and details.
        </p>
      </div>
      <label className="flex items-start gap-2.5 text-base leading-6 text-foreground">
        <input type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-primary" />
        <span>Email me about Tenant Inbox. I can unsubscribe at any time.</span>
      </label>
      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-primary px-4 text-base font-medium text-primary-foreground hover:bg-primary/90"
      >
        Ask for early access
      </button>
      <p className="text-sm leading-6 text-muted-foreground">
        Your details go to {provider}, the service that runs our list. You may need to confirm your email address afterwards. See our{" "}
        <a href="/privacy#tenant-inbox" className="underline underline-offset-2">
          privacy notice
        </a>
        .
      </p>
    </form>
  );
}
