import { cn } from "@/lib/utils";

/** The MTDbadger badger-head mark. Decorative: the brand name sits next to it. */
export function BadgerMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={cn("block", className)}>
      <circle cx="20" cy="20" r="20" fill="#0e4f46" />
      <circle cx="10.5" cy="12" r="4" fill="#1b242c" />
      <circle cx="29.5" cy="12" r="4" fill="#1b242c" />
      <path d="M8 16c0-6 5-8.5 12-8.5S32 10 32 16v4c0 7.5-7 13.5-12 13.5S8 27.5 8 20z" fill="#f4f0e8" />
      <path d="M12.2 10.6c1.8-1 3.6-1.2 5-.8l1.6 15.4c-.6 1.4-2.6 1.6-3.6.4L12.2 17z" fill="#1b242c" />
      <path d="M27.8 10.6c-1.8-1-3.6-1.2-5-.8l-1.6 15.4c.6 1.4 2.6 1.6 3.6.4l3-9.2z" fill="#1b242c" />
      <circle cx="15.6" cy="19.2" r="1.2" fill="#f4f0e8" />
      <circle cx="24.4" cy="19.2" r="1.2" fill="#f4f0e8" />
      <ellipse cx="20" cy="29.6" rx="2.6" ry="1.9" fill="#1b242c" />
    </svg>
  );
}
