import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const roles = [
  { value: "sole-trader", label: "Sole trader" },
  { value: "landlord", label: "Landlord" },
  { value: "both", label: "Both" },
  { value: "accountant", label: "Accountant or bookkeeper" },
];

/**
 * Waiting-list sign-up. A plain form that posts to the email list service
 * set in `siteConfig.waitlist.formAction`, so it needs no JavaScript and the
 * page stays static. Without a form address it falls back to email.
 */
export function WaitlistForm({ className }: { className?: string }) {
  const { formAction, provider } = siteConfig.waitlist;
  const { contactEmail } = siteConfig.legal;

  if (!formAction) {
    const subject = encodeURIComponent(`${siteConfig.name} tool waiting list`);
    const body = encodeURIComponent(
      "Please add me to the waiting list.\n\nI am a (sole trader / landlord / both / accountant):\n",
    );
    return (
      <div className={cn("rounded-xl border border-border bg-card p-5", className)}>
        <p className="text-base leading-7 text-foreground">
          To join, email us with the subject “{siteConfig.name} tool waiting list”. Tell us if you are a sole trader, a landlord, both, or an accountant.
        </p>
        <a
          href={`mailto:${contactEmail}?subject=${subject}&body=${body}`}
          className="mt-4 inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Email to join the waiting list
        </a>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          We only use your email to tell you about the tool. See our{" "}
          <a href="/privacy#waiting-list" className="underline underline-offset-2">
            privacy notice
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      method="post"
      className={cn("rounded-xl border border-border bg-card p-5", className)}
    >
      <input type="hidden" name="embed" value="1" />
      <label className="block">
        <span className="text-sm font-medium text-foreground">Your email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.co.uk"
          className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-base text-foreground"
        />
      </label>
      <fieldset className="mt-4">
        <legend className="text-sm font-medium text-foreground">I am a (optional)</legend>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
          {roles.map((role) => (
            <label key={role.value} className="inline-flex items-center gap-2 text-sm text-foreground">
              <input type="radio" name="metadata__role" value={role.value} className="size-4 accent-primary" />
              {role.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-4 flex items-start gap-2 text-sm leading-6 text-foreground">
        <input type="checkbox" required className="mt-1 size-4 shrink-0 accent-primary" />
        <span>
          Email me about the {siteConfig.name} tool. I can unsubscribe at any time.
        </span>
      </label>
      <button
        type="submit"
        className="mt-4 inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        Join the waiting list
      </button>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Your email goes to {provider}, the service that runs our list. We only use it to tell you about the tool. See our{" "}
        <a href="/privacy#waiting-list" className="underline underline-offset-2">
          privacy notice
        </a>
        .
      </p>
    </form>
  );
}
