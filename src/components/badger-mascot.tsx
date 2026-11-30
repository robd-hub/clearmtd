import Image from "next/image";
import badgerBust from "@/assets/badger-bust.webp";
import { cn } from "@/lib/utils";

export type BadgerMood = "neutral" | "focused" | "happy" | "cheering";

const ALT = "The MTDbadger badger, smiling, in a navy blazer and light blue shirt";

/**
 * The MTDbadger mascot: the badger in a navy blazer, head and shoulders.
 * The picture stays the same; the mood sets a gentle motion (and sparkles when
 * cheering). Fixed size from the static import, so no layout shift. Motion is
 * CSS only, plays briefly (and again on hover), and is off for people who
 * prefer reduced motion.
 */
export function BadgerMascot({
  mood = "neutral",
  className,
}: {
  mood?: BadgerMood;
  className?: string;
}) {
  return (
    <span
      // A new key restarts the animation when the mood changes.
      key={mood}
      className={cn("badger-mascot relative block shrink-0", className)}
      data-mood={mood}
    >
      <Image
        src={badgerBust}
        alt={ALT}
        sizes="(min-width: 640px) 128px, 112px"
        className="b-head block h-auto w-full"
      />
      {mood === "cheering" ? (
        <svg
          viewBox="0 0 120 100"
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          <g fill="#e6b445" className="b-sparkles">
            <path d="M4 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
            <path d="M112 4l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" />
            <path d="M118 46l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" />
          </g>
        </svg>
      ) : null}
    </span>
  );
}
