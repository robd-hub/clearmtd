/** A made-up tenant email and the draft reply Tenant Inbox would write. */
export function TenantInboxExample() {
  return (
    <div className="space-y-2.5">
      <div className="rounded-xl bg-muted px-4 py-3.5">
        <p className="text-sm font-semibold">Tenant’s email</p>
        <p className="mt-1 text-[15px] leading-6">
          Hi, the kitchen tap won’t stop dripping. Can someone take a look? Priya, Flat 2
        </p>
      </div>
      <div className="rounded-xl bg-primary px-4 py-3.5 text-primary-foreground">
        <p className="text-sm font-semibold">Draft reply, waiting for you</p>
        <p className="mt-1 text-[15px] leading-6">
          Hi Priya, thanks for letting me know about the tap. Could you send me a photo, and two times this week when I could come and look at it?
        </p>
      </div>
      <p className="text-sm leading-6 text-muted-foreground">
        A made-up example. You check it, change it if you like, and press send.
      </p>
    </div>
  );
}
